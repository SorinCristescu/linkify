# Linkify

A block-based link-in-bio platform: creators build a public landing page from Blocks, and Visitors browse it.

## Language

**Account**:
The billing and identity owner, one per Clerk user; holds the plan tier.
_Avoid_: User, customer, tenant

**Trial**:
The free 14-day period a new Account gets before choosing the Starter or Pro plan.
_Avoid_: Free tier, free plan, demo

**Profile**:
One public landing page with its own username, theme, and Blocks; owned by exactly one Account.
_Avoid_: Page, site, bio

**Username**:
A Profile's unique public handle, forming its address `linkify.co/<username>`; 3–30 characters of lowercase letters, digits, `_` or `-`, and never a reserved route name.
_Avoid_: Handle, slug, link name

**Block**:
One unit of content on a Profile (link, folder, embed, rich text, form, etc.), identified by its Block Type.
_Avoid_: Widget, item, card, element

**Folder**:
A Block that contains other Blocks; collapsible (expands on tap) or a static visual group.
_Avoid_: Group block, container, section

**Tab**:
A named segment of a Profile's public page, each showing its own set of Blocks.
_Avoid_: Page, section, subpage

**Theme**:
A named preset of visual tokens (colors, fonts, button style, background) a Profile starts from and may override.
_Avoid_: Skin, template, style

**Schedule**:
The time window (start/end and/or recurring weekdays, in the Profile's timezone) during which a Block is visible.
_Avoid_: Timer, publish rule

**Skip-to-Link**:
A temporary, scheduled redirect that sends all of a Profile's Visitors straight to one URL.
_Avoid_: Redirect (alone), forward, bypass

**Lead**:
Contact data a Visitor submits through a mailing list Block, form Block, or email gate.
_Avoid_: Subscriber, contact, submission

**Member**:
A Clerk user granted access to a Profile, with role owner or editor.
_Avoid_: Admin, seat

**Collaborator**:
A Member with the editor role — someone who edits a Profile they don't own (e.g. an agency's client).
_Avoid_: Client, managed user, guest editor

**Visitor**:
An anonymous person viewing a Profile's public page; never has a Clerk session.
_Avoid_: User, guest, audience

## Relationships

- An **Account** owns one **Profile** (Starter) or many **Profiles** (Pro)
- A **Profile** has exactly one owner **Member** (its **Account**'s Clerk user) and zero or more **Collaborators**
- A **Collaborator** always has a Clerk identity; a **Visitor** never does
- A **Visitor** views a **Profile** without authenticating
- A **Profile** has zero or more **Tabs**; a **Block** belongs to at most one **Tab**
- A **Folder** contains one level of child **Blocks** (no Folders inside Folders)
- A **Block** has at most one **Schedule**; a **Profile** has at most one **Skip-to-Link**
- A **Lead** belongs to one **Profile** and records the **Block** that captured it

## Example dialogue

> **Dev:** "When a **Visitor** submits the mailing list form, which **Account** does the lead belong to?"
> **Domain expert:** "To the **Account** that owns the **Profile** they were viewing — the **Visitor** never has an identity of their own."

## Flagged ambiguities

- "client/collaborator" in the PRD — resolved: a **Collaborator** is a **Member** with a real Clerk identity, never a token-only session.
- "user" could mean the Clerk user, the **Account**, or a **Visitor** — resolved: use **Account** for the owner and **Visitor** for public traffic.
