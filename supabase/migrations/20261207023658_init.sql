-- Initial schema: PRD §5 plus the deltas listed in docs/PLAN.md.
-- RLS is enabled on every table with no policies yet (deny-all); policies land in F6.
-- No table ever gets an anon policy — see docs/adr/0001.

-- 1. Accounts (1:1 with a Clerk user; owns Profiles)
create table accounts (
  id uuid primary key default gen_random_uuid(),
  clerk_id text unique not null,
  email text not null,
  plan_tier text not null default 'trial' check (plan_tier in ('trial', 'starter', 'pro')),
  stripe_customer_id text,
  affiliate_code text unique,
  created_at timestamptz not null default now()
);

-- 2. Profiles (magic_login_token dropped per ADR-0002; timezone added for Schedules)
create table profiles (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references accounts(id) on delete cascade,
  username text unique not null check (username ~ '^[a-z0-9_.-]{2,30}$'),
  custom_domain text unique,
  display_name text,
  bio text,
  avatar_url text,
  is_verified boolean not null default false,
  timezone text not null default 'UTC',
  theme_id text not null default 'gallery',
  theme_settings jsonb not null default '{}'::jsonb,
  seo_metadata jsonb not null default '{}'::jsonb,
  integrations jsonb not null default '{}'::jsonb,
  redirect_config jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index on profiles (account_id);

-- 3. Profile members (ADR-0002: access is by membership, not Account ownership)
create table profile_members (
  profile_id uuid not null references profiles(id) on delete cascade,
  clerk_id text not null,
  role text not null check (role in ('owner', 'editor')),
  created_at timestamptz not null default now(),
  primary key (profile_id, clerk_id)
);
create index on profile_members (clerk_id);
-- Exactly one owner per Profile
create unique index profile_members_one_owner on profile_members (profile_id) where role = 'owner';

-- 4. Tabs
create table profile_tabs (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references profiles(id) on delete cascade,
  title text not null,
  slug text not null,
  position integer not null,
  unique (profile_id, slug)
);

-- 5. Blocks
create table blocks (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references profiles(id) on delete cascade,
  tab_id uuid references profile_tabs(id) on delete set null,
  parent_folder_id uuid references blocks(id) on delete cascade,
  type text not null check (type in ('link', 'folder', 'embed', 'richtext', 'mailing_list', 'file_download', 'form', 'social_row')),
  layout text not null default 'list' check (layout in ('list', 'grid', 'carousel', 'highlight')),
  title text,
  url text,
  thumbnail_url text,
  animation text,
  config jsonb not null default '{}'::jsonb,
  schedule jsonb not null default '{}'::jsonb,
  position integer not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);
create index on blocks (profile_id, tab_id, parent_folder_id, position);
create index on blocks (tab_id);
create index on blocks (parent_folder_id);

-- 6. Dynamic QR codes
create table qr_codes (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references profiles(id) on delete cascade,
  short_code text unique not null,
  destination_url text not null,
  style_config jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index on qr_codes (profile_id);

-- 7. Audience leads
create table audience_leads (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references profiles(id) on delete cascade,
  block_id uuid references blocks(id) on delete set null,
  email text,
  form_data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index on audience_leads (profile_id, created_at);
create index on audience_leads (block_id);

-- 8. Analytics events
create table analytics_events (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references profiles(id) on delete cascade,
  block_id uuid references blocks(id) on delete set null,
  qr_code_id uuid references qr_codes(id) on delete set null,
  event_type text not null check (event_type in ('page_view', 'block_click', 'social_click', 'qr_scan')),
  visitor_hash text,
  country_code text,
  referrer text,
  created_at timestamptz not null default now()
);
create index on analytics_events (profile_id, created_at);
create index on analytics_events (block_id);
create index on analytics_events (qr_code_id);

-- 9. Public REST API keys
create table api_keys (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references accounts(id) on delete cascade,
  key_hash text unique not null,
  label text,
  last_used_at timestamptz,
  created_at timestamptz not null default now()
);
create index on api_keys (account_id);

-- Deny-all until F6 adds policies
alter table accounts enable row level security;
alter table profiles enable row level security;
alter table profile_members enable row level security;
alter table profile_tabs enable row level security;
alter table blocks enable row level security;
alter table qr_codes enable row level security;
alter table audience_leads enable row level security;
alter table analytics_events enable row level security;
alter table api_keys enable row level security;
