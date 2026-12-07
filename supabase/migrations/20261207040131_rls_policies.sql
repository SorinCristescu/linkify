-- RLS policies for every table (F6). Rules: docs/adr/0001 (no anon policies;
-- Visitor writes go through service-role endpoints) and docs/adr/0002
-- (Profile access is by membership).

-- Helpers live in `private`, which the Data API never exposes. They are
-- security definer so policies on profile_members don't recurse into themselves.
create schema if not exists private;
grant usage on schema private to authenticated;

create function private.clerk_id() returns text
  language sql stable
  set search_path = ''
as $$ select auth.jwt() ->> 'sub' $$;

create function private.current_account_id() returns uuid
  language sql stable security definer
  set search_path = ''
as $$ select id from public.accounts where clerk_id = private.clerk_id() $$;

-- min_role 'editor' = any Member; 'owner' = the owner only.
create function private.is_profile_member(p_profile_id uuid, p_min_role text default 'editor')
  returns boolean
  language sql stable security definer
  set search_path = ''
as $$
  select exists (
    select 1 from public.profile_members m
    where m.profile_id = p_profile_id
      and m.clerk_id = private.clerk_id()
      and (p_min_role = 'editor' or m.role = 'owner')
  )
$$;

-- Every new Profile gets its owner membership automatically (ADR-0002).
create function private.add_profile_owner() returns trigger
  language plpgsql security definer
  set search_path = ''
as $$
begin
  insert into public.profile_members (profile_id, clerk_id, role)
  select new.id, a.clerk_id, 'owner' from public.accounts a where a.id = new.account_id;
  return new;
end;
$$;
create trigger profiles_add_owner after insert on profiles
  for each row execute function private.add_profile_owner();

-- ---------------------------------------------------------------------------
-- accounts: read own row only. No insert/update/delete for users — rows are
-- provisioned server-side, and plan_tier must never be self-editable.
-- (The "accounts: read own" select policy was added in the previous migration.)

-- ---------------------------------------------------------------------------
-- profiles
create policy "profiles: members read" on profiles
  for select to authenticated
  -- The owner Account clause lets INSERT ... RETURNING see the new row before
  -- the owner-membership trigger's row is visible.
  using (private.is_profile_member(id) or account_id = private.current_account_id());

create policy "profiles: create for own account" on profiles
  for insert to authenticated
  with check (account_id = private.current_account_id());

create policy "profiles: members update" on profiles
  for update to authenticated
  using (private.is_profile_member(id))
  with check (private.is_profile_member(id));

create policy "profiles: owner deletes" on profiles
  for delete to authenticated
  using (private.is_profile_member(id, 'owner'));

-- Members may only edit these columns: never account_id (ownership),
-- is_verified (badge is granted by us), or custom_domain (set via Vercel API).
revoke update on profiles from authenticated;
grant update (username, display_name, bio, avatar_url, timezone, theme_id,
              theme_settings, seo_metadata, integrations, redirect_config)
  on profiles to authenticated;

-- ---------------------------------------------------------------------------
-- profile_members: Members see co-members; only the owner manages editors.
-- The owner row itself is created by trigger and can't be changed or removed.
create policy "profile_members: members read" on profile_members
  for select to authenticated
  using (private.is_profile_member(profile_id));

create policy "profile_members: owner adds editors" on profile_members
  for insert to authenticated
  with check (private.is_profile_member(profile_id, 'owner') and role = 'editor');

create policy "profile_members: owner updates editors" on profile_members
  for update to authenticated
  using (private.is_profile_member(profile_id, 'owner') and role = 'editor')
  with check (role = 'editor');

create policy "profile_members: owner removes editors" on profile_members
  for delete to authenticated
  using (private.is_profile_member(profile_id, 'owner') and role = 'editor');

-- ---------------------------------------------------------------------------
-- Profile content: full CRUD for any Member.
create policy "profile_tabs: members all" on profile_tabs
  for all to authenticated
  using (private.is_profile_member(profile_id))
  with check (private.is_profile_member(profile_id));

create policy "blocks: members all" on blocks
  for all to authenticated
  using (private.is_profile_member(profile_id))
  with check (private.is_profile_member(profile_id));

create policy "qr_codes: members all" on qr_codes
  for all to authenticated
  using (private.is_profile_member(profile_id))
  with check (private.is_profile_member(profile_id));

-- ---------------------------------------------------------------------------
-- Visitor-written data: inserted only by service-role endpoints (ADR-0001).
create policy "audience_leads: members read" on audience_leads
  for select to authenticated
  using (private.is_profile_member(profile_id));

create policy "audience_leads: members delete" on audience_leads
  for delete to authenticated
  using (private.is_profile_member(profile_id));

create policy "analytics_events: members read" on analytics_events
  for select to authenticated
  using (private.is_profile_member(profile_id));

-- ---------------------------------------------------------------------------
-- api_keys: Account-owned. No update (last_used_at is written server-side).
create policy "api_keys: own read" on api_keys
  for select to authenticated
  using (account_id = private.current_account_id());

create policy "api_keys: own create" on api_keys
  for insert to authenticated
  with check (account_id = private.current_account_id());

create policy "api_keys: own delete" on api_keys
  for delete to authenticated
  using (account_id = private.current_account_id());
