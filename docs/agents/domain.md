# Domain Docs

How the engineering skills should consume this repo's domain documentation when exploring the codebase. This is a single-context repo; the glossary is `CONTEXT.md` (it plays the role the skills call `GLOSSARY.md`).

## Before exploring, read these

- **`CONTEXT.md`** at the repo root: the domain glossary (Account, Profile, Block, Folder, Tab, Theme, Schedule, Skip-to-Link, Lead, Member, Collaborator, Visitor, Username, Trial).
- **`docs/adr/`**: read ADRs that touch the area you're about to work in.

If any of these files don't exist, **proceed silently**. Don't flag their absence; don't suggest creating them upfront. The `/domain-modeling` skill (reached via `/grill-with-docs` and `/improve-codebase-architecture`) creates them lazily when terms or decisions actually get resolved. New terms go into `CONTEXT.md`, never a separate `GLOSSARY.md`.

## File structure

```
/
├── CONTEXT.md
├── docs/adr/
│   ├── 0001-clerk-jwt-rls-no-anon-policies.md
│   └── 0002-profile-membership-not-account-ownership.md
└── src/
```

## Use the glossary's vocabulary

When your output names a domain concept (in an issue title, a refactor proposal, a hypothesis, a test name), use the term as defined in `CONTEXT.md`. Don't drift to synonyms the glossary explicitly avoids (e.g. "page" for Profile, "widget" for Block, "user" for Account or Visitor).

If the concept you need isn't in the glossary yet, that's a signal: either you're inventing language the project doesn't use (reconsider) or there's a real gap (note it for `/domain-modeling`).

## Flag ADR conflicts

If your output contradicts an existing ADR, surface it explicitly rather than silently overriding:

> _Contradicts ADR-0001 (Clerk JWTs drive RLS, no anon policies), but worth reopening because…_
