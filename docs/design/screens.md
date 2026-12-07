# Screens

What each screen on the design canvas contains, where it lives in the app, and which plan tasks build it. Component names refer to `components.md`; public-page details are in `public-page.md`.

- **Live canvas:** https://claude.ai/artifact/GNAeR7XfLpHwo58MK7nR6K (page "App design"; interactive boards have a Play button).
- **Exact markup:** `canvas/<Screen>.dc.html`. These are canvas exports: `{{ }}` holes, `<sc-for>`, `<sc-if>` and `<dc-import>` are the canvas runtime's template syntax, and the `<script type="text/x-dc">` class holds sample data and interactions. Read values from them; don't ship them.
- All figures in brackets (`[1,284]`, `[YOUR PRICE]`, `[CODE]`) are placeholders, not real data.
- Layouts are fluid: a `max-width` container, `flex-wrap` columns that stack below ~768px, toolbars that wrap, tables in `overflow-x-auto`.

---

## Landing — `/` (public) · `canvas/Landing.dc.html`

Marketing page, white background, container 1280 with 40px gutters, sections 112px apart.

1. **Nav** — floating pill bar: wordmark · Features / Compare / Pricing / FAQ (anchor links) · ghost "Log in" · primary "Get started" → sign-up.
2. **Hero** (two columns, stack on mobile) — accent chip "Link in bio, grown into a mini site"; h1 Inter 600 84px/0.98 `-0.04em` "One link for everything you make."; 17px lede; **claim field** (`linkify.co/` + input + `lg` "Claim your link →", carries the username into sign-up); three teal-check proof items. Right: shell-colored `rounded-3xl` panel with the phone frame (Sunset theme sample) and two floating cards (new lead, weekly stats).
3. **Features** — h2 60px "More than a link in bio." + lede; 4 feature cards: Make it yours (palette), Auto-publish from Instagram, Group links into folders, Grow into a whole site.
4. **Live editor band** (dark, `rounded-3xl`) — copy + "Open the editor" button; a mini editor mock (blocks list, phone, inspector rows, "Saved").
5. **Compare** — comparison table vs "a typical link-in-bio tool" (no competitor names): folders, tabs, forms/mailing list, Instagram sync, scheduling & Skip-to-Link (Limited), custom domain (Pro), multiple profiles & collaborators (Pro vs Enterprise), QR codes with stats (Limited).
6. **Pricing** — segmented Monthly / "Annual · 2 months free"; Starter and Pro cards (Pro highlighted). Prices are `[YOUR PRICE]` until Billing is specced (PLAN › Needs spec).
7. **FAQ** — two columns: heading + "Reach out anytime" link; 5 `<details>` items (first open).
8. **Final CTA** (dark band) + footer row (Customers, Pricing, Resources, Privacy, Terms).

Plan: L-01…L-11 (one visible section per task), then M1-29 swaps the hero mock for the real renderer.

---

## Onboarding — first visit to `/dashboard` · `canvas/Onboarding.dc.html` · F9b, F9c

Two panes on white, 8px outer padding. Left: wordmark + "Step N of 3"; centered 500px column. Right: `rounded-2xl bg-shell` panel with a "Live preview" outline chip and the phone frame showing the profile in the chosen theme.

- **Progress:** 3 equal 6px pill segments with labels Username · Import · Theme; completed = orange.
- **Step 1 — Claim your link:** 52px prefix input (`linkify.co/`, orange focused state, teal check when available) + availability helper; timezone row (globe tile, IANA name, "Detected" chip); reserved-names note.
- **Step 2 — Start from something:** radiogroup of 3 option cards — Import from Instagram, Import an existing link page, Start from scratch; Instagram handle input under it. (Import flows are M5/out of scope; the cards are the UI.)
- **Step 3 — Pick a starting look:** 4×2 grid of theme tiles (Sunset, Paper, Midnight, Sage, Gingham, Ocean, Mono, Lilac); preview updates live.
- **Footer actions:** `lg` outline "Back" (steps 2–3) + `lg` primary "Continue" (fills the row); step 3 ends with "Open my editor".

---

## Block editor — `/dashboard` (Blocks) · `canvas/Editor.dc.html` · F9a, M1-05…M1-12, M1-24a, M2-01, M2-03

App shell (sidebar `active="blocks"`, Topbar `page="Blocks"`), main panel split in three:

1. **Left, 340px** (`border-r`, padding 20): title "Blocks" + count chip; tab switcher = segmented control (Home / Shop / About) + ghost `+` icon button (M2-01); full-width primary "Add block" opening a 2-column menu with the 8 types (Link, Folder, Social row, Embed, Rich text, Mailing list, Form, File download) generated from the block registry; block rows (drag grip, icon tile, title, meta, scheduled badge, visibility switch). Folder children are indented 20px (one level, A2).
2. **Center, flexible** — `bg-canvas` with a 20px dot grid (`radial-gradient(#e2dfdb 1px, transparent 1px)`); Phone / Desktop segmented control; phone frame rendering the live preview. The selected block shows a 2px orange outline + soft halo in the preview; highlight layout renders as a 20px-radius tall card.
3. **Right, 320px** inspector (`border-l`, padding 20), groups separated by dividers with 11px uppercase labels:
   - Header: accent icon tile, type label, block title, `sm` destructive delete icon button.
   - **Content:** Title, URL.
   - **Appearance:** Layout (List / Highlight), Thumbnail (None / Emoji / Icon / Image), Animation select (None, Pulse, Shake, Bounce, Wobble, Glow, Jiggle, Swing).
   - **Visibility:** Schedule switch, Email gate switch, "Style overrides → Theme" row.

Autosave status lives in the Topbar ("Saved").

---

## Themes & design — `/dashboard/design` · `canvas/Themes.dc.html` · M1-18…M1-21, M4-06

App shell (`active="design"`, `page="Design"`).

- **Gallery** (padding 28): h1 28px "Themes" + subline; outline "Save as shared theme" with a Pro chip (M4-06); category filter as `sm` pill buttons (All / Light / Soft / Bold / Playful, active = dark, each with a count); theme tile grid (min 156px, gap 14); "Showing 12 of 60 themes."
- **Customize panel** (380px, `bg-canvas`, `border-l`): compact phone frame preview; Header (Classic / Centered / Hero), Buttons (Fill / Outline / Shadow), Corners (Square / Soft / Pill) as segmented controls; Font select (Inter / Serif / Mono); Avatar size range 40–96px with the value shown. Every control updates the preview live.

The theme model behind it is in `public-page.md`.

---

## Analytics — `/dashboard/analytics` · `canvas/Analytics.dc.html` · M3-04…M3-08

App shell (`active="analytics"`, `page="Analytics"`), content `bg-canvas` padding 28, gap 20.

- Header: h1 "Analytics" + "range label"; segmented presets (7D / 30D / Year / All) and Total / Unique, both on white with a ring.
- **KPI row:** 4 stat cards — Page views (eye), Block clicks (link), Social clicks (at), Click-through (chart) with delta badges and sparklines.
- **Over time:** line chart card (views area + clicks line, legend).
- **Bottom row** (3 cards, wrap): Top blocks table (icon tile, name, clicks, CTR), Countries bar list (ink bars; the PLAN's choropleth map can sit above it), Referrers bar list (orange bars: Instagram, TikTok, Direct, X, Other).

Empty state (no data yet): one sentence + primary action, e.g. "No views yet. Share your link to start collecting data."

---

## Audience & QR — `/dashboard/audience` + `/dashboard/qr` · `canvas/Audience.dc.html` · M2-12, M3-12…M3-16

Shown side by side on the canvas; in the app they are two routes sharing these parts.

- **Audience:** h1 + "[38] leads from mailing lists, forms and email gates."; outline "Export CSV"; search field + source select; leads table (avatar + email, source badge with icon — Mailing list = accent, Form / Email gate = neutral — details, date) with paging footer.
- **QR codes:** h2 + "Editable destination, same code."; primary `sm` "New QR"; editor card — QR preview in a 16px-radius frame (8px-radius code, orange center logo), name, `linkify.co/q/[CODE]`, scans / mobile badges; Destination select (Profile, Block, Custom URL); Foreground / Background color fields; Dots and Corners segmented (Square / Round); Center logo switch; PNG and SVG download buttons. Below: list card of other codes (icon tile, name, scans).

---

## Public profile — `/[username]` · `canvas/Public.dc.html` · F10, M1-03, M2-02, M2-04…M2-06, M2-11, M2-18, M2-19

Styled by the creator's Theme, not by this system. Full anatomy and theme model: `public-page.md`.

---

## Shared components on the canvas

- `canvas/Sidebar.dc.html` — prop `active`: home · blocks · design · settings · analytics · audience · qr · billing.
- `canvas/Topbar.dc.html` — prop `page`: the breadcrumb label.
- `canvas/Main.dc.html` — the design-system board: tokens, every component state, icon set, block types, voice.
