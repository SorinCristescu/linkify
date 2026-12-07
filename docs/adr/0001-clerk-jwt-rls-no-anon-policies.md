# Clerk JWTs drive RLS; Visitor traffic goes through service-role endpoints only

Admin traffic uses Supabase's native Clerk third-party auth integration: RLS policies match `auth.jwt()->>'sub'` to `accounts.clerk_id`, so tenancy is enforced by the database rather than by app-code `where` clauses. An `accounts` row is created by a Clerk `user.created` webhook. Visitor traffic (public profile reads, analytics events, audience leads, QR scans) has no Clerk session, so it goes exclusively through server-side route handlers using the service-role key, which validate and rate-limit input. No table has an `anon` RLS policy — do not "fix" this by adding one.

## Considered Options

- **Service-role key for everything, ownership checks in app code** — faster to build, but a single missing `account_id` filter leaks another tenant's data.
