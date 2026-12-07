-- First RLS policy (pulled forward from F6 to prove the Clerk -> Supabase JWT path in F5).
-- `(select auth.jwt())` is evaluated once per query, not per row.
create policy "accounts: read own" on accounts
  for select to authenticated
  using (clerk_id = (select auth.jwt() ->> 'sub'));
