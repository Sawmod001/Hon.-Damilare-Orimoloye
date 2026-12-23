# A00 Reconciliation guide

Purpose: for an existing Build Pack that the team has already been working from, lists exactly what to add, append or supersede. Nothing here asks for deletion.

| Existing file | Action | Source in addendum |
|---|---|---|
| `styles/tokens.css`, `styles/globals.css` | **Keep.** Add one import of `styles/addendum-overrides.css` after them. If the build has no orange accent token with the same names, map the variables as noted in the CSS comments | `styles/addendum-overrides.css` |
| `DESIGN.md` | **Keep.** Add a line at the top pointing to A00-DESIGN-v3 | `docs/A00-DESIGN-v3.md` |
| `docs/04-typography.md` | **Superseded** for fonts (serif display + one sans). Keep the file; follow A04 | `A04-typography-v3.md` |
| `docs/05-colour.md` | **Superseded** for colours (gold, not orange). Keep; follow A05 | `A05-colour-v3.md` |
| `docs/02-sitemap-and-content.md` | **Patch** with the routes and menu changes | `A02-sitemap-changes.md` |
| `docs/12-legal-and-trust.md` | **Append** rows 14 to 18 | `A12-legal-additions.md` |
| `docs/13-tech-stack.md` | **Append** CMS types | `A13-cms-schema-additions.md` |
| `docs/14-open-items.md`, `docs/15-gap-register.md` | **Append** rows | `A14`, `A15` |
| `AGENTS.md` | **Append** addendum block | `AGENTS-ADDENDUM.md` |
| `docs/16` to `docs/26` (if the repo already has them from an earlier version) | **Keep**; treat A16 to A26 as newer. In particular `docs/22-draft-copy.md`, if present, is superseded by A24 | `A16` to `A26` |
| Any page copy already written in components | **Replace text** with A24 wording, keeping structure | `A24-content-bible.md` |
| Hero component | **Adjust** to A25 and A26 (interim image, flag, resolution check) | `A25`, `A26`, `reference/hero-preview.html` |
| `data/` | **Add** the two addendum CSVs next to existing files | `data/*-addendum.csv` |

## Known conflicts to expect
- Old palette used orange accent `#F26B21` and condensed Anton headings. The addendum uses gold `#D4A35A`, dark gold `#7A4E0F` and a serif display face. Orange values are retired.
- Older docs say "no photos are included". Four client-supplied images now exist (interim only).
- Older docs say the full client brief was missing. Sections 1 to 7 were received since.
- Old facts that changed: Sports Fiesta (Dec 2025) is now verified; Senior Special Assistant (SSA) on Sports was documented to 28 Dec 2025; credentials added (reported).

## Order of work
1. Copy the folder in. 2. Read A24, A26, A25. 3. Apply the table above. 4. Run lint, typecheck and build. 5. Continue with the next unfinished phase from README.md.
