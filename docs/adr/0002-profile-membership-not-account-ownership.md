# Profile access is by membership, not Account ownership

RLS grants edit access through a `profile_members (profile_id, clerk_id, role)` table rather than `profiles.account_id`, so Collaborators (clients/agency staff) can edit a Profile they don't own while still holding a real Clerk JWT, keeping ADR-0001 intact. The PRD's passwordless "magic login link" is implemented with Clerk sign-in tokens issued to a Collaborator's Clerk user; `profiles.magic_login_token` from the PRD schema is intentionally dropped. Membership exists from M0 even though Collaborators are a Pro/M4 feature, because retrofitting it would mean rewriting every RLS policy.

## Considered Options

- **Ownership-only RLS + custom service-role session for magic links** — bypasses RLS for Collaborator edits, contradicting ADR-0001.
- **Clerk Organizations (one per Profile)** — native membership, but per-org pricing/limits don't fit agencies managing dozens of Profiles.
