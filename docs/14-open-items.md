# 14 Open items

Purpose: everything still needed from the client (the 18-item list in the client brief plus ours), each with the **working assumption** used in this pack. Replace assumptions as answers arrive. Items with the same tag as in code placeholders.

| # | Item needed | Tag | Working assumption now | Blocks |
|---|---|---|---|---|
| 1 | Confirm identity (APC Lagos Youth Leader + SSA Sports) and preferred spelling/title (Hon.?) | content | As in docs/01 | Everything |
| 2 | Official biography (short ~80 words, long), education, career, achievements | content | Placeholders only | About, Home |
| 3 | Hero photo(s), headshots, event photos with credits/consent | content | Placeholder panel | Hero, Gallery |
| 4 | Logo or wordmark approval; brand colours if any | brand | Text wordmark + palette in docs/05 | Header, theme |
| 5 | Permission for party/State logos or images | brand | None used | Header/footer |
| 6 | Official social accounts (X, Instagram, Facebook, LinkedIn, YouTube) | content | Hidden until given | Footer, schema |
| 7 | Office email, phone, address, press contact | content | Placeholders | Contact |
| 8 | Registration Google Form URL and what it registers for | content | `TODO(content)` link | Get involved |
| 9 | Who may register; under-18 policy | legal | 18+ only | Form copy |
| 10 | Initiatives list with verified descriptions/dates | content | Three candidates in docs/02 | Initiatives |
| 11 | Upcoming events | content | Empty state | Events |
| 12 | First 3-5 news posts | content | Eight sourced press fallbacks from data/sources-addendum.csv (S1, S2, S3, S6, S7, S8, S17, S21) until CMS posts exist | News |
| 13 | Legal pages (privacy, terms, cookies) | legal | Placeholders, counsel to draft | Footer |
| 14 | Domain name and registrar; DNS access | tech | Suggest damilareorimoloye.com (unchecked) | Launch |
| 15 | Hosting/CMS accounts under client's name; admin person | tech | Vercel + Sanity | Phase 4 |
| 16 | Admin users and roles | tech | **Free plan (decided 27 Dec 2026): 2 roles only — Administrator + Viewer.** Client nominates the Administrator (does all editing/publishing); optional free Viewer seats for reviewers. Editor/Contributor need a Growth upgrade ($15/seat) — revisit only if a second publisher is needed | CMS |
| 17 | Launch date and election-period guidance | content | Unknown | Planning |
| 18 | Approved hero line and tagline | content | "Youth leader. Sports advocate. Lagos." (draft) | Hero |
| 19 | Languages beyond English | content | English only | Scope |
| 20 | Missing sections 1-12 of the client brief | content | Not seen | Scope |
| 21 | Analytics choice and consent approach | legal | Cookie-less | Footer |
| 22 | Maintenance and content-update agreement | content | Not defined | Post-launch |
| 23 | **Confirm current titles and dates** (APC Lagos Youth Leader since when; is SSA Sports still current; LSFA board) | content | Show only Youth Leader as verified; others hidden until confirmed | Hero, roles |
| 24 | Education/profession (brief says psychologist, Ph.D. in view: not verifiable online) | content | Not published | About |
| 25 | Keep Fit Lagos: current schedule, next edition, attendance figures, sponsors permission | content | Dates from 2023-2025 sources only | Initiative page |
| 26 | Approval of vision/mission text and values (docs/18) | content | Draft options only | Vision page |
| 27 | Permission to quote him and to link/summarise press articles | legal | Short attributed quotes marked pending | News, Initiatives |
| 28 | Volunteer areas and safeguarding rules | content | Proposed list in docs/19 | Volunteer page |
| 29 | Photo originals and licences (docs/21) | content | Placeholders | Hero, Gallery |
| 30 | Whether to keep party-led activity (youth stakeholder meetings) on the site | legal | Not published | Initiatives |

## Brief-vs-pack differences (brief wins unless client agrees)
- Achievements page: brief asks for it; pack keeps it unlisted until content exists (docs/18).
- Tagline "Leadership. Service. Opportunity. Impact.": brief marks it a proposal; pack does not use it unless approved.
- Menu: brief lists Vision, Youth, Volunteer, Contact as pages; pack groups Youth and Volunteer under Get involved and puts Contact in the footer and header utility link.

## Decisions we made on the client's behalf (reverse if wrong)
Both roles shown but separated; no party/State marks; no donations; no manifesto page; 18+ only; English-only; cookie-less analytics; link (not embed) Google Form; Next.js + Sanity; Vercel.


## Added during Phase 1 build (20 December 2026)

| # | Item | Tag | Blocks |
|---|---|---|---|
| 31 | Verify Zod 4.6.7 compatibility with TypeScript 7.0.2 (Go port) at npm install | tech | Build |
| 32 | Verify ESLint 10.16.0 + eslint-config-next 16.5.2 peer dependency compatibility | tech | Build |
| 33 | Confirm --btn-bg-hover (#ff7d3a) contrast in production (computed ≈ 5.52:1 on ink — passes AA; verify visually on calibrated screen) | brand | QA |
| 34 | Run npm install in web/ and record actual installed versions in CHANGELOG | tech | Dev start |
| 35 | Verify Anton font has sufficient latin-ext coverage for Yoruba test string (docs/04). If not, switch to Archivo Narrow variable and log change. | tech | Fonts |
| 36 | Sanity project ID, dataset, and account setup (client owns the account) | tech | **Start on the Free plan ($0, decided 27 Dec 2026)** — covers all technical needs (see docs/13 roles note). Client signs up at sanity.io, creates a project, supplies Project ID + dataset (`production`) | Phase 4 |
| 37 | Google Form URLs for youth, volunteer, and event RSVP — supply via env vars or CMS siteSettings | content | Get Involved pages |
| 38 | Confirm Next.js 16 Cache Components API is compatible with how next-sanity 13.5.5 uses revalidatePath/revalidateTag | tech | Phase 4 |

## Added during Phase 5 — launch readiness (23 December 2026)

| # | Item | Tag | Working assumption now | Blocks |
|---|---|---|---|---|
| 39 | Open Graph / Twitter card image (approved 1200×630) per page type (docs/09) | brand | Not set — no approved artwork exists; `metadata.openGraph.images` deliberately omitted rather than pointing at the interim portrait | Social share cards at launch |
| 40 | Real news covers so `Article.image` can be emitted (docs/09) | content | Omitted from JSON-LD until the CMS has real covers (item 3/29); placeholder covers would be a misleading structured-data claim | Rich Article results |
| 41 | Run Google Rich Results Test + Schema Markup Validator on the live URLs (HANDOFF Phase 5 "before marking Phase 5 done") | tech | Cannot run pre-launch: both need a public URL. Local substitute in place: `unit/seo.spec.ts` (builders) + `e2e/seo.spec.ts` (payload in served HTML), both green | Launch checklist |
| 42 | ~~Resolve `pnpm audit --prod` findings~~ **RESOLVED 23 Dec 2026**: 10 vulnerabilities (4 high, 6 moderate) - `js-yaml`, `smol-toml`, `minimatch`, all under `sanity > @sanity/cli` (dev/CLI toolchain), none in the served runtime (`next`, `react`, `@sanity/client`, `next-sanity`, `zod`) | tech | Fixed with scoped `pnpm.overrides` in `web/package.json` (`@vercel/frameworks>js-yaml` 3.15.2, `@vercel/frameworks>smol-toml` 1.9.1, `@oclif/core>minimatch` 11.0.10) - user-approved per AGENTS rule 9; scoped selectors so the clean `js-yaml 5.6.1` under `@lhci/cli` is untouched. `pnpm audit --prod` now reports **0 vulnerabilities** | Closed |

## Added during Phase 8 — typography + Lenis (26 December 2026)

| # | Item | Tag | Working assumption now | Blocks |
|---|---|---|---|---|
| 43 | A04 line 18 / docs/04 line 16 require "preload display regular and body regular", but the served HTML contains **0** `<link rel="preload" as="font">` tags | tech | `next/font` has `preload: true` on both families, yet Next 16 (App Router + nonce CSP) emits no font preload links — verified identical on the pre-PR-8 Cormorant preview, so it is pre-existing, not a regression. Fonts load via `@font-face` + `font-display: swap`; Lighthouse LCP 1.0–1.5 s is within the ≤2.5 s target, so nothing is blocked. Fixing it needs build-time hashed font URLs + nonce on the links — revisit only if field data shows font-related LCP/CLS problems | Fonts (low priority) |
