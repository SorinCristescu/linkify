# Linkify Design System

Linkify's product UI (landing, auth, dashboard) uses the **NeuralMed design system**, copied from `ai-medical-platform/docs/NeuralMed-Design-System`. Its visual base is the Oberon look: light, technical, editorial — a precision instrument, not a playful consumer app.

> **Scope:** this governs Linkify's own chrome. **Public Profile pages** (`linkify.co/<username>`) are styled by the creator's chosen **Theme** (60 themes, PLAN M1-13…M1-21), not by this system.

## Files

- `styles.css` — imports everything in `tokens/` (open any `guidelines/*.html` in a browser to see specimens)
- `tokens/` — `colors.css`, `typography.css`, `spacing.css`, `effects.css`, `fonts.css`, `base.css`
- `guidelines/` — specimen cards: colors, type, spacing, borders, motion, iconography
- `assets/fonts/` — Inter + Geist Mono TTFs (reference copies; the app loads the same families via `next/font/google`)

**In the app**, tokens are mapped onto shadcn's CSS variables in `src/app/globals.css`, so shadcn components inherit them. Change a value there, not in component files.

## Visual foundations

- **Color:** page `#ffffff`; surface `#f2f0ee` (warm gray — cards, panels, chips); neutrals `#dedcda → #c5c2bd → #9e9e9e → #616060 → #3d3b3b`; border ink `#202020`. **One accent:** orange `#f97316` for CTAs, links, active states (pressed `#ea580c`), with **black text** on it — white on this orange fails contrast. Teal `#0dc0af` only for success/confirmed. Danger red `#dc2626` (kept distinct from the orange accent). Dark sections (`#202020` / `#141414`) at most 1–2 per page. The brand gradient is for rare hero moments only — never on controls.
- **Type:** **Inter** (400–700) for headings — large, tight (`letter-spacing: -0.03em`, line-height 1.0–1.15), sentence case. **Geist Mono** for everything else: body, buttons, labels, captions, tables. Buttons and labels are **UPPERCASE** with `+0.04em` tracking. Max 3–4 sizes per screen; hierarchy through size/weight/color, never extra fonts.
- **Spacing:** 4px grid, compact. Tight 4–8, groups 12–16, sections 24–32, breaks 48+.
- **Corners: none — except buttons.** Radius is 0 on cards, inputs, panels and dialogs. **Buttons are fully rounded (pill)** — a Linkify deviation from the NeuralMed/Oberon square system. Avatars stay circular. Grouped buttons (`data-slot=button-group`) stay square so they sit flush.
- **Borders over shadows:** 1px solid `#202020`, or 1px dashed `#c5c2bd` hairlines. **No box-shadows, no blur/backdrop-blur**, no zebra striping.
- **Interaction:** transitions `150ms ease-out`. Hover on white → `#f2f0ee`; on filled → opacity 0.9. Focus = outline/ring in `#005fcc`. Disabled = muted colors. Respect `prefers-reduced-motion`.
- **Motifs (use sparingly):** numbered section chips (`01 INTRO`), corner-bracket markers on stats, full-width bar buttons (pill-shaped in Linkify), dashed connector lines.

## Iconography

- Prefer Unicode in Geist Mono first: `→ ↗ ✓ ×`.
- Otherwise **Lucide** (already installed as `lucide-react`) at `stroke-width 1.5`, 16–20px, ink color.
- **Emoji: never.** No illustrations or color photography in product chrome.

## Voice

Calm and direct, no hype: short quantified claims, no superlatives, no exclamation marks. Headlines in sentence case; buttons and labels in UPPERCASE mono (`GET STARTED`, `CONTINUE WITH EMAIL`).

## Not copied from NeuralMed

Logos (Linkify uses a text wordmark), the medical UI kits, component prototypes, screenshots, and NeuralMed's product copy.
