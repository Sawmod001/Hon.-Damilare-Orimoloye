# Build Pack: Hon. Damilare Orimoloye personal leadership website

Purpose: entry point. Tells a human (and an AI coding tool) what this folder is, what to read first, and what to paste into the tool.

Version 1.0 · December 2026 · Built to the Website Master Brief v1.0 (Part 9 Build Pack).

## How to use (for SAWMOD)
1. Upload this whole folder (or the zip, unzipped) to your AI coding tool (Claude Code, Cursor, Codex, etc.).
2. Paste the **Coder prompt** below as the first message.
3. The tool reads `AGENTS.md` first, then the docs in order. Review each phase output before approving the next.
4. Anything marked `TODO(...)` is waiting on the client. Do not let the tool invent it.

## Read order
`AGENTS.md` → `DESIGN.md` → `docs/01` … `docs/22` (start with 16) → `styles/` → `reference/style-tile.html`

## What is new in v2
Deeper research (docs/16-17, data/sources.csv), the brief's missing pages (docs/18-19), CMS comparison (docs/20), photo sourcing plan (docs/21) and draft copy (docs/22). Read docs/16 section 1 first: his current title is unconfirmed.

## Honest status (read before you start)
- **Preview deployed.** Vercel project: `abdusawmod/web`; preview alias: https://hon-damilare-orimoloye.vercel.app.
- **Preview is team-protected.** Open https://vercel.com/abdusawmod/web/settings/deployment-protection, sign into `abdusawmod`, and turn Standard Protection off for public Preview review.
- **Placeholder CMS.** Preview uses `todo0001` and returns designed empty states until the client-owned Sanity project is created.
- **Proposal, not approved.** Direction, palette, fonts and stack are recommendations marked *Assumed*. Client sign-off is still needed.
- **Client brief:** sections 1-7 and the Phase 4-6 tail received; sections 8-12 still missing. The brief wins on conflicts. See `docs/14` and `docs/15`.
- **Biography is thin.** Keep Fit Lagos and sports work are well documented; education, profession, awards, hometown are not found online. The "psychologist, Ph.D. in view" claim in the brief could not be verified. `TODO(content)`.
- **Benchmark teardown is incomplete.** Fewer sites were opened than the Master Brief asks (8-10). Labelled in `docs/15`.
- **Tool/library versions are pinned in the app.** Use pnpm 10.28.1, Node.js 26 locally, and Node.js 24 on Vercel. Record upgrades in `CHANGELOG.md`.
- **No photos are included, by design.** Do not download any from the internet; see `docs/21-photo-sourcing.md` for the fast legitimate routes and a message to send his team.
- Not legal advice. `docs/12-legal-and-trust.md` lists topics for a Nigerian lawyer to review.

## Coder prompt (paste this)
```
You are building a personal leadership website for Hon. Damilare Orimoloye.
Read AGENTS.md first, then DESIGN.md, then docs/01 to docs/22 in order. Use styles/tokens.css and
styles/globals.css as the only source of design values; compare your output with reference/style-tile.html.

Rules: never invent facts, quotes, statistics, awards, contact details or legal text. Unknown content is
rendered as a visible TODO(content|brand|legal|tech) placeholder and listed in docs/14-open-items.md.
Never download or hotlink photos from the web. Registration stays on external Google Forms.
The CMS is for publishing only (blog, events, gallery). No custom backend beyond that.

Work in phases and stop after each for review:
1) Scaffold + tokens + layout shell (header, footer, skip link)  2) Home page  3) Inner pages
4) CMS: News, Events, Gallery  5) SEO + structured data  6) Accessibility, performance, security pass.
At each phase: run lint, type-check and build; test at 360, 390, 768, 1024, 1280, 1440 and 1366x768;
report what you verified and what you could not verify. Zero console errors. No horizontal scroll.
Pin dependency versions. Ask before adding any dependency not listed in docs/13-tech-stack.md.
```

## File index
| File | What it is |
|---|---|
| AGENTS.md / CLAUDE.md | Rules, commands, guardrails for AI tools |
| DESIGN.md | Design direction in one page |
| docs/01-brief.md | Who, why, audience, goals, verified facts |
| docs/02-sitemap-and-content.md | Menu, pages, sections, copy slots |
| docs/03-layout-and-responsive.md | Grid, breakpoints, page wireframes |
| docs/04-typography.md | Fonts, scale, Yoruba characters |
| docs/05-colour.md | Palette with computed contrast |
| docs/06-components.md | Component specs |
| docs/07-motion.md | Motion rules |
| docs/08-imagery.md | Photo rules, hero spec, captions |
| docs/09-seo-and-schema.md | SEO and JSON-LD |
| docs/10-accessibility.md | WCAG 2.2 AA checklist |
| docs/11-performance.md | Budgets |
| docs/12-legal-and-trust.md | Legal/political/trust flags |
| docs/13-tech-stack.md | Stack, CMS roles, forms, hosting, security |
| docs/14-open-items.md | Everything still needed from the client (with our working assumptions) |
| docs/15-gap-register.md | What we did not verify |
| docs/16-research-dossier.md | Everything found about him, with sources and dates |
| docs/17-initiatives-dossier.md | Initiative pages we can launch with |
| docs/18-vision-mission-achievements.md | Vision page options, highlights ledger |
| docs/19-youth-and-volunteer-pages.md | Registration pages and form fields |
| docs/20-cms-options-comparison.md | CMS comparison and recommendation |
| docs/21-photo-sourcing.md | How to get real photos |
| docs/22-draft-copy.md | Draft page text for approval |
| data/sources.csv | Source register (URLs, dates, confidence) |
| reference/style-tile.html | Visual reference, open in a browser |
| CHANGELOG.md | Pack history |
| docs/DEPLOY.md | Vercel account, project, environment, domain and launch setup |
| web/pnpm-lock.yaml | Verified pnpm dependency lockfile |
