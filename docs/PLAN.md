# Linkify — Implementation Plan

Source: `PRD.md`. Vocabulary: `CONTEXT.md`. Decisions: `docs/adr/`.

- **M0 Foundation** is exempt from the time box (~20h total, split into steps).
- **Every task from L-01 onward is ≤ ~50 min**, including its tests. If a task runs over, split it along a visible line — don't stretch it.
- **Every task ends with something visible added or changed** in the browser. Logic-only work (server actions, SQL, endpoints, pure functions) is merged into the first task that makes it visible. Exceptions: F11 (deploy), E2E smoke tasks, M5-09 (API contract test).
- Reusable components are built **on first use** (`docs/design/components.md` 🔨 → ✅ in the same task).
- Total: ~105 tasks ≈ 103h planned, 128–148h realistic.

## Definition of done (every task)

1. Acceptance criteria below pass, checked manually in the browser — the task's visible change is shown (screenshot of `pnpm dev` while Playwright can't run locally on macOS 13).
2. **Logic checks (Vitest)** for any non-trivial logic named in the task (marked 🧪).
3. **RLS assertions** added to `tests/rls/` for any task that adds a table or policy (marked 🔒): owner can, other Account can't, Collaborator can (if applicable), Visitor path is service-role only.
4. `pnpm lint && pnpm typecheck && pnpm test` green.
5. One Playwright smoke task closes each milestone — feature tasks don't write E2E.

## Assumptions (veto any before starting)

| #   | Assumption                                                                                                                                | Why                                                                         |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| A1  | `layout` **list / highlight** applies to a single link; **grid / carousel** apply to a Folder's children.                                 | A single link can't be a grid; PRD stores `layout` per block.               |
| A2  | Folders nest **one level** (no Folder in a Folder).                                                                                       | Keeps tree UI and renderer simple; PRD gives no deeper use case.            |
| A3  | Email-gated URLs are **never in the HTML**; `/api/gate` returns the URL after a Lead is captured.                                         | Otherwise the gate is bypassable via view-source.                           |
| A4  | Rate limiting is done in Postgres (count recent rows per visitor hash), not Redis.                                                        | No extra service; upgrade to a KV store if abuse appears.                   |
| A5  | Public REST API requests mint a short-lived **Supabase-signed JWT** (`sub` = Account's `clerk_id`) so RLS still applies (keeps ADR-0001). | API keys can't carry a Clerk session.                                       |
| A6  | Themes are **code constants** (`src/themes/`); only Pro "shared themes" get a DB table (M4).                                              | `profiles.theme_id text` already implies code-defined themes.               |
| A7  | Supabase runs in the **cloud only** (`linkify-dev` + `linkify-prod`), no local Docker stack. Free-tier projects pause after 7 days idle.  | No Docker dependency; RLS tests stay isolated via rolled-back transactions. |
| A8  | Trial is **14 days**; prices Starter **$5/mo**, Pro **$12/mo**, annual = 10× monthly ("2 months free"), all in `src/lib/pricing.ts`.      | PRD §3 prices; landing copy needs a concrete trial; Billing inherits these. |

## Schema deltas vs PRD §5

- **Add** `profile_members (profile_id, clerk_id, role check in ('owner','editor'), primary key (profile_id, clerk_id))` — ADR-0002.
- **Drop** `profiles.magic_login_token` — ADR-0002.
- **Add** `profiles.timezone text not null default 'UTC'` (IANA name).
- **Add** `profiles.contact jsonb default '{}'` (vCard fields) — M2.
- **Add** indexes: every FK; `analytics_events (profile_id, created_at)`; `blocks (profile_id, tab_id, parent_folder_id, position)`.
- **Later tables:** `custom_themes` (M4), `verification_requests` (M3), `instagram_connections` (M5).

## Directory conventions

```
src/app/(public)/page.tsx, _sections/  # landing; one file per home section
src/app/(auth)/sign-in, sign-up
src/app/dashboard/...                 # Clerk-protected
src/app/[username]/page.tsx       # public Profile
src/app/api/{e,leads,gate,download,webhooks}/...
src/app/q/[code]/route.ts         # QR redirect
src/proxy.ts                      # Clerk + Skip-to-Link + custom domains (Next 16: middleware → proxy)
src/lib/supabase/{server,browser,service}.ts
src/components/ui/                # product-wide primitives (Badge, IconTile, Segmented, PhoneFrame, Wordmark…)
src/components/marketing/         # marketing-only pieces (NavBar, SectionHeader, FeatureCard, PricingCard, FaqItem, DarkBand, Footer…)
src/blocks/registry.ts, editor-registry.ts, src/blocks/<type>/{index.ts,renderer.tsx,editor.tsx}
src/themes/
supabase/migrations/*.sql
tests/rls/  tests/unit/  tests/e2e/
```

---

## M0 — Foundation (not time-boxed, ~20h)

### F1 · Scaffold (~1.5h)

Next.js (App Router, TS strict, `src/`), Tailwind, shadcn/ui init, Framer Motion, ESLint + Prettier, Vitest, Playwright, `git init`, `.env.example`.
**Done when:** `pnpm dev` serves a page; `pnpm lint typecheck test` run green on an empty suite.

### F2 · Cloud Supabase + schema (~2h)

Two cloud projects: `linkify-dev` (development + tests) and `linkify-prod`. `supabase init` + `supabase link` to dev; migration `0001_init.sql` = PRD tables + schema deltas above, applied with `supabase db push`; `pnpm db:types` runs `supabase gen types --project-id <dev>` into `src/lib/supabase/types.ts`. No Docker required.
**Done when:** `supabase db push` applies cleanly to dev; types compile.

### F3 · Clerk auth + custom auth pages (~3h)

Install Clerk; `proxy.ts` runs `clerkMiddleware()` only; `/dashboard` protected by `auth.protect()` in `dashboard/layout.tsx` (Clerk deprecated path matchers). Custom shadcn sign-in / sign-up pages on Clerk v7 hooks (passwordless: email → 6-digit code, or Google OAuth via `/sso-callback`); `redirect_url` honoured same-origin only. Supabase third-party auth for Clerk configured in the cloud dashboard.
**Done when:** unauthenticated `/dashboard` → sign-in; signed-in user lands on `/dashboard`.

### F4 · Account provisioning — self-healing (~1h)

`ensureAccount(clerkId)` (`src/lib/accounts.ts`, service-role client) runs in `dashboard/layout.tsx` after `auth.protect()`: looks up `accounts` by `clerk_id`, and if missing reads the email from Clerk and upserts on the unique `clerk_id` (idempotent, race-safe). No webhook or tunnel needed locally (same self-heal pattern as NeuralMed). The Clerk webhook moves to F11.
**Done when:** first visit to `/dashboard` after sign-up creates exactly one `accounts` row; reloading never creates a second.

### F5 · Supabase clients (~1h)

`server.ts` → `await supabaseServer()` (fetches the Clerk token up front and sends it as a header — the `accessToken` option eagerly hits Realtime and breaks Cache Components prerendering), `browser.ts` → `useSupabase()` (`accessToken` from the Clerk session), `service.ts` (secret key, `server-only`). Requires the Clerk Supabase integration to be **activated** so session tokens carry `role: authenticated`. The `accounts: read own` policy lands here to prove the path.
**Done when:** a server component reads the current Account through RLS.

### F6 · RLS policies (~2.5h) 🔒

`private.is_profile_member(profile_id, min_role)` / `private.current_account_id()` helpers (security definer, in non-exposed `private` schema); trigger auto-creates the owner membership; column-level update grants on `profiles` (no `account_id`, `is_verified`, `custom_domain`); no user updates on `accounts` (plan_tier). Policies on every table per ADR-0001/0002: members read/write Profile-scoped rows; owners only for delete-Profile and membership changes; `accounts`/`api_keys` own-row; `analytics_events`/`audience_leads` select-only for members; **no `anon` policies**.
**Done when:** F7 suite passes.

### F7 · RLS test harness (~3h) 🔒

Vitest + direct `pg` connection to the `linkify-dev` project (`DATABASE_URL`); helper `asUser(sub, fn)` runs `set local role authenticated; set local request.jwt.claims = …` inside a transaction that is **always rolled back**, so tests never leave data in the shared dev DB. Fixtures (Account A, Account B, Collaborator C on A's Profile) are inserted inside that same transaction.
**Done when:** isolation assertions for every F2 table pass; CI can run it.

### F8 · Block registry (~2h 15m, split into 3 tasks) 🧪

One module per Block type (planning Q4): each type declares its config schema, editor and renderer once, and the same renderer serves the live preview and the public page. Split so each step leaves something runnable and tested.

#### F8.1 · Block contract + `parseBlock()` (~45 min) 🧪

**Depends:** F2 · **Files:** `src/blocks/types.ts`, `src/blocks/define.ts`, `src/blocks/parse.ts`, `tests/unit/parse-block.test.ts`
`BLOCK_TYPES` constant matching the DB `blocks.type` check (8 names); `BlockRow` from the generated Supabase types; `defineBlock({ type, label, configSchema, defaultConfig, Editor, Renderer })` with `Editor` props `{ value, onChange }` typed from the Zod schema; `parseBlock(row)` returning `{ ok: true, block }` or `{ ok: false, reason }` — never throws.
**Done when:** unit tests cover a valid row, an unknown `type`, invalid `config`, and `BLOCK_TYPES` equals the DB check list; `pnpm test` green.
**Out:** registry lookup, rendering, any real Block type.

#### F8.2 · Registry + `<BlockRenderer>` / `<BlockList>` (~45 min) 🧪

**Depends:** F8.1 · **Files:** `src/blocks/registry.ts`, `src/blocks/block-renderer.tsx`, `src/blocks/block-list.tsx`, `tests/unit/block-list.test.tsx`
`registry` maps type → definition (`getBlock(type)`); `<BlockRenderer>` dispatches by type; `<BlockList blocks>` parses rows, keeps active ones sorted by `position`, renders each, and skips invalid rows (logged in dev, silent in prod). Server-component safe (no client-only code) so the editor preview and the public page share it.
**Done when:** `renderToString` tests with two stub types prove dispatch, ordering, `is_active` filtering and that an invalid row is skipped without breaking the list.
**Out:** real Block types, folders/children (M2-03), schedules (M1-24a/b).

#### F8.3 · Stub `link` Block end to end (~45 min) 🧪

**Depends:** F8.2 · **Files:** `src/blocks/link/{index.ts,editor.tsx,renderer.tsx}`, `src/blocks/registry.ts`, `src/blocks/editor-registry.ts`, `tests/unit/link-block.test.tsx`
Minimal `link` type: `url`/`title` from the **columns** (shared fields never live in `config`; `config` schemas use `z.looseObject`), https only for now, renderer = full-width pill link (`rel="noopener"`, opens in new tab), editor = title + URL inputs calling `onChange`. Registered in the registry — the pattern every later Block type copies.
**Done when:** a fixture `blocks` row of type `link` renders through `<BlockList>` as an `<a href>`; an `http://`/`javascript:` URL is rejected by `parseBlock`; the editor's `onChange` emits the new config (unit test).
**Out:** thumbnails, `mailto:`, layouts, styles, animations (M1-08…M1-12); the left-panel editor UI (M1-06a).

## L — Landing page (15 tasks, after F8, before F9)

The home page `/` from `docs/design/screens.md` › Landing and `canvas/Landing.dc.html`, built one visible section at a time. Nav follows the design: anchor links (Features / Compare / Pricing / FAQ, `/#…` from other pages); `/customers`, `/resources`, `/privacy`, `/terms` are footer-only placeholders; `/pricing` reuses `<PricingSection>`. The hero phone shows a static `<ProfileMock>` (Sunset) until M1-29 swaps in the real renderer.

### L-01 · Site chrome: wordmark + floating pill nav

**Files:** `components/ui/wordmark.tsx`, `components/marketing/nav-bar.tsx` (replaces `components/site/*`), `(public)/layout.tsx`
**Done when:** the floating pill nav (wordmark · 4 anchor links · ghost "Log in" · primary "Get started"; signed-in → "Dashboard") shows on every public page; the mobile Sheet menu is restyled to match.

### L-02 · Hero copy + claim field 🧪

**Files:** `components/ui/badge.tsx`, `components/marketing/claim-field.tsx`, `lib/username.ts`, `(public)/_sections/hero.tsx`, `tests/unit/username.test.ts`
**Done when:** accent chip, 84px h1, lede, claim field and three teal proof items render; "Claim your link →" goes to `/sign-up?username=<value>`; `isValidUsername` (3–30, `a-z 0-9 _ -`) is unit-tested and an invalid value shows the inline error instead of navigating.
**Out:** availability check (F9b, behind sign-in).

### L-03 · Hero visual: phone frame + floating cards

**Files:** `components/ui/{phone-frame,icon-tile}.tsx`, `components/marketing/profile-mock.tsx`
**Done when:** the shell `rounded-3xl` panel shows the phone frame (300×612) with the Sunset sample profile and the two floating cards (New lead, weekly stats); hero stacks below ~768px.

### Audit fixes (L-03a…L-03d)

From the Impeccable audit of `/` after L-03 (16/20, report: `.impeccable/audit/2026-12-07T15-26-21Z__src-app-public-page-tsx.md`). Each task names the findings it closes; re-run `/impeccable audit` after L-03d.

### L-03a · Keyboard focus + claim error announcement (audit P1 ×2)

**Files:** `src/app/globals.css`, `components/marketing/claim-field.tsx`
**Done when:** pressing Tab shows a solid 2px `#005fcc` outline with 2px offset on every link and control (design spec; WCAG 1.4.11 — the default `ring/50` outline was ~2.3:1); the claim-field error lives in an always-rendered `aria-live="polite"` container, so a screen reader announces it on an invalid submit (WCAG 4.1.3; checked in the accessibility tree / VoiceOver).

### L-03b · Page metadata (audit P2)

**Files:** `src/app/layout.tsx`, `(public)/page.tsx`
**Done when:** the browser tab reads "Linkify — One link for everything you make" (title template `%s · Linkify` for other pages); description matches the hero lede; OG/Twitter title, description and a default image are set, visible in a share-card debugger. Moves the metadata line out of L-10.

### L-03c · Wordmark tap target + dark-surface tokens (audit P3 ×2)

**Files:** `components/marketing/nav-bar.tsx`, `src/app/globals.css`, `_sections/hero.tsx`
**Done when:** the wordmark link's hit area is ≥ 44px tall (its focus outline shows the larger area; layout unchanged); `--ink-strong` (`#141414`) and `--ink-on-dark-muted` (`#c5c2bd`) tokens replace the hard-coded hexes in the hero stats card, ready for L-05/L-09 and toasts — the card looks identical.

### L-03d · Clerk cost on marketing pages (audit P3)

**Files:** `src/app/layout.tsx`, `(public)/layout.tsx`, `components/marketing/nav-bar.tsx`
**Done when:** Network panel numbers for `/` (JS transferred, requests) are recorded before and after; Clerk loads only where needed (e.g. `ClerkProvider` scoped so the marketing nav's auth slot doesn't pull the full client on first paint, or deferred until idle) with signed-in state still shown; if no change is worth it, the measured numbers and the decision are written into this task. `/` still prerenders.

### L-04 · Features section

**Files:** `components/marketing/{section-header,feature-card}.tsx`, `_sections/features.tsx`
**Done when:** "More than a link in bio." + lede and 4 feature cards (icon tiles) render in a 4-up grid that wraps.

### L-05 · Live editor band

**Files:** `components/marketing/dark-band.tsx`, Button `dark` variant, `_sections/editor-band.tsx`
**Done when:** dark band with chip, h2, "Open the editor" (→ sign-up) and the mini editor mock (block rows, phone with `<ProfileMock>`, inspector rows, "Saved" success badge).

### L-06 · Compare section

**Files:** `components/marketing/comparison-table.tsx`, `_sections/compare.tsx`
**Done when:** table vs "a typical link-in-bio tool" with the tinted Linkify column, teal checks, muted minus, "Limited"/Pro chips; scrolls horizontally on mobile.

### L-07 · Pricing section + `/pricing` 🧪

**Files:** `lib/pricing.ts`, `components/ui/segmented.tsx`, `components/marketing/pricing-card.tsx`, `_sections/pricing.tsx`, `(public)/pricing/page.tsx`, `tests/unit/pricing.test.ts`
**Done when:** Monthly / "Annual · 2 months free" toggle switches $5/$12 ↔ $50/$120 per year (A8, unit-tested); Pro card highlighted; buttons → `/sign-up`; `/pricing` renders the same section.

### L-08 · FAQ section

**Files:** `components/marketing/faq-item.tsx`, `_sections/faq.tsx`
**Done when:** two columns (heading + "Reach out anytime") and 5 `<details>` items, first open, +/− button flips.

### L-09 · Final CTA + footer

**Files:** `components/marketing/footer.tsx`, `_sections/final-cta.tsx`, `(public)/{privacy,terms}/page.tsx`
**Done when:** dark "Claim your link." band and footer row (wordmark + Customers, Pricing, Resources, Privacy, Terms) on every public page; Privacy/Terms are placeholders.

### L-10 · Mobile + polish

**Done when:** every section stacks cleanly at 390px; anchor targets aren't hidden under the nav (`scroll-margin-top`); transitions off under `prefers-reduced-motion`; `/` still prerenders.

### L-11 · E2E smoke — Landing

**Done when:** Playwright: type a username in the claim field → sign-up URL carries it; each nav anchor scrolls to its section. Runs in CI first (F11) — Chromium can't install locally on macOS 13.

---

## M0 — Foundation (continued)

### F9a · App shell: Sidebar + Topbar

**Files:** `components/app/{sidebar,topbar}.tsx`, `dashboard/layout.tsx`
**Done when:** `/dashboard` shows the shell from `screens.md` (sidebar groups — only link built routes —, profile switcher card, trial card; topbar breadcrumb, URL pill, "View live") around an empty main panel; current-Profile context (cookie).

### F9b · Onboarding step 1 — claim your link

**Done when:** a new user is sent to onboarding once; 52px prefix input with live availability + reserved-word check (reserved list must include every top-level route: `dashboard`, `api`, `q`, `sign-in`, `sign-up`, `sso-callback`, `customers`, `pricing`, `resources`, `privacy`, `terms`); timezone auto-detected; a `?username=` from the landing claim field (carried through sign-up) prefills it; Continue inserts `profiles` through RLS (owner `profile_members` row via the F6 trigger).

### F9c · Onboarding steps 2–3 + live preview

**Done when:** step 2 option cards (import cards are UI only — M5) and step 3 theme tiles (the 8 onboarding looks) with the phone preview updating live; "Open my editor" lands on the empty 3-column editor.

### F10 · Public page skeleton (~1.5h)

`/[username]` fetches Profile + active Blocks via service role, cached with `tag: profile:<id>` and `revalidate: 60`; `notFound()` for unknown/reserved names; renders via `<BlockList>` (F8.2).
**Depends:** F8.3 · **Done when:** `/yourname` renders the stub `link` block; `/dashboard` is not captured by the route.

### F11 · Deploy + CI (~2h)

Vercel project, `linkify-prod` Supabase project, Clerk webhook `/api/webhooks/clerk` (svix-verified; `user.created` → same upsert as `ensureAccount`, `user.deleted` → delete Account, cascading its Profiles), Clerk prod instance, env vars, migrations applied to prod. GitHub Action: lint, typecheck, unit + RLS tests (RLS tests connect to `linkify-dev` via a `DATABASE_URL` repo secret — never prod).
**Done when:** production URL serves sign-up → onboarding → public page; CI green on push.

---

## M1 — MVP (30 tasks)

### M1-01 · Profile settings form

**Depends:** F9c · **Files:** `dashboard/settings/profile`, `actions/profile.ts`
**Done when:** display name, bio, username (unique + reserved check), timezone save and show in preview.
**Out:** avatar (M1-02).

### M1-02 · Cloudinary avatar upload

**Depends:** M1-01 · **Files:** `api/cloudinary/sign`, `lib/cloudinary.ts`
**Done when:** signed upload works; `avatar_url` stores public ID; rendered with `f_auto,q_auto` at the inspector-chosen size.
**Out:** block thumbnails (M1-09).

### M1-03 · Profile header renderer

**Depends:** M1-02 · **Files:** `components/public/ProfileHeader.tsx`
**Done when:** avatar, name, bio, verified badge render identically in preview and on `/[username]`; "collapse long bio" truncates with expand.

### M1-05 · Editor state + live preview wiring

**Depends:** F9c · **Files:** `dashboard/blocks/EditorProvider.tsx`
**Done when:** the editor's center phone renders the Profile's blocks through `<BlockList mode="editor">` from client state; a "Saved / Saving…" badge in the Topbar.

### M1-06a · Left panel lists blocks 🧪

**Depends:** M1-05 · **Files:** `actions/blocks.ts` (read), left panel
**Done when:** block rows (icon tile, title, meta) list the Profile's blocks; selecting one shows the selected state and opens its `Editor` from `editor-registry.ts`.

### M1-06b · Add block from the menu 🧪

**Depends:** M1-06a
**Done when:** "Add block" menu generated from the registry; picking a type runs the create action (config validated by `parseBlock`, `revalidateTag(profile:<id>)`) and the block appears in the list and preview; editing fields autosaves debounced (~800ms); invalid config shows field errors.

### M1-06c · Toggle visibility + delete 🧪

**Depends:** M1-06b
**Done when:** row switch toggles `is_active` (hidden row style, block leaves the preview); inspector delete removes it after confirm; both actions unit-tested for validation and revalidation.

### M1-07 · Drag-to-reorder

**Depends:** M1-06b · **Files:** dnd-kit integration
**Done when:** dragging reorders preview immediately and persists `position`; reload keeps order.

### M1-08 · Link block (URL + emoji/icon thumbnail) 🧪

**Depends:** M1-06b, F8.3 (extends the stub `link` type) · **Files:** `blocks/link/*`
**Done when:** accepts `https://` and `mailto:` only (schema test); title; thumbnail none / emoji / built-in icon (lucide subset); opens in new tab with `rel="noopener"`.

### M1-09 · Link block image thumbnail

**Depends:** M1-08, M1-02
**Done when:** image thumbnail uploads via the Cloudinary helper and renders optimized.

### M1-10 · Highlight layout for links

**Depends:** M1-08
**Done when:** a link can be `list` (default) or `highlight` (large featured card); both render in preview/public. (A1)

### M1-11 · Per-block style overrides

**Depends:** M1-08
**Done when:** block background, text color, font, border width/radius override theme via CSS variables; "reset to theme" clears them.

### M1-12 · 7 block animations

**Depends:** M1-08
**Done when:** pulse, shake, bounce, wobble, glow, jiggle, swing selectable per block; disabled under `prefers-reduced-motion`.

### M1-13 · Theme model + the 12 drawn themes 🧪

**Depends:** F10 · **Files:** `src/themes/types.ts`, `src/themes/catalogue.ts`, `applyTheme.ts`
**Done when:** `Theme` type per `public-page.md` (background, buttonColor, ink, derived buttonInk, buttonStyle, corners, header, font); `resolveTheme(themeId, theme_settings)` merges overrides (unit test, incl. buttonInk 4.5:1); the 12 drawn themes defined; `/[username]` visibly renders in its Profile's theme via CSS vars; fonts via `next/font` from a fixed set.

### M1-18 · Theme picker (`dashboard/design`)

**Depends:** M1-13
**Done when:** category-filtered tile grid shows the catalogue; clicking applies to the preview and saves `theme_id`.

### M1-14 · Themes batch 1 — Light + Soft (to 25 total)

**Depends:** M1-18
**Done when:** the new themes appear in the picker with correct category and tile preview.

### M1-15 · Themes batch 2 — Bold (to 37)

**Depends:** M1-18
**Done when:** new themes visible in the picker.

### M1-16 · Themes batch 3 — Playful (to 50)

**Depends:** M1-18
**Done when:** gingham, checkerboard, etc. as pure CSS backgrounds, visible in the picker.

### M1-17 · Themes batch 4 (to 60)

**Depends:** M1-18
**Done when:** the picker shows "60 themes". (Names for unnamed themes — see Needs spec.)

### M1-19 · Inspector: header layout, background, text color

**Depends:** M1-18
**Done when:** header layout (classic / centered / hero), background (solid / gradient / image), text color save to `theme_settings` and preview live.

### M1-20 · Inspector: avatar size/border/shadow, collapse bio, social icon size

**Depends:** M1-19
**Done when:** sliders and toggle update preview live and persist.

### M1-21 · Inspector: font & button customization

**Depends:** M1-19
**Done when:** heading/body font, button style (fill/outline/shadow), radius, colors override the theme.

### M1-22 · Social row block

**Depends:** M1-06b · **Files:** `blocks/social_row/*`
**Done when:** pick platforms (simple-icons), enter handles/URLs, reorder; icon size from inspector.

### M1-24a · Block Schedule editor + preview badge 🧪

**Depends:** M1-06b · **Files:** `lib/schedule.ts`, schedule inspector group
**Done when:** schedule editor (start/end, recurring weekdays) in block settings; preview shows a "Scheduled" badge on blocks outside their window; `isVisible(schedule, now, tz)` covers start-only, end-only, window, recurring weekdays, DST boundary — all unit-tested.

### M1-24b · Public page hides scheduled-out blocks

**Depends:** M1-24a, F10
**Done when:** `/[username]` filters server-side via `isVisible` (hidden URLs absent from the HTML); a block scheduled to end in the past disappears from the public page.

### M1-25 · Skip-to-Link 🧪

**Depends:** M1-24a · **Files:** `proxy.ts`, `lib/redirect.ts`
**Done when:** settings UI for URL + window; middleware returns 307 while active (cached lookup); `isRedirectActive` unit-tested; `/dashboard` never redirected.

### M1-26 · Public page metadata & polish

**Depends:** M1-03
**Done when:** `<title>`, description, default OG image (avatar); good mobile layout; branded 404.

### M1-27 · Dashboard Home

**Depends:** F9a
**Done when:** shows public URL with copy button, open-in-new-tab, and links to Design / Blocks.

### M1-29 · Landing hero shows the real renderer

**Depends:** M1-03, M1-13
**Done when:** the landing hero and editor band render `<ProfileMock>`'s sample through the real profile header + `<BlockList>` in the Sunset theme; `profile-mock.tsx` deleted; `/` still prerenders.

### M1-28 · E2E smoke — MVP

**Done when:** Playwright: sign up → onboarding → apply theme → add link → visit `/username` → link visible and opens.

---

## M2 — Special Blocks (20 tasks)

### M2-01 · Tabs CRUD + editor tab switcher 🔒

**Done when:** create / rename / reorder / delete tabs; blocks assigned to a tab; editor filters list by tab.

### M2-02 · Public tab navigation

**Depends:** M2-01
**Done when:** tab bar on public page switches content client-side; works with zero tabs (no bar). Direct tab URLs are M4.

### M2-03 · Folder block + tree editing

**Done when:** Folder type; drag blocks into/out of a Folder (`parent_folder_id`); one level only (A2).

### M2-04 · Folder renderer (collapsible / group)

**Depends:** M2-03
**Done when:** collapsible Folders expand with Framer animation; non-collapsible render as a visual group.

### M2-05 · Grid & carousel layouts for Folders

**Depends:** M2-04
**Done when:** Folder `layout` grid (2-col) and carousel (swipe/scroll-snap) render children. (A1)

### M2-06 · Visitor search bar

**Done when:** design toggle; client-side filter over block titles incl. Folder children; empty-state message.

### M2-07 · Embed block 🧪

**Done when:** `toEmbedUrl()` handles YouTube, Vimeo, Spotify, SoundCloud URL variants (unit-tested); lazy iframe; unsupported URL shows editor error.

### M2-08 · Rich text editor

**Done when:** Tiptap with headings, bold, italic, link; stores JSON in `config`.

### M2-09 · Rich text renderer 🧪

**Depends:** M2-08
**Done when:** JSON rendered to React nodes without `dangerouslySetInnerHTML`; links get `rel="noopener nofollow"`; `javascript:` URLs dropped (test).

### M2-11 · Mailing list block + lead endpoint 🧪

**Files:** `api/leads/route.ts`, `blocks/mailing_list/*`
**Done when:** editor (headline, button text, success message); renderer submits to `/api/leads` and shows the success state; endpoint does a service-role insert into `audience_leads` with Zod validation, honeypot, Postgres rate limit (A4) and rejects block IDs not on that Profile (unit-tested).

### M2-12 · Audience page

**Depends:** M2-11
**Done when:** `dashboard/audience` lists Leads (RLS), filter by block, CSV export.

### M2-13 · Form block — field builder

**Done when:** add/reorder/remove fields: text, email, phone, dropdown (options), checkbox; required flag.

### M2-14 · Form block — renderer + validation 🧪

**Depends:** M2-13, M2-11
**Done when:** `buildFormSchema(fields)` (shared client/server, unit-tested) validates; submission lands in `form_data`.

### M2-15 · Email gate add-on

**Depends:** M2-11, M2-04
**Done when:** gate flag on links/Folders; Visitor enters email → Lead captured → `/api/gate` returns URL / children (A3); unlock remembered in `localStorage`.

### M2-16 · File storage + upload 🔒

**Done when:** private Supabase Storage bucket with Profile-scoped path policy; editor uploads via signed upload URL; type/size limits (PDF, images, docs ≤ 25MB).

### M2-17 · File download block

**Depends:** M2-16
**Done when:** renderer button hits `/api/download/[blockId]` → short-lived signed URL redirect; inactive/scheduled-out blocks return 404.

### M2-18 · Share drawer

**Done when:** visitor share button opens drawer with page QR (`qrcode` lib), copy link, native share where supported.

### M2-19 · vCard download 🧪

**Depends:** M2-18
**Done when:** contact fields in settings (`profiles.contact`); `/[username]/vcard` returns a valid `.vcf` (escaping unit-tested); button in share drawer.

### M2-20 · ⌘K quick search (dashboard)

**Done when:** shadcn `Command` palette jumps to nav routes and to a block by title.

### M2-21 · E2E smoke — Special blocks

**Done when:** add Folder with 2 links + mailing list → submit email on public page → Lead appears in Audience.

---

## M3 — Analytics, Pixels, QR & SEO (15 tasks)

### M3-01 · Track page views + "Views today" on Home 🧪

**Depends:** M1-27 · **Files:** `api/e/route.ts`, `lib/visitorHash.ts`, beacon
**Done when:** visiting `/[username]` increments a "Views today" counter on Dashboard Home; endpoint accepts `page_view | block_click | social_click`; `visitorHash = sha256(ip+ua+profileId+date+secret)` (unit-tested, rotates daily); country from `x-vercel-ip-country`; referrer normalized to host; rate-limited; beacons use `navigator.sendBeacon` and never fire from the editor preview.

### M3-04 · Analytics page — filters + KPI tiles 🔒🧪

**Depends:** M3-01
**Done when:** presets (7D / 30D / Year / All) + custom range + Unique/Total drive KPI stat cards for views, block clicks, social clicks; numbers come from `analytics_timeseries` / `analytics_breakdown` (`security invoker`, RLS applies, tested against seeded events).

### M3-05 · Time-series chart

**Depends:** M3-04
**Done when:** daily chart for the 3 metrics; empty state.

### M3-06 · Per-block performance table

**Done when:** clicks and CTR per block, sortable.

### M3-07 · Country map + table

**Done when:** world choropleth (react-simple-maps) + top-countries table.

### M3-08 · Referrer breakdown

**Done when:** grouped sources (Instagram, TikTok, X, Direct, Other) with counts.

### M3-09 · Meta Pixel + GA4 injection 🧪

**Done when:** settings inputs validate ID formats (tested); scripts injected via `next/script` on public page only, never in the dashboard.

### M3-10 · Pinterest verification + custom footer logo

**Done when:** Pinterest code adds a `<meta name="p:domain_verify">`; footer logo uploads and replaces the Linkify footer.

### M3-11 · Verification badge request 🔒

**Done when:** `verification_requests` table; "Request badge" submits once per Profile and shows status (approval is manual — see Needs spec).

### M3-12 · QR codes CRUD

**Done when:** `dashboard/qr` list/create/edit; destination = Profile, a Link block, or custom URL; unique `short_code`; editing destination keeps the code.

### M3-13 · QR redirect + scan logging 🧪

**Files:** `app/q/[code]/route.ts`
**Done when:** 302 to destination; logs `qr_scan` with device type (`parseDevice(ua)` tested) and country; the QR list shows the scan count going up after a scan.

### M3-14 · QR styling + download

**Done when:** foreground/background, dot & corner styles (`qr-code-styling`); live preview; PNG/SVG download.

### M3-15 · QR center logo

**Depends:** M3-14
**Done when:** logo upload (Cloudinary); error correction forced to H; still scans (manual phone check).

### M3-16 · QR scan stats

**Depends:** M3-13
**Done when:** per-QR total scans, timeline, device and country breakdown.

### M3-17 · E2E smoke — Analytics & QR

**Done when:** visit page + click link + hit `/q/<code>` → counts appear on Analytics and QR stats.

---

## M4 — Pro Tier (12 tasks)

### M4-01 · Entitlements + gating 🧪🔒

**Done when:** `getEntitlements(plan_tier)` (tested); `requirePro()` in Pro server actions; upsell badge in UI; DB trigger caps non-Pro Accounts at 1 owned Profile. (`plan_tier` set manually until Billing exists.)

### M4-02 · Profile switcher + create Profile

**Done when:** sidebar switcher lists all Profiles the user is a Member of; Pro can create more.

### M4-03 · Duplicate Profile 🧪

**Done when:** SQL function copies Profile, tabs, blocks in one transaction, remapping `tab_id` and `parent_folder_id`; new username required; tested.

### M4-04 · Invite Collaborator

**Done when:** owner enters email → server finds/creates Clerk user → inserts `profile_members` editor row; owner can remove them.

### M4-05 · Magic login link

**Depends:** M4-04
**Done when:** owner generates a Clerk sign-in token link for a Collaborator; link signs them in and lands on that Profile; Collaborator can't see owner's other Profiles or Billing.

### M4-06 · Shared themes 🔒

**Done when:** `custom_themes` (Account-owned); "Save current design as theme"; apply to any of the Account's Profiles.

### M4-07 · Direct tab URLs

**Done when:** `/[username]/[tabSlug]` opens that tab for Pro Profiles (non-Pro → redirect to root); "Copy tab link" in editor.

### M4-08 · OG metadata overrides

**Done when:** custom OG title, description, image (Cloudinary) used by `generateMetadata`; validated in a social card debugger.

### M4-09 · Custom domain — connect

**Done when:** add domain UI calls Vercel Domains API; stores `custom_domain`; shows required DNS records and live verification status.

### M4-10 · Custom domain — routing

**Depends:** M4-09
**Done when:** middleware maps host → username (cached) and rewrites to the Profile; Skip-to-Link and analytics work on custom domains.

### M4-11 · Custom domain — removal & apex/www

**Depends:** M4-10
**Done when:** remove domain detaches from Vercel; apex ↔ www redirect handled.

### M4-12 · E2E smoke — Pro

**Done when:** Pro account duplicates a Profile, switches to it, invites a Collaborator who edits a block via magic link.

---

## M5 — Public API & Instagram (7 tasks)

### M5-01 · API key management 🧪🔒

**Done when:** generate key (shown once), store `sha256` in `key_hash`, label, revoke; hashing tested.

### M5-02 · API auth + read endpoints

**Depends:** M5-01
**Done when:** a "Test key" button on the keys page calls `GET /api/v1/profiles` and shows the JSON; `Authorization: Bearer` → key lookup → short-lived Supabase JWT (A5) → RLS client; `GET /api/v1/profiles/:id/blocks`; updates `last_used_at`; rate-limited; 401 on bad key.

### M5-04 · REST — blocks write + OpenAPI doc

**Done when:** `POST / PATCH / DELETE /api/v1/blocks` validated by the registry; static OpenAPI JSON served.

### M5-05 · Instagram connect (OAuth) 🔒

**Done when:** Meta app configured; connect flow stores encrypted long-lived token in `instagram_connections`.

### M5-06 · Instagram webhook → link blocks 🧪

**Depends:** M5-05
**Done when:** a Meta test event creates link blocks visible in the editor (chosen Tab/Folder); verify-token handshake + payload signature check; `extractLinks(caption)` tested; dedupe by media ID.

### M5-08 · Token refresh schedule

**Done when:** Vercel Schedule refreshes tokens nearing expiry; settings show "Token refreshed · expires in N days" or the failure.

### M5-09 · API contract test

**Done when:** test hits v1 endpoints with a real key; cross-Account access returns 404.

---

## Needs spec (not planned — requirements missing)

- **Billing / Stripe** — checkout, plan changes, webhooks → `plan_tier`; what happens when the Trial ends (prices and trial length: A8).
- **Privacy / Terms copy** — legal text for the placeholder pages (L-09).
- **Mockups, Print** — sidebar names only.
- **Referrals / affiliate dashboard** — `affiliate_code` column exists, no flows or payout rules.
- **Short Links** — no table or behaviour defined (overlap with QR `short_code`?).
- **AI Chat (beta)** — no data, model, or UX spec; plus how "beta access" is granted.
- **Theme names** — PRD names ~22 of 60 themes.
- **Verification approval** — who reviews badge requests, and where (internal admin?).
- **Analytics retention** — how long raw `analytics_events` are kept / when to roll up.
