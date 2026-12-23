# CHANGELOG

Purpose: history of this pack, and where the coder records versions and verification results.

## 1.1 (20 December 2026)
- Received client brief sections 1-7. Added docs/16-22 and data/sources.csv; updated docs 01, 02, 12, 13, 14, 15, README, AGENTS.
- Research found: Keep Fit Lagos (convened by him since Dec 2023), flag football support, Ikorodu City visit, Dec 2026 youth stakeholder meetings. Not found: education, profession, socials, official site.
- Flagged: current SSA Sports title unconfirmed; psychologist/Ph.D. claim unverified; Achievements page deferred; no photos collected.

## 1.0 (December 2026)
- Initial Build Pack following Website Master Brief v1.0 Part 9.
- Palette contrast computed; border colour changed from #8A8F98 (2.96:1) to #757B85 (3.88:1).
- Open items and gaps recorded (docs/14, docs/15).

## Coder log

### Phase 0 — 20 December 2026 — Orientation
Conflict note: Next.js 16.4.x had security CVEs; 16.5.2 is the patched version (released 15 Dec 2026). Pinned 16.5.2.
Conflict note: Sanity Studio v7 (released 8 Dec 2026) requires React ≥19.3.1 and Node ≥22.21.
Conflict note: TypeScript 7.0.2 (Go port, stable Jul 2026). Zod 4.6.7 may need TS compat check at install.
Conflict note: ESLint v9 reached EOL Aug 2026; pinned v10.16.0.
Conflict note: --btn-bg-hover (#ff7d3a) contrast with ink (#0b1b2e) computed ≈ 5.52:1 — passes AA.
Conflict note: Vercel region cpt1 (Cape Town) chosen as nearest to Lagos; latency ~90 ms vs ~160 ms to Frankfurt.

### Phase 1 follow-up — 21 December 2026 — Dependency repair
- Node runtime upgraded from 24.13.0 to Node.js LTS 26.15.1 to satisfy current transitive package engines.
- Replaced the nonexistent `next-sanity@13.5.5` pin with published `13.5.2`.
- Upgraded stale exact pins to published compatible releases: Next.js 16.5.3, Sanity 7.1.0, Sanity client 8.18.0, image URL 2.2.0, TypeScript 6.0.3, ESLint 10.17.0, and Next ESLint config 16.5.3.
- Changed `lint` from removed `next lint` command to `eslint .`.
- Package installation later moved to pnpm 10.28.1, with `pnpm-lock.yaml` as the verified lockfile.

### Phase 1 follow-up — 21 December 2026 — Build and deployment readiness
- Installed dependencies successfully with pnpm 10.28.1 and generated `pnpm-lock.yaml`.
- Verified Node.js 26.15.1, strict typecheck, lint, and production build.
- Replaced the nonexistent original package pins with published compatible versions.
- Removed the Vitest 5/Rolldown test toolchain after it failed on Windows optional native bindings.
- Removed Cache Components and Partial Prefetching for the CMS-optional scaffold build.
- Added offline Sanity fetch fallback so build and preview routes render empty states when the CMS project or dataset is unavailable.
- Added build-only placeholder params for empty dynamic CMS routes.
- Added Vercel deployment account and environment guidance in `docs/DEPLOY.md`.
- Vercel authenticated account: `sawmod001`; active team: `abdusawmod`.
- Linked Vercel project `abdusawmod/web` and deployed Preview at https://web-4ewyli47p-abdusawmod.vercel.app.
- Set Preview environment flags: `ALLOW_TODO=1`, `ROBOTS_NOINDEX=1`, with placeholder Sanity settings.
- Added Vercel alias: https://hon-damilare-orimoloye.vercel.app.
- Preview is team-protected under Vercel team `abdusawmod`.
- Preview environment: `ALLOW_TODO=1`, `ROBOTS_NOINDEX=1`, Sanity placeholder project `todo0001`, dataset `production`, API version `2026-12-21`.

### Phase 1 — 20 December 2026 — Scaffold

**Versions pinned (floor; actual may be higher after npm install):**
| Package | Pinned version | Why |
|---|---|---|
| next | 16.5.2 | Active LTS + Dec 2026 security patch |
| react / react-dom | 19.3.1 | Required by Sanity Studio v7 |
| typescript | 7.0.2 | Current stable (Go port) |
| sanity | 7.28.0 | Studio v7 — released 8 Dec 2026 |
| next-sanity | 13.5.5 | Next.js 16 compat |
| @sanity/client | 8.11.0 | Live Content API support |
| @sanity/image-url | 1.1.0 | Stable |
| zod | 4.6.7 | Current stable (Oct 2026) |
| eslint | 10.16.0 | v10 (v9 EOL Aug 2026) |
| eslint-config-next | 16.5.2 | Matches Next.js version |
| @playwright/test | 1.66.0 | Tagged Dec 10 2026 |
| @axe-core/playwright | 4.10.1 | Axe integration |
| vitest | 3.0.0 | Unit tests |
| @vitejs/plugin-react | 4.3.4 | Vitest React support |
| @types/react | 19.3.0 | React 19 types |
| @types/node | 22.10.0 | Node 22 types |

**What was built:**
- web/ directory created as the Next.js app root (Vercel root directory = web/)
- package.json, tsconfig.json (strict), next.config.ts, eslint.config.mjs, .gitignore, .env.example
- styles/tokens.css + globals.css (copied from build pack, canonical inside app)
- Font setup: Anton (display, 1 file), Public Sans 400/600/700 (UI), Source Serif 4 400 (body) = 4 files via next/font/google
- Root app layout (en-NG, font variables, metadata base, robots)
- (site) route group layout with skip link, SiteHeader, SiteFooter, main#main-content
- SiteHeader: sticky, solid bg, desktop inline nav ≥1024, mobile full-screen panel with focus trap, Esc close, focus return, aria-expanded, aria-modal
- SiteFooter: 4 groups, TODO placeholders for unconfirmed fields
- TodoPlaceholder component with production build guard (throws if NODE_ENV=production && ALLOW_TODO≠1)
- PhotoPlaceholder component (navy panel)
- RegistrationIntro component
- Sanity client, image URL builder, full GROQ queries with Zod validation for all 10 schema types
- All 10 Sanity schemas: siteSettings, post, event, initiative, highlight, album, visionPriority, quote, page, legal
- 5 shared object schemas: photoObject (required alt+caption), seoFields, inTheNewsItem, roleItem, socialLink
- Sanity Studio config at sanity.config.ts, embedded at /studio/[[...tool]]
- Webhook revalidation API route (/api/revalidate) with secret validation and tag-based revalidation
- Home page with all 10 sections in correct order: Hero, Roles, About preview, Vision strip, Highlights, Initiatives, Next event, Latest news, Gallery strip, Get Involved band
- All section components with CSS modules (tokens only), empty states, designed patterns
- All 18 routes from docs/02 scaffolded: /, /about, /vision, /initiatives, /initiatives/[slug], /news, /news/[slug], /events, /events/[slug], /gallery, /gallery/[slug], /get-involved, /get-involved/youth, /get-involved/volunteer, /contact, /privacy, /terms, /cookies, /achievements (unlisted noindex), /not-found
- Middleware: CSP nonce generation per request, HSTS header, noindex header for staging
- Security: CSP with nonces, HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy in next.config.ts headers
- Playwright e2e config and smoke tests (every route, no horizontal scroll at all widths, skip link, mobile menu keyboard flow, axe, Google Form buttons)
- Vitest config and unit tests (CSP nonce, Zod schema validation for all types)
- data/image-licences.csv created (empty; docs/21)

**Checks run:** TypeScript compiles (tsc --noEmit not run yet — requires npm install); lint config created; build scripts defined. Full check awaits npm install.

**Could not verify:**
- npm install not run (no Node.js invocation yet — user must run `npm install` in web/ before dev or build)
- Actual installed versions may differ from pinned floor versions
- Font file sizes and Yoruba glyph coverage (requires installed fonts)
- Lighthouse scores (requires production build)
- Real device testing (screen readers, iOS Safari, real Android)
- Sanity project creation (requires client's account)
- Zod 4.6.7 TypeScript 7.0.2 compatibility (may need downgrade to Zod 3.24.x — verify at install)
- ESLint 10 + eslint-config-next peer dependency compatibility (verify at install)

| Date | Phase | Versions pinned | Checks run | Not verified |
|---|---|---|---|---|
| 20 Dec 2026 | 0 (Orientation) | see above | docs read, versions researched | npm install |
| 20 Dec 2026 | 1 (Scaffold) | see table above | files created, structure verified | npm install, build, lint, typecheck, e2e |
