# AGENTS.md

Purpose: operating rules for any AI coding tool working on this repo. Read before writing code. `CLAUDE.md` points here.

## Project in one line
Personal leadership website for Hon. Damilare Orimoloye (Youth Leader, APC Lagos State; Senior Special Assistant to the Lagos State Governor on Sports). Credible, fast, mobile-first, easy to keep updated. Registration happens on external Google Forms.

## Reading order
DESIGN.md → docs/01 … docs/22 (docs/16 first for facts; data/sources.csv for URLs) → styles/tokens.css → styles/globals.css → reference/style-tile.html.
If two files conflict: client brief > docs/14-open-items.md decisions > docs/* > DESIGN.md. Report the conflict; don't silently pick.

## Stack (details in docs/13-tech-stack.md)
Next.js (App Router, TypeScript strict) · server rendering by default · headless CMS with roles (Sanity recommended; Payload or WordPress acceptable if client prefers) · Google Forms for registration · Vercel under the client's own account.
**Pin exact versions** in package.json (no `^`/`latest`). On day one record chosen versions in CHANGELOG.md. Versions were NOT verified when this pack was written.

## Commands (create these scripts; keep names)
- `npm run dev` · `npm run build` · `npm run start`
- `npm run lint` · `npm run typecheck` · `npm run test` (unit) · `npm run e2e` (Playwright: layout + a11y smoke at listed widths)
Definition of done requires lint, typecheck, build and e2e to pass.

## Hard rules (guardrails)
1. **Never invent** facts, quotes, stats, dates, awards, names, phone/email, addresses, social handles, legal text. Use a visible placeholder: `TODO(content)`, `TODO(brand)`, `TODO(legal)`, `TODO(tech)` (use the `.todo` class) and add it to docs/14.
2. **No web photos.** Never download, hotlink or embed images from the internet or search results. Use the neutral placeholder component until the client supplies originals.
3. **Tokens only.** No hard-coded colours, font sizes, spacing, radii. Use `styles/tokens.css` variables. Add a token first if one is missing.
4. **No `100vw`, no `overflow-x: hidden` on html/body.** Fix the real cause of overflow.
5. **Same content on mobile and desktop.** Don't hide content with `display:none` to dodge layout problems.
6. **Accent colour is fill-only.** Buttons are accent fill + ink text. Never white text on accent. Accent text only via `--link` (accent-dark).
7. **Do not add** donations, public comments, user accounts, tracking pixels, chat widgets, auto-playing media, carousels or popups.
8. **No custom backend** beyond the CMS. No storing personal data from youth forms on our servers; the form data lives in the client's Google account.
9. **Dependencies:** only what docs/13 lists. Ask before adding more. Prefer none for small tasks.
10. **Security:** secrets in env vars only, `.env.example` committed, never real keys. HTTPS, security headers (CSP, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy), sanitised CMS rich text, CMS roles enforced (docs/13).
11. **Keep party and government roles separate** in copy, imagery and logos (docs/12). No party or Lagos State emblems until client confirms written permission (`TODO(brand)`).
12. **Claims need a source and date.** Plans are not results. Do not write "delivered/commissioned/completed" unless the source says so.
13. **Do not publish** his date of birth, home address, family details, or personal phone numbers.
14. **Facts come only from docs/16-18 and docs/22, or the client.** Titles shown must be the client-confirmed ones; if unconfirmed, render a `TODO(content)` placeholder, not a guess. Do not copy article text; link to sources.
15. **No images unless logged** in `data/image-licences.csv` (docs/21).
16. **Language:** Nigerian English spelling-consistent with British conventions (organisation, programme). Yoruba characters (ẹ ọ ṣ and tone marks) must render correctly.

## Working method
- Work in the phases listed in README.md. Stop after each phase and report.
- At each phase report: what changed; commands run + results; widths tested (360, 390, 768, 1024, 1280, 1440, 1366x768); what you could NOT verify.
- Zero console errors/warnings in production build.
- Write small, readable components. Content types live in `/content-model` (CMS schema) and are documented in docs/13.
- Commit messages: imperative, one concern per commit.

## Definition of done (per page)
- Matches docs/02 content slots and docs/03 layout; uses only tokens.
- No horizontal scroll 360-1440; tap targets ≥44px; focus visible; keyboard operable.
- Lighthouse (mobile) Performance ≥90, Accessibility ≥95, SEO ≥95, Best Practices ≥95 on a production build. If unmeasurable, say so.
- LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 targets (docs/11).
- Metadata + JSON-LD present (docs/09). Open items listed (docs/14).
