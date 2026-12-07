# Components

Every component on the design canvas, with the exact values and a Tailwind recipe using the tokens in `src/app/globals.css`. Exact markup for each lives in `canvas/Main.dc.html` (the design-system board) and in the screen files next to it.

**Status:** ✅ exists in `src/components/ui/` · 🔨 build when its first screen needs it.

Shared rules:

- Corners: `rounded-sm` 6 · `md` 8 · `lg` 12 · `xl` 16 · `2xl` 24 · `3xl` 32 · `full`. Nested corners stay concentric (inner = outer − padding).
- **Selected** (rows, option cards, theme tiles, block rows): `border-primary bg-primary-tint ring-3 ring-primary-soft`.
- **Input focus:** `border-primary ring-3 ring-primary-soft`. **Keyboard focus** on everything else: 2px `#005fcc` outline, 2px offset.
- Transitions `150ms ease-out` (`transition-colors` / `transition-[…]`); 300ms for folders and drawers; none under `prefers-reduced-motion`.
- Touch targets ≥ 44px. Icon-only buttons need `aria-label`.

---

## Actions

### Button ✅ `ui/button.tsx`

Pill, mono uppercase, `tracking-[0.05em]`, `shadow-xs` on filled/outline.

| Size               | Height         | Padding | Text |
| ------------------ | -------------- | ------- | ---- |
| `lg`               | 52             | 28      | 13px |
| `default`          | 44             | 20      | 12px |
| `sm`               | 36             | 14      | 11px |
| `icon` / `icon-sm` | 44 / 36 square | —       | —    |

| Variant                | Look                                                     | Use                         |
| ---------------------- | -------------------------------------------------------- | --------------------------- |
| `default`              | orange `bg-primary`, black text, hover `primary-strong`  | one primary action per view |
| `outline`              | white, `border-input`, hover `bg-canvas` + darker border | secondary actions           |
| `ghost`                | transparent, hover `bg-secondary`                        | cancel, toolbar icons       |
| `destructive`          | `bg-destructive/10 text-destructive-text`                | delete in context           |
| `link`                 | `text-primary-text`, underline on hover                  | inline links                |
| 🔨 `dark`              | `bg-[#141414] text-white`, hover `#3d3b3b`               | "Choose a plan", marketing  |
| 🔨 `destructive-solid` | `bg-destructive text-white`, hover `destructive-text`    | confirm button in a dialog  |

Icon + label: icon 16px, gap 8, arrow icon trails (`→`), never leads. Disabled = 45% opacity.

### Icon tile ✅ `ui/icon-tile.tsx`

Square holder for an icon. `inline-flex items-center justify-center rounded-lg bg-secondary`.

| Size    | Radius | Icon  | Where                         |
| ------- | ------ | ----- | ----------------------------- |
| 28 / 32 | `md`   | 14–16 | table rows, block rows, menus |
| 36      | `lg`   | 18    | default                       |
| 40 / 44 | `lg`   | 18–20 | option cards, feature cards   |

Feature/selected variant: `bg-primary-soft text-orange-800`.

---

## Inputs

### Input ✅ `ui/input.tsx`

`h-11 rounded-lg border-input bg-background px-3.5 text-sm`, hover `border-foreground/30`, focus orange. Invalid: `border-destructive ring-3 ring-destructive-soft` + helper text `text-xs text-destructive-text`. Labels above, 12px (`text-xs`), `gap-1.5`.

### Prefix input (username) 🔨

```
<label class="flex h-11 overflow-hidden rounded-lg border border-input focus-within:border-primary focus-within:ring-3 focus-within:ring-primary-soft">
  <span class="flex items-center border-r border-border bg-canvas px-3 text-sm text-muted-foreground">linkify.co/</span>
  <input class="min-w-0 flex-1 px-3 outline-none" />
</label>
```

Availability helper under it: check icon 14px + `text-xs text-success-text` ("Available"), or the error style. Onboarding uses a 52px tall variant with a 28px teal check circle at the right end.

### Claim field (marketing) ✅ `marketing/claim-field.tsx`

One pill holding prefix, input and button: `flex items-center gap-1.5 rounded-full border border-input bg-background p-1.5 pl-5 shadow-[0_1px_2px_rgb(20_20_20/.05),0_8px_24px_-12px_rgb(20_20_20/.12)]`. Prefix `text-muted-foreground`, borderless input, `Button size="lg"` (48px inside). Max width 560.

### Select 🔨

Native `<select>` styled as Input with `appearance-none pr-9`, a 16px `ChevronDown` absolutely placed `right-3`, `text-muted-foreground`, `pointer-events-none`.

### Search field 🔨

Input with a 16px `Search` icon at `left-3.5` and `pl-10`.

### OTP input ✅ `ui/input-otp.tsx`

Six joined 48px slots, `rounded-lg` outer ends, orange active slot.

---

## Selection

### Segmented control 🔨 (base-ui `ToggleGroup` or `Tabs`)

- Container: `inline-flex gap-0.5 rounded-full bg-secondary p-1`. On a gray surface use `bg-background ring-1 ring-border`.
- Item: `h-[34px] rounded-full px-3 text-[11px] uppercase tracking-[0.05em] text-muted-foreground`, optional 15px icon.
- Active: `bg-background text-foreground shadow-sm`.
- Used for Total/Unique, date presets, Phone/Desktop, editor tabs, layout pickers, pricing Monthly/Annual.

### Switch 🔨 (base-ui `Switch`)

Track 36×20 `rounded-full`, off `bg-input`, on `bg-primary`. Knob 16px white, `shadow-[0_1px_2px_rgb(0_0_0/.25)]`, travels 16px. Always `role="switch"` + label. In rows: icon 16 (muted) + label + switch, row height 40.

### Checkbox 🔨

18px, `rounded-sm`, `accent-color: var(--primary)`, label `text-[13px]`, gap 10.

### Option card (radio card) 🔨

`flex w-full items-center gap-3.5 rounded-xl border border-border p-4 text-left`. Holds an icon tile (40), title (Inter 600 15px), description (12px muted), radio dot 20px (off: 1.5px `#c5c2bd` ring; on: 6px orange ring). Selected = the shared selected recipe. Group with `role="radiogroup"`.

---

## Display

### Badge / chip ✅ `ui/badge.tsx`

`inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 text-[11px] uppercase tracking-[0.05em]`, optional 12px icon or 6px status dot.

| Variant | Classes                                        | Use                             |
| ------- | ---------------------------------------------- | ------------------------------- |
| neutral | `bg-secondary text-secondary-foreground`       | Scheduled, counts, "Detected"   |
| accent  | `bg-primary-soft text-orange-800`              | Selected, "Mailing list" source |
| success | `bg-success-soft text-success-text` + teal dot | Live, Saved, ↗ deltas           |
| danger  | `bg-destructive-soft text-destructive-text`    | Error, ↘ deltas                 |
| pro     | `bg-primary text-primary-foreground`           | Pro gating                      |
| outline | `bg-background ring-1 ring-inset ring-input`   | Hidden, "Product chrome"        |

### Card ✅ `ui/card.tsx`

White, `ring-1 ring-border shadow-xs rounded-xl`. Padding 20–24 (dashboard), 28–32 (marketing, with `rounded-2xl`). Internal dividers: `border-border/70` (canvas: `#efece9`).

### Stat card (KPI) 🔨

Card, padding 18, gap 12: header row (icon tile 32 `bg-primary-soft text-orange-800` + label 13px, delta badge right), value Inter 600 34–40px `tracking-[-0.03em]`, sparkline 36px tall (2px stroke, orange for primary metrics, ink for secondary).

### Progress bar 🔨

Track `h-1.5 rounded-full bg-secondary` (8px on the design-system board), fill `rounded-full bg-primary`. Label row above: text 12px + muted value.

### Avatar / avatar group 🔨

Circle, initials Inter 600 11–12px on a pastel fill. Group: 32px, `border-2 border-background`, `-ml-2` overlap, `+N` chip last. Profile avatar on public pages: see `public-page.md`.

### Table 🔨

Inside a Card with `overflow-hidden`; wrap the table in `overflow-x-auto`. Header `bg-canvas`, 11px uppercase muted labels. Cells `px-5 py-3 text-[13px]`, rows split by `border-t border-border/70`, row hover `bg-canvas`, numbers right-aligned. Contact cells start with a 28px avatar. Footer row: "Showing 5 of N" + `sm` icon buttons for paging.

### Bar list (countries, referrers) 🔨

Row: label + value (`text-[13px]`), then a `h-1.5 rounded-full bg-secondary` track with a `rounded-full` fill (ink for countries, orange for referrers), gap 6, rows gap 14.

### Chart

Line chart, 220px tall: gridlines `#efece9`, baseline `#e7e4e0`, views = orange 2.25px line + orange gradient area (22% → 0%), clicks = ink 1.75px line, round caps/joins. Legend: 10px `rounded-[3px]` swatches.

---

## Overlays

### Menu / popover 🔨 (base-ui `Menu`)

`rounded-xl bg-popover p-1 shadow-md`. Items `flex h-10 items-center gap-2.5 rounded-lg px-3 text-[13px]`, hover `bg-shell`, 16px muted icons, optional right-aligned shortcut (11px muted). Separator `mx-2 my-1 h-px bg-border/70`. Destructive item `text-destructive-text`. The editor's add-block menu is a 2-column grid of items.

### Toast 🔨 (sonner or base-ui `Toast`)

`flex items-center gap-3 rounded-xl bg-[#141414] p-3 pl-4 text-[13px] text-white shadow-md`. Leading 22px teal circle with a black check, trailing `sm` ghost button (`border-[#3d3b3b] text-white`) for Undo.

### Dialog 🔨 (base-ui `Dialog`)

`rounded-2xl bg-popover p-6 shadow-lg` on a `bg-foreground/40` scrim (no blur). Title Inter 600 18px, body 13px/1.6, actions right-aligned: ghost Cancel + `destructive-solid` (or primary) confirm.

### Sheet ✅ `ui/sheet.tsx`

`rounded-*-2xl` on the open edge, `shadow-lg`, same scrim. Public-page share sheet is themed: see `public-page.md`.

---

## Editor pieces

### Block row 🔨

`flex items-center gap-1 rounded-lg border pr-3`, inner button `gap-2.5 px-1.5 py-2`: grip icon 16 (`#9e9e9e`) · icon tile 32 (`rounded-md`) · title 13px + meta 11px muted (both truncate) · optional "scheduled" badge (12px calendar) · switch.

| State        | Border                                              | Fill              | Extra                                                                         |
| ------------ | --------------------------------------------------- | ----------------- | ----------------------------------------------------------------------------- |
| default      | `border-border`                                     | white             | —                                                                             |
| selected     | `border-primary`                                    | `bg-primary-tint` | `ring-3 ring-primary-soft`, title 600, tile `bg-primary-soft text-orange-800` |
| hidden       | `border-input` (canvas: dashed on the system board) | `bg-canvas`       | muted title and icon, switch off                                              |
| folder child | indent 20px                                         | —                 | —                                                                             |

### Phone frame ✅ `ui/phone-frame.tsx`

Every preview uses the same device: 300×612, `rounded-[48px] bg-[#161616] p-2.5`, `shadow-[0_30px_60px_-24px_rgb(20_20_20/.45)]`, notch 84×22 pill at top 18, screen `rounded-[38px] overflow-hidden`. Compact (themes inspector): 216×432, outer 38 / screen 30, padding 8. The screen renders the real public-page renderer.

### Theme tile 🔨

`relative flex flex-col gap-1.5 rounded-xl border bg-background p-1.5` (156px min width, grid gap 14). Preview `h-[168px] rounded-[10px]` (= 16 − 6, concentric) showing the theme background, an avatar dot and three bars in the button colour/radius. Footer: name (Inter 600 13px) + category (11px muted). Selected: shared recipe + 24px orange check badge top-right with a 2px white ring.

---

## App shell

### Layout

`min-h-dvh flex flex-wrap bg-shell p-2`: Sidebar column (`flex: 1 1 232px; max-width: 248px`) + main panel `flex-[999_1_640px] min-w-0 rounded-xl bg-card ring-1 ring-border shadow-xs overflow-hidden` holding the Topbar and the screen. Inner content areas use `bg-canvas` with `p-7` (28px).

### Sidebar 🔨 (canvas: `canvas/Sidebar.dc.html`, prop `active`)

Transparent on the shell, padding `12px 10px 16px`, sections gap 20:

1. Wordmark (20px) + 36px ghost search button (⌘K).
2. Profile switcher: white `rounded-xl` card, border + `shadow-xs`, 34px gradient avatar, name (Inter 600 13px) + `linkify.co/…` (11px muted), `ChevronsUpDown` 16.
3. Nav groups **Workspace** (Home, Blocks, Design, Settings) · **Grow** (Analytics, Audience, QR codes) · **Account** (Plan & billing + Pro chip). Group labels 11px uppercase muted. Items `h-[38px] rounded-lg px-2.5 gap-2.5 text-[13px]`; icon 18 muted. **Active:** `bg-background font-semibold shadow-[0_1px_2px_rgb(20_20_20/.08),0_0_0_1px_var(--border)]`, icon `#ea580c`, `aria-current="page"`.
4. Trial card: white `rounded-xl` with border, title + "[N] days left", 6px progress, dark `sm` "Choose a plan" button.

### Topbar 🔨 (canvas: `canvas/Topbar.dc.html`, prop `page`)

`min-h-16 flex flex-wrap items-center gap-3 border-b border-border/70 bg-background px-4 pl-6`. Left: breadcrumb `lunestudio / Page` (13px, muted / `#c5c2bd` slash / semibold). Right: success "Saved" badge · URL pill (`h-9 rounded-full border bg-canvas pl-3.5 pr-1`, 28px round copy button) · primary `sm` "View live" with `ArrowUpRight`.

---

## Marketing pieces

**Wordmark ✅** `ui/wordmark.tsx` — `linkify.` Inter 700 22px, dot `text-primary-strong`; pass `className` for 18/20px.

| Piece                               | Spec                                                                                                                                                                                                                                                                         |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nav bar ✅ `marketing/nav-bar.tsx`  | Floating pill: `rounded-full border bg-background p-2 pl-5 shadow-xs`; links `rounded-full px-3 py-2 text-xs uppercase tracking-[0.05em]`, hover `bg-secondary`; ghost "Log in" + primary "Get started".                                                                     |
| Hero visual ✅ `_sections/hero.tsx` | `rounded-3xl bg-shell px-6 py-12` panel with the phone frame and two floating cards (`rounded-xl shadow-md`): a white "New lead" card with an accent icon tile, a dark stats card.                                                                                           |
| Feature card                        | `rounded-2xl border border-border/70 bg-canvas p-7`, 44px accent icon tile, Inter 600 20px title, 14px/1.6 body. 4-up grid, gap 16.                                                                                                                                          |
| Dark band                           | `rounded-3xl bg-[#141414] p-16 text-white`; chip `bg-[#262626] text-[#dedcda]`; inner mock `rounded-2xl bg-[#1f1f1f] border-[#2e2e2e]`. Max two dark bands per page (editor band + final CTA).                                                                               |
| Comparison table                    | Card `rounded-2xl overflow-hidden`; Linkify column `bg-primary-tint` with orange-800 header; ✓ = teal check 18px stroke 2.2, missing = muted minus, "Limited" in 12px muted.                                                                                                 |
| Pricing card                        | `rounded-2xl border p-8 gap-5.5`; price Inter 600 48px; full-width `lg` button; features list after a divider with 16px teal checks. Pro: `border-2 border-primary`, `shadow-[0_0_0_6px_var(--primary-tint),0_20px_40px_-24px_rgb(234_88_12/.35)]`, "Most popular" Pro chip. |
| FAQ item                            | `<details>` `rounded-xl border border-border/70 bg-canvas px-6 py-5`; summary Inter 600 18px with a 32px white round +/− button; answer 14px/1.7.                                                                                                                            |
| Footer                              | Dark CTA band (`rounded-3xl`, h2 56px, `lg` primary button) then a plain row: wordmark + pill links.                                                                                                                                                                         |
