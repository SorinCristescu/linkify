# Public profile page & themes

`linkify.co/<username>` is styled by the creator's **Theme**, not by the product design system: Inter only, softer colours, generous rounding. The same renderer draws the editor preview, the onboarding preview and the live page (F8.2 `<BlockList>`). Reference: `canvas/Public.dc.html` (390×844, interactive) and the theme logic in `canvas/Themes.dc.html`.

## Theme model (M1-13)

Applied as CSS variables on the page root; per-Profile overrides live in `theme_settings`.

| Field         | Values on the canvas                                                            | Notes                                                                                    |
| ------------- | ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `background`  | solid hex, linear gradient, or CSS pattern (repeating-linear / repeating-conic) | Playful themes are pure CSS (gingham, checker)                                           |
| `buttonColor` | hex                                                                             | Fill colour, or border + text colour for Outline                                         |
| `ink`         | hex                                                                             | Name, bio and icons                                                                      |
| `buttonInk`   | derived                                                                         | `#1c1917` on light buttons (`#fff`, `#f8fafc`, `#fef3c7`), `#fff` otherwise; check 4.5:1 |
| `buttonStyle` | `fill` · `outline` · `shadow`                                                   | Shadow = hard `3px 3px 0 #1c1917` offset, no blur                                        |
| `corners`     | `square` 2px · `soft` 10px · `pill` 9999px                                      | Applies to link buttons                                                                  |
| `header`      | `classic` (left-aligned) · `centered` · `hero` (avatar +24px)                   |                                                                                          |
| `font`        | Inter · Serif (Georgia) · Mono (Geist Mono)                                     | PLAN: fixed `next/font` set                                                              |
| `avatarSize`  | 40–96px, default 64 (96 on the full page)                                       |                                                                                          |

## Theme catalogue (12 of 60 drawn)

| Name     | Category | Background                                                            | Button    | Ink       |
| -------- | -------- | --------------------------------------------------------------------- | --------- | --------- |
| Sunset   | Playful  | `linear-gradient(180deg,#fdba74,#fb7185 60%,#a855f7)`                 | `#ffffff` | `#1c1917` |
| Paper    | Light    | `#faf7f2`                                                             | `#1c1917` | `#1c1917` |
| Midnight | Bold     | `#0f172a`                                                             | `#f8fafc` | `#f8fafc` |
| Sage     | Soft     | `#dfe7d8`                                                             | `#2f3e2c` | `#1f2a1d` |
| Gingham  | Playful  | `repeating-linear-gradient(90deg,#fecdd3 0 10px,#fff1f2 10px 20px)`   | `#be123c` | `#4c0519` |
| Ocean    | Bold     | `linear-gradient(180deg,#bae6fd,#2563eb)`                             | `#ffffff` | `#0c1a33` |
| Mono     | Light    | `#ffffff`                                                             | `#000000` | `#000000` |
| Lilac    | Soft     | `#ede9fe`                                                             | `#5b21b6` | `#2e1065` |
| Checker  | Playful  | `repeating-conic-gradient(#fde68a 0 25%,#fff7ed 0 50%) 0 0/24px 24px` | `#1c1917` | `#1c1917` |
| Forest   | Bold     | `#14532d`                                                             | `#fef3c7` | `#fef3c7` |
| Blush    | Soft     | `#fce7f3`                                                             | `#9d174d` | `#500724` |
| Linen    | Light    | `#f5f0e6`                                                             | `#7c2d12` | `#431407` |

The other 48 still need names and values (PLAN › Needs spec).

## Page anatomy (mobile-first, 390px reference)

Content column: `padding: 16px 20px 28px`, gap 16, scrolls inside the themed background.

1. **Share button** — top right, 40px circle `rgba(255,255,255,.7)`, `Share` icon → opens the share sheet.
2. **Header** — avatar 96px circle, 4px white border, soft shadow `0 8px 24px -10px rgba(28,25,23,.35)`; name Inter 600 24px `-0.025em` + verified `BadgeCheck` 20px (white fill); bio 14px/1.5, max 300px; social row of 40px translucent circles (icons from simple-icons per M1-22; the canvas uses outline stand-ins `assets/icons/insta|tiktok|yt.svg`).
3. **Tabs** (M2-02, only when there are tabs) — pill track `rgba(255,255,255,.4)` padding 4; tab 38px pill, active = white + `0 1px 3px rgba(28,25,23,.15)`, `role="tablist"`.
4. **Search** (M2-06, design toggle) — 44px pill `rgba(255,255,255,.55)`, 16px search icon, borderless input.
5. **Blocks**, gap 12:
   - **Link (list)** — pill, min-height 52, white, padding 0 8, shadow `0 1px 2px rgba(28,25,23,.08), 0 4px 12px -6px rgba(28,25,23,.18)`; leading 36px icon circle `#fff1e6` / `#9a3412`; title 15px 500. Hover lifts 1px.
   - **Link (highlight, A1)** — card `rounded 24px` white, 128px image/gradient top, title 600 15px + 12px meta, trailing `ArrowUpRight`.
   - **Folder** (M2-04/05) — a link pill with folder icon and a chevron that rotates 180° (300ms); `aria-expanded`. Grid layout: 2 columns of 92px tiles, `rounded 20px`, `rgba(255,255,255,.88)`, label bottom-left 13px 600.
   - **Mailing list** (M2-11) — white card `rounded 24px` padding 20: icon circle + "Join my list" 16px 600, one-line pitch 13px, 46px pill email input (`#fafaf9`, border `#e7e5e4`), 46px dark pill "Subscribe"; success state = teal check + "You're on the list. Thanks!".
   - **File download** (M2-17) — link pill with `Download` icon.
6. **Footer badge** — centered 30px pill `rgba(255,255,255,.55)` "Made with **linkify.**" (replaced by a custom footer logo, M3-10).

### Share sheet (M2-18 / M2-19)

Scrim `rgba(20,20,20,.5)`; sheet white, top radius 28px, padding `10px 20px 24px`, shadow `0 -20px 40px -20px rgba(0,0,0,.3)`. Grabber 40×5 pill `#e7e5e4`; title "Share <name>" 17px 600 + 36px round close; QR (140px, 12px radius) in a 24px-radius `#fafaf9` frame; three 50px pill buttons: outline "Copy linkify.co/<username>", outline "Save contact (vCard)", dark "Share" (native share where supported). `role="dialog"`.

## Accessibility on themed pages

- Check name/bio ink and button ink against each theme background at 4.5:1; derive `buttonInk`, don't trust the theme author.
- Focus ring on public pages: 2px `#1c1917` outline, 2px offset.
- Animations (M1-12) and the hover lift are off under `prefers-reduced-motion`.
