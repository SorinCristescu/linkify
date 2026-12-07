# Linkify Design System

Linkify's product UI (landing, auth, dashboard) uses the **NeuralMed design system**, copied from `ai-medical-platform/docs/NeuralMed-Design-System`. Its visual base is the Oberon look: light, technical, editorial — a precision instrument, not a playful consumer app. **v0.2** (Dec 2026) softens it: rounded geometry, hairline borders and a quiet shadow scale. The live reference is the Linkify design canvas (design system page + shared Sidebar/Topbar components).

> **Scope:** this governs Linkify's own chrome. **Public Profile pages** (`linkify.co/<username>`) are styled by the creator's chosen **Theme** (60 themes, PLAN M1-13…M1-21, picker M1-18 first), not by this system.

Live canvas: https://claude.ai/artifact/GNAeR7XfLpHwo58MK7nR6K — page **Design system** (tokens, every component state, shared Sidebar/Topbar) and page **App design** (all screens; interactive ones have a Play button).

## Files

| Path             | What                                                                                                                             |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `README.md`      | This file: foundations, iconography, brand, voice                                                                                |
| `components.md`  | Every component: sizes, radii, colours, states, Tailwind recipe, built ✅ or to build 🔨                                         |
| `screens.md`     | Every screen: route, layout, regions, interactions, PLAN tasks                                                                   |
| `public-page.md` | Public profile anatomy, theme model and the 12 drawn themes                                                                      |
| `tokens/`        | `colors.css`, `typography.css`, `spacing.css`, `effects.css`, `fonts.css`, `base.css` (imported by `styles.css`)                 |
| `guidelines/`    | Specimen cards (open in a browser): colors, type, spacing, borders, motion, iconography                                          |
| `assets/icons/`  | The canvas icon set: 42 SVGs (24px grid, `currentColor`, stroke 1.6) + `sprite.svg`                                              |
| `assets/logo/`   | Text wordmark SVGs (light and dark)                                                                                              |
| `assets/fonts/`  | Inter + Geist Mono TTFs (reference copies; the app loads them via `next/font/google`)                                            |
| `canvas/`        | Exact source of every canvas board (`*.dc.html`), for reading values. Prettier-ignored so they stay byte-identical to the canvas |

**In the app**, tokens are mapped onto shadcn's CSS variables in `src/app/globals.css`, so shadcn components inherit them. Change a value there, not in component files.

## Visual foundations

- **Color:** page `#ffffff`; app shell `#f4f2ef` (behind sidebar + main panel); canvas `#faf9f7` (content areas, table headers, hover); cards `#ffffff`; chips/segments `#f2f0ee`; lines `#e7e4e0` (hairline) and `#d2ceca` (inputs, outline buttons); text neutrals `#616060` (muted) and `#141414`/`#000` (ink). `#9e9e9e` is for icons and disabled fills, never text. **One accent:** orange `#f97316` for CTAs and active states (hover `#ea580c`; chips and icon tiles `#ffedd5`; selected fill `#fff7ed`), with **black text** on it — white on this orange fails contrast. Orange _text_ on white uses `#c2410c`. Teal `#0dc0af` only for success/confirmed (text `#0a6f66`). Danger red `#dc2626` (text on tints `#b91c1c`). Dark sections (`#141414`) at most 1–2 per page. The brand gradient is for rare hero moments only — never on controls.
- **Type:** **Inter** (400–700) for headings — large, tight (`letter-spacing: -0.03em`, line-height 1.0–1.15), sentence case. **Geist Mono** for everything else: body, buttons, labels, captions, tables. Buttons and labels are **UPPERCASE** with `+0.05em` tracking. Max 3–4 sizes per screen; hierarchy through size/weight/color, never extra fonts.
- **Spacing:** 4px grid, compact. Tight 4–8, groups 12–16, sections 24–32, breaks 48+.
- **Corners: rounded, from one scale** (names match Tailwind/shadcn): `sm` 6 (checkbox, swatch) · `md` 8 (thumbnails, small tiles) · `lg` 12 (inputs, list rows, nav items, menu items, icon tiles) · `xl` 16 (cards, panels, menus, toasts) · `2xl` 24 (dialogs, sheets, marketing cards) · `3xl` 32 (feature bands) · `full` (buttons, chips, switches, segmented controls; avatars circular). Nested corners stay concentric: inner radius = outer radius − padding.
- **Hairline first, shadow second:** 1px `#e7e4e0` on cards and panels. Four ink-tinted shadows only: `xs` (cards, buttons), `sm` (active segment), `md` (menus, popovers, toasts), `lg` (dialogs, sheets, device frames). Overlays sit on a 40% ink scrim — no blur. No zebra striping; table rows split by hairlines.
- **Interaction:** transitions `150ms ease-out` (300ms for drawers/folders). Hover on white → `#faf9f7` with a darker border; primary → `#ea580c`. **Selected** = orange border + `#fff7ed` fill + 3px `#ffedd5` ring, everywhere. Inputs focus with an orange border + `#ffedd5` ring; keyboard focus on everything else is a 2px `#005fcc` outline. Disabled = 45% opacity. Respect `prefers-reduced-motion`.
- **Motifs (use sparingly):** numbered section labels (`01`), icon tiles (36px, `lg` radius, accent-soft for features), segmented pill controls, a dark phone frame (48px outer / 38px screen) for every preview.
- **Sizes:** buttons 44px (default) / 36px (sm) / 52px (lg), inputs 44px. Labels and buttons 11–12px uppercase mono, `+0.05em`.

## Iconography

One stroke set: 24px grid, stroke 1.6, round caps and joins, `currentColor`. 16px in dense rows, 18px default, 20–22px in feature tiles. Ink by default, muted `#616060` when inactive, orange `#ea580c` when active in the sidebar. **Emoji: never.** No illustrations or colour photography in product chrome.

**In code use `lucide-react`** (installed) with `strokeWidth={1.6}` — the canvas set was drawn to match it. Use the SVGs in `assets/icons/` only where Lucide has no equivalent (brand icons).

| Canvas (`assets/icons/`)  | `lucide-react`                   | Where                                                            |
| ------------------------- | -------------------------------- | ---------------------------------------------------------------- |
| `home`                    | `House`                          | nav: Home                                                        |
| `blocks`                  | `LayoutList`                     | nav: Blocks                                                      |
| `palette`                 | `Palette`                        | nav: Design, style overrides                                     |
| `settings`                | `SlidersHorizontal`              | nav: Settings                                                    |
| `chart`                   | `ChartLine`                      | nav: Analytics, CTR                                              |
| `users`                   | `Users`                          | nav: Audience, vCard                                             |
| `qr`                      | `QrCode`                         | nav: QR codes                                                    |
| `card`                    | `CreditCard`                     | nav: Plan & billing                                              |
| `copy`                    | `Copy`                           | copy link                                                        |
| `ext`                     | `ArrowUpRight`                   | open / view live                                                 |
| `share`                   | `Share`                          | share                                                            |
| `plus` / `minus`          | `Plus` / `Minus`                 | add, FAQ, compare table                                          |
| `grip`                    | `GripVertical`                   | drag handle                                                      |
| `link`                    | `Link`                           | Link block                                                       |
| `folder`                  | `Folder`                         | Folder block                                                     |
| `at`                      | `AtSign`                         | Social row block                                                 |
| `play`                    | `SquarePlay`                     | Embed block                                                      |
| `text`                    | `AlignLeft`                      | Rich text block                                                  |
| `mail`                    | `Mail`                           | Mailing list block                                               |
| `form`                    | `ClipboardList`                  | Form block                                                       |
| `dl`                      | `Download`                       | File download, export                                            |
| `search`                  | `Search`                         | search, ⌘K                                                       |
| `chev` / `updown`         | `ChevronDown` / `ChevronsUpDown` | selects, folders, profile switcher                               |
| `check` / `x`             | `Check` / `X`                    | success, close                                                   |
| `trash`                   | `Trash2`                         | delete                                                           |
| `cal`                     | `Calendar`                       | schedule                                                         |
| `lock`                    | `Lock`                           | email gate                                                       |
| `zap`                     | `Zap`                            | animation                                                        |
| `phone` / `monitor`       | `Smartphone` / `Monitor`         | preview device                                                   |
| `arrow`                   | `ArrowRight`                     | CTAs                                                             |
| `image`                   | `Image`                          | image thumbnail                                                  |
| `eye`                     | `Eye`                            | page views                                                       |
| `globe`                   | `Globe`                          | countries, timezone                                              |
| `spark`                   | `Sparkle`                        | hero chip                                                        |
| `badge`                   | `BadgeCheck`                     | verified badge                                                   |
| `insta` / `tiktok` / `yt` | — (removed from Lucide)          | stand-ins; real social icons come from simple-icons (PLAN M1-22) |

Unicode arrows in Geist Mono (`→ ↗ ↘`) are fine inside text, e.g. delta badges.

## Brand

Text wordmark **linkify.** — Inter 700, `letter-spacing: -0.03em`, ink `#141414` with the dot in `#ea580c` (`#f97316` on dark). 20px in the app sidebar, 22px in marketing nav, 18px in the footer. Render it as text in the app; `assets/logo/wordmark*.svg` are for places that need a file (they need Inter available).

## Voice

Calm and direct, no hype: short quantified claims, no superlatives, no exclamation marks. Headlines in sentence case; buttons and labels in UPPERCASE mono (`GET STARTED`, `CONTINUE WITH EMAIL`).

## Not copied from NeuralMed

Logos (Linkify uses a text wordmark), the medical UI kits, component prototypes, screenshots, and NeuralMed's product copy.
