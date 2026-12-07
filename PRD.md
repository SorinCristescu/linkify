# Product Requirements Document (PRD): Linkify (Liinks Clone)

## 1. Project Overview & Objectives

- **Product Name:** Linkify (Working Title)
- **Description:** A comprehensive, block-based link-in-bio SaaS platform enabling creators, freelancers, brands, and agencies to aggregate links, rich media, forms, file downloads, and interactive tools into a single, mobile-optimized landing page.
- **Target Audience:** Content creators, influencers, musicians, small businesses, and agencies managing multiple client profiles.

---

## 2. Technology Stack

- **Framework:** Next.js (App Router, Server Actions, React Server Components)
- **Styling & UI:** Tailwind CSS, shadcn/ui primitives, Framer Motion (for block animations and UI transitions)
- **Authentication & Organizations:** Clerk (Email/OAuth login, session management, and multi-profile/agency switching)
- **Database & Row-Level Security:** Supabase (PostgreSQL with strict multi-tenant RLS policies)
- **Media & File Storage:** Cloudinary (profile avatars, block thumbnails, video loops, on-the-fly WebP/AVIF transformations) + Supabase Storage (for user-uploaded downloadable files such as PDFs and documents)
- **Analytics & Pixels:** Custom server-side event logging + Meta Pixel & Google Analytics 4 script injection
- **Deployment:** Vercel (with Wildcard Domain / Edge Middleware support for custom domains)

---

## 3. Subscription Tiers & Entitlements

### Starter Tier ($5/mo equivalent)

- Unlimited link blocks and social icons
- Custom `linkify.co/username` URL
- Full access to 60 starter themes + granular color, font, and button customization
- All Link Blocks & Special Blocks (Embeds, Rich Text, Mailing List, File Downloads, Forms, Folders)
- Multi-tab page navigation & built-in page search bar
- Scheduled link publishing & temporary "Skip to Link" redirect
- Automated Instagram post link sync
- Built-in analytics, Facebook Pixel, and Google Analytics integrations
- Unlimited dynamic QR codes with scan tracking & custom styling
- Share button with QR code & downloadable vCard
- Custom footer logo branding, verification badge requests, Pinterest verification, and Public REST API access

### Pro Tier ($12+/mo equivalent)

- Everything in **Starter**
- **Custom Domains:** Connect custom branded domains (`yourdomain.com`)
- **Multi-Profile & Agency Management:** Manage multiple profiles under one account, clone/duplicate existing profiles, issue unique magic login links for managed profiles without sharing passwords, and share themes across profiles
- **Direct Tab Linking:** Generate direct URLs pointing to specific tabs within a page
- **Custom Social Share Metadata:** Override Open Graph titles, descriptions, and preview images
- **Beta Features:** Early access to experimental tools (e.g., AI Chat assistant trained on profile content)

---

## 4. Core Features & Functional Requirements

### A. Admin Workspace Architecture (`admin/*`)

The creator dashboard uses a structured sidebar and a **3-Column Live Editor**.

**Sidebar Navigation:**

- _Workspace:_ Quick Search (`⌘K`), Home, Design (`admin/design`), Blocks (`admin/blocks`), Pages (`admin/pages`)
- _Grow:_ Analytics (`admin/analytics`), Audience (captured emails & form leads), Forms, AI Chat, QR Codes, Short Links
- _Extras:_ Mockups, Print, Referrals (Affiliate dashboard)
- _Account:_ Profiles (Switcher), Settings, Billing

**3-Column Editor Layout (`admin/design` & `admin/blocks`):**

- **Left Panel:** Hierarchical block tree, folder/group configuration, and block-level settings (including email-gating add-ons)
- **Center Viewport:** Interactive mobile device live preview updating in real time
- **Right Inspector Panel:** Global design controls including Header Layout, Background, Text Color, Profile Picture Size/Border/Shadow sliders, "Collapse long bio" toggle, and Social Icon Size

### B. Theme Engine (60 Curated Looks)

Users start with one of 60 categorized themes and can override any font, color, or button style:

- **Light:** Gallery, Blueprint, Swiss, Monochrome, Holographic, Harbor, Porcelain, Graph Paper
- **Soft:** Lilac, Terracotta, Sorbet, Peach, Blush
- **Bold:** Brutalist, Tomato, Cobalt, Lime, Cherry, Fuchsia, Ultraviolet, Emerald, Varsity
- **Playful:** Gradients and geometric patterns (e.g., gingham, checkerboard)

### C. Link Blocks & Scheduling

- **Standard Link Blocks:** Link to external URLs or `mailto:` addresses with Image, Emoji, or built-in Icon thumbnails
- **Layout Modes:** Display links in **List**, **Grid**, **Carousel**, or **Highlight** layouts
- **Block Customization & Animations:** Per-block color, font, and border overrides, plus **7 attention-grabbing CSS/Framer animations**
- **Scheduled Publishing:** Set start/end timestamps or recurring weekly day schedules for individual blocks
- **Temporary Redirect ("Skip to Link"):** Temporarily bypass the profile page to forward all traffic directly to a single URL on a schedule

### D. Special Blocks & Organization

- **Multi-Tab Navigation & Direct Tab URLs:** Segment pages into tabs (e.g., _Shop_, _Music_, _Services_) with optional deep-linking (`Pro`)
- **Collapsible Folders & Group Blocks:** Group multiple blocks into expandable folders or visual groups, with optional email-gate add-ons
- **Built-In Visitor Search Bar:** Instant client-side search filter for visitors on content-heavy pages
- **Audio, Video & Media Embeds:** Native oEmbed/iframe support for YouTube, Spotify, Vimeo, and SoundCloud
- **Rich Text Block:** Formatted text sections supporting headings, bold, italic, and inline links
- **Mailing List Block:** Native email capture block feeding directly into the _Audience_ CRM tab
- **File Download Block:** Direct visitor downloads for PDFs, images, and documents hosted on Supabase Storage
- **Custom Form Block:** Configurable multi-field contact/lead forms (text, email, phone, dropdowns, checkboxes)
- **Share Drawer (QR + vCard):** One-tap visitor modal displaying a scannable page QR code and a downloadable `.vcf` contact card

### E. Dynamic QR Code Studio

- **Unlimited Dynamic QR Codes:** Generate branded QR codes for profiles, specific links, or offline campaigns
- **Editable Destinations:** Update the target URL of any QR code without changing the generated QR matrix
- **Custom QR Branding:** Configure foreground/background colors, dot/corner styles, and upload a centered logo
- **Scan Tracking:** Log scan counts, timestamps, device types, and geographic locations

### F. Analytics & Third-Party Pixels (`admin/analytics`)

- **Time-Series Metrics:** Track **Profile Views**, **Block Clicks**, and **Social Clicks** across preset windows (_Last Week_, _Last Month_, _This Year_, _All Time_) or custom date ranges, toggled by _Unique_ vs. _Total_
- **Individual Block Performance:** Click-through breakdown per block
- **Geographic & Source Attribution:** Interactive world map showing visitor countries and a referrer/source breakdown
- **External Tracking Pixels:** Input fields for **Facebook/Meta Pixel ID** and **Google Analytics Measurement ID** injected into the public profile `<head>`

### G. Integrations, API & Multi-Profile Management

- **Instagram Post Sync:** Automatically ingest links from new Instagram post captions via Meta Graph API / webhook
- **Public REST API:** API key generation allowing users and AI agents to programmatically read/update blocks and profiles
- **Verification & SEO:** Verification badge request workflow, Pinterest domain verification meta-tag support, custom footer logo replacement, and Open Graph metadata overrides (`Pro`)
- **Multi-Profile Agency Tools (`Pro`):** Create/switch multiple profiles under one Clerk account, duplicate profiles with all blocks/styles intact, and generate passwordless unique login links for clients/collaborators

---

## 5. Database Schema (Supabase PostgreSQL)

```sql
-- 1. Accounts (Maps 1-to-1 with Clerk User ID; owns 1 or many Profiles)
create table accounts (
 id uuid primary key default gen_random_uuid(),
 clerk_id text unique not null,
 email text not null,
 plan_tier text default 'trial' check (plan_tier in ('trial', 'starter', 'pro')),
 stripe_customer_id text,
 affiliate_code text unique,
 created_at timestamptz default now() not null
);

-- 2. Profiles (Supports multiple profiles per Pro account)
create table profiles (
 id uuid primary key default gen_random_uuid(),
 account_id uuid references accounts(id) on delete cascade not null,
 username text unique not null,
 custom_domain text unique,
 display_name text,
 bio text,
 avatar_url text,
 is_verified boolean default false,
 magic_login_token text unique, -- For passwordless managed profile access
 theme_id text default 'gallery',
 theme_settings jsonb default '{}'::jsonb, -- Fonts, colors, avatar size/border/shadow, collapse_bio
 seo_metadata jsonb default '{}'::jsonb, -- Custom OG title, description, image, pinterest_code
 integrations jsonb default '{}'::jsonb, -- fb_pixel_id, ga_measurement_id, ig_sync_enabled
 redirect_config jsonb default '{}'::jsonb, -- Temporary "Skip to link" URL & schedule
 created_at timestamptz default now() not null
);

-- 3. Tabs (Multi-tab navigation per profile)
create table profile_tabs (
 id uuid primary key default gen_random_uuid(),
 profile_id uuid references profiles(id) on delete cascade not null,
 title text not null,
 slug text not null,
 position integer not null,
 unique (profile_id, slug)
);

-- 4. Blocks (Links, Folders/Groups, Embeds, Rich Text, Forms, Mailing Lists, File Downloads)
create table blocks (
 id uuid primary key default gen_random_uuid(),
 profile_id uuid references profiles(id) on delete cascade not null,
 tab_id uuid references profile_tabs(id) on delete set null,
 parent_folder_id uuid references blocks(id) on delete cascade, -- Supports nested blocks inside folders
 type text not null, -- 'link', 'folder', 'embed', 'richtext', 'mailing_list', 'file_download', 'form', 'social_row'
 layout text default 'list', -- 'list', 'grid', 'carousel', 'highlight'
 title text,
 url text,
 thumbnail_url text,
 animation text, -- One of 7 preset animations
 config jsonb default '{}'::jsonb, -- Form fields, rich text JSON, file URL, email_gate flag, style overrides
 schedule jsonb default '{}'::jsonb, -- start_at, end_at, recurring_days[]
 position integer not null,
 is_active boolean default true,
 created_at timestamptz default now() not null
);

-- 5. Dynamic QR Codes
create table qr_codes (
 id uuid primary key default gen_random_uuid(),
 profile_id uuid references profiles(id) on delete cascade not null,
 short_code text unique not null,
 destination_url text not null,
 style_config jsonb default '{}'::jsonb, -- Colors, dot style, center logo URL
 created_at timestamptz default now() not null
);

-- 6. Audience Leads (Mailing list & Form block submissions)
create table audience_leads (
 id uuid primary key default gen_random_uuid(),
 profile_id uuid references profiles(id) on delete cascade not null,
 block_id uuid references blocks(id) on delete set null,
 email text,
 form_data jsonb default '{}'::jsonb,
 created_at timestamptz default now() not null
);

-- 7. Analytics Events (Page views, Block clicks, Social clicks, QR scans)
create table analytics_events (
 id uuid primary key default gen_random_uuid(),
 profile_id uuid references profiles(id) on delete cascade not null,
 block_id uuid references blocks(id) on delete set null,
 qr_code_id uuid references qr_codes(id) on delete set null,
 event_type text not null, -- 'page_view', 'block_click', 'social_click', 'qr_scan'
 visitor_hash text, -- Anonymized daily hash for Unique vs Total calculation
 country_code text,
 referrer text,
 created_at timestamptz default now() not null
);

-- 8. Public REST API Keys
create table api_keys (
 id uuid primary key default gen_random_uuid(),
 account_id uuid references accounts(id) on delete cascade not null,
 key_hash text unique not null,
 label text,
 last_used_at timestamptz,
 created_at timestamptz default now() not null
);
```
