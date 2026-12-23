# READ FIRST: Addendum of 22 December 2026

Purpose: tells the person or AI who already has the Build Pack how to add this folder WITHOUT overwriting existing work.

## Rules
1. Everything in this folder has a new, unique name (prefix `A`, suffix `-addendum`, or `-v3`). **Copy the folder in as it is. Nothing here replaces an existing file.**
2. Where an existing file and an addendum file disagree, the addendum is newer for the topics listed in `docs/A00-RECONCILIATION.md`. Do not delete the old file; follow the addendum and note it in CHANGELOG.md.
3. Existing work stays. If the build team already changed docs, code or tokens, keep it unless it conflicts with a rule here.

## What is inside
| Path | What it is |
|---|---|
| `docs/A00-RECONCILIATION.md` | What to change in the existing build, file by file |
| `docs/A00-DESIGN-v3.md` | Current design direction (navy and gold, serif display) |
| `docs/A02-sitemap-changes.md` | Pages and menu to add |
| `docs/A04-typography-v3.md`, `A05-colour-v3.md` | Fonts and colours, with calculated contrast |
| `docs/A12-legal-additions.md` | Rows to append to docs/12 |
| `docs/A13-cms-schema-additions.md` | Extra CMS types |
| `docs/A14-open-items-additions.md`, `A15-gap-register-additions.md` | Rows to append to docs/14 and docs/15 |
| `docs/A16` to `A26` | Research dossier, initiatives, vision, youth/volunteer pages, CMS comparison, photo sourcing, reference teardown, **content bible (A24: every word)**, hero spec, image assets |
| `docs/AGENTS-ADDENDUM.md` | Rules to append to AGENTS.md |
| `styles/addendum-overrides.css` | Gold + serif override, loaded after existing CSS |
| `styles/*-reference-v4.css` | Full reference CSS (for the preview only; do not import in the app) |
| `reference/hero-preview.html` | Hero with the supplied portraits (open in a browser) |
| `assets/client-supplied/` | The 4 images the client supplied (interim) |
| `data/sources-addendum.csv`, `image-licences-addendum.csv` | Source register and image log |
| `PROMPT-NEXT-STEPS.md` | The prompt to paste into the AI tool |

## Placement
Put this folder at the repository root (next to the existing docs, styles and data folders) as `_addendum-2026-12-22/`. Then paste `PROMPT-NEXT-STEPS.md` into the AI tool.

## Honest status
Facts are sourced in A16 and `data/sources-addendum.csv`. Credentials (MBA, PMP, MSc I/O Psychology, MITD) come from one undated third-party graphic and need client confirmation. The supplied images are low-resolution and unconfirmed for permission. His current government title is unconfirmed for 2026. Fonts of the reference site were read from a screenshot.
