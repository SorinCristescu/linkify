# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: solo creators (creators, influencers, musicians) building and editing their own public page, often from a phone, to send their audience from one bio link to everything they make. Secondary: small businesses using the page as a mini website, and agencies managing several client Profiles on the Pro plan. Visitors are anonymous people browsing a creator's public page on mobile; they never sign in.

## Product Purpose

Linkify is a block-based link-in-bio platform: an Account builds a public Profile at `linkify.co/<username>` from Blocks (links, folders, embeds, rich text, mailing lists, forms, file downloads, social rows) and sees who visits. Success for a creator is a page they set up in about a minute, keep current without effort, and use to grow an audience (views, clicks, captured Leads).

## Positioning

A link in bio that grows into a mini site: folders, tabs, forms, embeds, files, Instagram auto-sync, scheduling and a live editor, at $5/mo (Pro $12/mo), where typical link-in-bio tools stop at a list of links.

## Operating Context

- Creators edit in a 3-column live editor (blocks list, phone preview, inspector) and pick from 60 Themes; the same renderer draws the editor preview and the public page.
- Public Profile pages are styled by the creator's Theme, not by Linkify's product design system; Linkify's own chrome (landing, auth, dashboard) follows `docs/design/`.
- New Accounts start with a 14-day Trial; plans are Starter and Pro (annual = 10× monthly).

## Capabilities and Constraints

- Vocabulary is fixed in `CONTEXT.md` (Account, Profile, Block, Folder, Tab, Theme, Schedule, Skip-to-Link, Lead, Member, Collaborator, Visitor, Username, Trial); use these terms in UI copy.
- Stack: Next.js 16 (App Router, Cache Components), Tailwind 4, shadcn/Base UI, Clerk (passwordless email code + Google), Supabase with RLS, deployed on Vercel.
- Build order and scope live in `docs/PLAN.md`; every task ends with a visible change. Billing, trial-end behaviour, Mockups/Print, Referrals, Short Links, AI Chat and legal copy are explicitly undecided ("Needs spec").

## Brand Commitments

- Name and wordmark: **linkify.**, text only (Inter 700, orange dot). No logo mark.
- Voice: calm and direct, no hype; short quantified claims, no superlatives, no exclamation marks; headlines in sentence case, buttons and labels in UPPERCASE mono.
- Comparisons name no competitors ("a typical link-in-bio tool").
- Product chrome uses no emoji, illustrations or colour photography.

## Evidence on Hand

None yet: pre-launch, no customers, testimonials, usage numbers or press. Figures in marketing mockups (e.g. the hero stats card) are illustrative sample UI, never claims. Do not fabricate customers, logos, testimonials, ratings or metrics; `/customers` stays a placeholder until real material exists.

## Product Principles

1. Set up in a minute, maintained without effort: defaults and automation over configuration.
2. Grow from a link list into a mini site without switching tools.
3. One renderer everywhere: what the creator previews is exactly what Visitors see.
4. Visitors' pages are fast, mobile-first and never break on bad data.
5. Honest claims only: no invented proof, no competitor names.

## Accessibility & Inclusion

WCAG AA: text and button ink at 4.5:1 (derived per Theme on public pages, never trusted from the theme author), visible keyboard focus, 44px touch targets, labelled icon-only controls, and no motion under `prefers-reduced-motion`.
