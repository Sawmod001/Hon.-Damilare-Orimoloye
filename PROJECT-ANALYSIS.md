# Project analysis — Hon. Damilare Orimoloye personal leadership website

25 December 2026 · Repository: `Sawmod001/Hon.-Damilare-Orimoloye` · Branch analysed: `master` @ `e3efe77` · Production: **not deployed** (deliberate launch gate)

---

## 1. Executive summary

A mobile-first, server-rendered personal leadership website for Hon. Damilare Orimoloye (Youth Leader, APC Lagos State; Senior Special Assistant to the Lagos State Governor on Sports — only client-confirmed titles are published). Built as a Next.js App Router application with Sanity as the headless CMS, Google Forms for registration, and Vercel for hosting.

**State of the build:** nine pull requests merged to `master` (Phases 0–8); the full quality gate is green — typecheck 0, lint 0 (3 documented warnings), unit **31/31**, build 0, e2e **204/204** (chromium + 390 px + 360 px projects, axe sweeps on every route), zero console errors in the production build, `pnpm audit --prod` 0 vulnerabilities. A preview deployment is live and team-protected.

**What blocks launch** is not code: client-owned accounts (Sanity project, Vercel production env), real content (biography, hero photo ≥1200 px, form URLs, legal text), domain DNS, and explicit launch approval. Everything client-dependent is tracked as a visible `TODO(content|brand|legal|tech)` placeholder and logged in `docs/14-open-items.md` (43 items; 1 closed).

**Design integrity:** navy/gold palette (A05), exactly two font families (Fraunces 500 + Inter Tight 400/600/700, both SIL OFL 1.1, Yoruba glyph coverage verified by cmap parsing and pixel tests), tokens-only styling, no horizontal scroll at any tested width (360–1920).

---

## 2. Technology stack

### 2.1 Runtime and framework (pinned exact versions, `web/package.json`)

| Layer | Choice | Version | Notes |
|---|---|---|---|
| Framework | Next.js (App Router) | 16.5.3 | Server rendering by default; nonce CSP forces dynamic rendering (see §6) |
| UI runtime | React / React DOM | 19.3.1 | Required by Sanity Studio v7 |
| Language | TypeScript (strict) | 6.0.3 | `tsc --noEmit` = `pnpm run typecheck` |
| Package manager | pnpm | 10.28.1 (`packageManager` field) | `pnpm-lock.yaml` is the verified lockfile |
| Node | engines `24.x` | local 26.15.1 / Vercel 24.x | Version-mismatch warning is known and benign |

### 2.2 CMS (headless Sanity)

| Package | Version | Role |
|---|---|---|
| `sanity` | 7.1.0 | Studio v7, embedded at `/studio/[[...tool]]` |
| `next-sanity` | 13.5.2 | Next.js integration, tag-based revalidation |
| `@sanity/client` | 8.18.0 | Live Content API client |
| `@sanity/image-url` | 2.2.0 | CDN image URL builder |
| `zod` | 4.6.7 | Runtime validation of every GROQ response |

### 2.3 Quality tooling (devDependencies)

| Package | Version | Role |
|---|---|---|
| `@playwright/test` | 1.66.1 | e2e **and** unit suites (one framework only — see §5) |
| `@axe-core/playwright` | 4.14.1 | WCAG 2.1 A/AA axe sweeps on every route |
| `@lhci/cli` | 0.18.0 | Lighthouse CI (`pnpm run lighthouse`) |
| `eslint` + `eslint-config-next` | 10.17.0 + 16.5.3 | `pnpm run lint` = `eslint .` |

### 2.4 Deliberate constraints

- **No animation libraries** — docs/07 motion is CSS-only (`--dur-fast` 150 ms, `--dur-base` 250 ms, `--ease`, opacity/transform only, `prefers-reduced-motion` respected). **Conflict, reported:** the client asked for Lenis smooth scrolling, so `lenis@1.3.32` (exact pin, AGENTS rule 9) is now the one animation library — recorded in CHANGELOG.md and in a comment in `globals.css`; wheel-only (`syncTouch: false`), never started under `prefers-reduced-motion`.
- **No custom backend** beyond the CMS (AGENTS rule 8); registration lives on external Google Forms; no personal data stored server-side.
- **No new dependencies without asking** (AGENTS rule 9). Three `pnpm.overrides` (js-yaml 3.15.2, smol-toml 1.9.1, minimatch 11.0.10) were user-approved to close the audit — scoped so they only touch vulnerable CLI-toolchain copies.
- **Exactly two font families** (unit-tested): Fraunces 500 (display, `font-variant-caps: small-caps` — the face has no `smcp` feature) + Inter Tight 400/600/700 (UI/body), self-hosted via `next/font`, both SIL OFL 1.1. **Inter Tight ships by explicit client override of the A04 <100 KB note**: pair runtime ≈ 182 KB (≈166 KB preloaded, 4 files). The in-budget alternative (Plus Jakarta Sans, pair ≈ 96.6 KB) is documented in `web/src/lib/fonts/index.ts` and can be restored by swapping the `fontUI` call.
- **Plain `<img>`, not `next/image`**: the nonce-only CSP blocks the `style` attribute that `next/image` `fill` mode injects (console error reproduced, then fixed).

### 2.5 Infrastructure

- **Hosting:** Vercel project `abdusawmod/web`, root directory `web/`, region `cpt1` (Cape Town — nearest to Lagos, ~90 ms), production branch `master`, package manager pnpm.
- **Preview:** alias https://hon-damilare-orimoloye.vercel.app → latest deployment `web-7bfn4kqds` (built from `01ecc58`, Fraunces + Inter Tight + Lenis), team-protected, flags `ALLOW_TODO=1`, `ROBOTS_NOINDEX=1` (serves `x-robots-tag: noindex, nofollow`), placeholder Sanity project `todo0001`.
- **Security headers** (verified live): nonce CSP, HSTS `max-age=63072000; includeSubDomains; preload`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, frame denial, Permissions-Policy.
- **Production:** requires a deliberate `vercel --prod` with real environment variables and explicit launch approval (docs/DEPLOY.md). Never run without both.

---

## 3. Sanity CMS deep-dive

### 3.1 Content model — 10 schema types + 5 shared objects

Defined in `web/src/content-model/`, validated by Zod in `web/src/lib/sanity/queries.ts` (424 lines, 16 exported query functions):

| Schema | Purpose | Key validation |
|---|---|---|
| `siteSettings` | Name, roles, social links, contact, default OG image, **hero swap fields** | Single-document |
| `post` | News article | Summary ≤160 chars, unique slug, SEO fields |
| `event` | Events with dates | ISO dates; cancelled events excluded from sitemap |
| `initiative` | Programme pages | Fallback cards exist for the four sourced initiatives |
| `highlight` | Achievement | **`source` and `date` required by schema** — encodes AGENTS rule 12 at the data layer |
| `album` + `photoObject` | Gallery | `photoObject` requires alt text + caption + consent checkbox |
| `visionPriority` | Vision page items | Ordered list |
| `quote` | Attributed quotes | Source + approval flag required |
| `page` | Static pages (About, Get involved, Contact) | Rich text |
| `legal` | Privacy/terms/cookies | Rich text, `TODO(legal)` until client counsel drafts |

Shared objects: `photoObject`, `seoFields`, `inTheNewsItem`, `roleItem`, `socialLink`.

### 3.2 Data flow

```
Sanity (hosted) ──GROQ──▶ queries.ts ──Zod──▶ typed props ──▶ server components
      ▲                                        │
      │ webhook                               ├──▶ fallbacks (static sourced cards)
/api/revalidate (secret) ◀── publish ─────────┤
      └── tag-based revalidation              └──▶ empty states (CMS unavailable)
```

- Every query is GROQ with an explicit projection and a Zod schema; a malformed or missing field degrades to a designed empty state rather than a crash.
- `_updatedAt` is projected on posts so `dateModified` in JSON-LD is truthful, never invented.

### 3.3 Resilience (the circuit breaker)

The preview/placeholder environment exposed a real performance bug: probing the nonexistent Sanity project `todo0001` cost **~1,051 ms per request**, on every request. Fix in `queries.ts`: after a failure, probes are skipped for **5 minutes**; a later successful probe resets the breaker (so a CMS created without a redeploy is picked up). Effect: warm TTFB 450 ms → 270 ms; Lighthouse TTFB 37–48 ms on 3 of 4 routes. Failure logging was also reduced to one short line per process.

### 3.4 Editorial workflow and roles (docs/13)

- **Administrator** (client's nominated person): users, settings, publish. **Viewer** (free view-only seat): read/review only. **Plan decision (27 Dec 2026): start on Sanity's Free plan ($0)** — Free has only these 2 roles, so the Administrator does all creating/editing/publishing; **Editor** (publish with approval) and **Contributor** (drafts only) are Growth-only ($15/seat) and deferred until a second publisher is needed. Two-factor sign-in for all.
- Draft preview; publish triggers the revalidation webhook (`/api/revalidate`, secret-validated, tag-based).
- Client owns all accounts; SAWMOD holds admin access only by invitation and can be removed. Weekly CMS export (backup) to be automated or documented.
- Studio is embedded in the app at `/studio` but excluded from robots and the sitemap; there is no admin route on the public site (AGENTS rule 10).

### 3.5 The hero image one-step swap (A26 gate)

The bundled interim portrait (`pic-2-studio.jpg`, 447 px) renders behind a visible **INTERIM** flag. `siteSettings.heroImage` + `heroImageStatus: "final"` is the single-field swap path for the client's ≥1200 px original. `scripts/hero-image-check.mjs` is wired into `pnpm run build`: warns below 2000 px, **fails below 1200 px** unless `ALLOW_TODO=1` (verified both ways). Production builds without the flag cannot ship an upscaled hero.

### 3.6 What is not yet real

- Sanity project is the placeholder `todo0001` — no live content; designed empty states everywhere (docs/14 items 36, 15).
- News fallback (8 sourced static posts) **merged to master** (PR #9 → `3ed1079`) so `/news` and the home news section are not empty before the client publishes.
- **Resolved (27 Dec 2026): approval roles do not block launch** — the site starts on the Sanity **Free plan**, whose 2-role model (Administrator + Viewer) covers the workflow (§3.4); Editor/Contributor are a paid Growth upgrade, deferred.

---

## 4. Content and compliance workflow

The site's credibility rules are enforced by **tests, not just prose** (`web/unit/guardrails.spec.ts`):

| Rule | Enforcement |
|---|---|
| Never invent facts/quotes/stats/contacts | Visible `TODO(...)` placeholders only; `content.spec.ts` asserts fallback copy matches `data/sources-addendum.csv` ids + URLs |
| Claims need source + date; no "delivered/commissioned" for plans | Banned-word scan in `content.spec.ts` |
| No election/campaign wording (docs/12) | Banned-word scan (vote/ballot/election/campaign) |
| No web photos; only logged images | Every served image must appear in `data/image-licences*.csv`; `lagos-story-congratulation-graphic.jpg` and `hero-pic.jpg` are asserted never referenced |
| Tokens only — no hard-coded colours/sizes | Guardrail scans for hard-coded colour outside `styles/tokens.css` |
| No `100vw` / `overflow-x:hidden` on html/body | Guardrail scan |
| Exactly two font families | Guardrail scan |
| JSON-LD truthfulness | `unit/seo.spec.ts`: "Senior Special Assistant" must never leak; `sameAs: []`; no birthDate/address/contact |

**Source register:** `data/sources.csv` + `data/sources-addendum.csv` (URL, date, confidence). Copy comes from `docs/A24-content-bible.md`; Nigerian English with British spelling; Yoruba characters (ẹ ọ ṣ) must render — verified by `scripts/cmap-check.mjs` (parses woff2 `cmap` tables) and `scripts/glyph-coverage.mjs` (pixel comparison in Chrome).

**Conflict handling:** if two files conflict, client brief > docs/14 decisions > docs > DESIGN.md; conflicts are *reported*, never silently resolved (three were reported in Phase 3 alone — see §6).

---

## 5. Development and verification workflow

### 5.1 Phase ladder (all merged)

| PR | Phase | Branch | Merged |
|---|---|---|---|
| #1 | Scaffold (Phase 1) | `phase-1` lineage | 23 Dec 2026 |
| #2 | Design v3 — navy/gold + typography | `phase-2-design-v3` | 23 Dec 2026 |
| #3 | Content (A24) + hero (A25/A26) | `phase-3-content-hero` | 23 Dec 2026 |
| #4 | Hardening — unit tests, axe, Lighthouse | `phase-4-hardening` | 23 Dec 2026 |
| #5 | Launch readiness — SEO, JSON-LD, robots/sitemap | `phase-5-launch` | 23 Dec 2026 |
| #6 | (Phase 5 tail) | — | 23 Dec 2026 |
| #7 | Mobile polish — menu fix, overflow fix, motion | `feat/mobile-polish` | **25 Dec 2026** (`119d2da`) |

Each phase stops for review and reports *changed / commands run + results / widths tested / what could not be verified*.

### 5.2 Commands (every phase, all green at master `e3efe77`)

```
pnpm run typecheck   # tsc --noEmit → 0
pnpm run lint        # eslint . → 0 errors (3 documented no-img-element warnings)
pnpm run test        # Playwright unit suite → 30/30 (pure Node: no browser, no server)
pnpm run build       # hero-image-check.mjs gate + next build → 0
pnpm run e2e         # Playwright: 204/204 across chromium, mobile-390, mobile-360
```

- **Why Playwright for units too:** docs/13 lists Playwright as the test runner, so the unit suite reuses it rather than adding a second framework (rule 9). The Vitest 5/Rolldown toolchain was removed after it failed on Windows optional native bindings.
- **e2e scope:** every route (18 + 404) for no-horizontal-scroll at all widths, axe (wcag21a/21aa, critical+serious), zero console errors, JSON-LD parsed from served HTML on 15 routes, six security headers, skip link, mobile-menu keyboard flow (open → Esc → focus return), Google Form buttons.
- **Widths tested:** 360, 390, 768, 1024, 1280, 1366×768, 1440, 1920.
- **Audit scripts** (`web/scripts/`): `mobile-audit.mjs` (14 routes: overflow + menu interaction at 390), `reveal-check.mjs` (scroll-through reveal verification, 11/11 sections), `hero-shots.mjs` (8-width hero gate), `design-v3-check.mjs`, `glyph-coverage.mjs`, `hydration-check.mjs`, plus font/CSS probes.
- **Lighthouse** (`lighthouserc.json`): Accessibility **1.00**, SEO **1.00**, Best Practices **1.00** asserted as errors; Performance 0.69–0.75 asserted as *warn* with the documented reason (§6.7) rather than hidden.

### 5.3 Pull-request mechanics (lessons recorded in CHANGELOG)

- Deleting a base branch **closes** (does not retarget) downstream PRs — PR #2 was auto-closed this way and reopened. Retarget to `master` *before* merging stacked PRs.
- `git diff master…phase-5-tip` was empty at merge, so every check applies to `master` exactly.
- Commit style: imperative, one concern per commit.

### 5.4 Environment quirks the team works around

- PowerShell corrupts UTF-8, backticks and complex `--jq` — file content goes through the editor tools, GitHub API payloads through JSON files + `gh api --input`.
- Background shells are killed by environment restarts; the reliable e2e pattern is one combined background shell (start server → wait for port → run tests → clean up).
- Playwright's CDN is unreachable in this environment → `channel: "chrome"` pinned; e2e wipes `test-results/` (regenerate screenshots after).
- Port 3000 is contended; kill port holders before e2e.

---

## 6. Issue and fix history (from CHANGELOG)

Chronological, with root causes — this is the institutional memory of the build.

### 6.1 Phase 0 — version conflicts (20 Dec)
Next.js 16.4.x had security CVEs → pinned **16.5.2** (patched 15 Dec; later 16.5.3). Sanity Studio v7 requires React ≥19.3.1 and Node ≥22.21 → React 19.3.1. ESLint v9 reached EOL Aug 2026 → v10. Vercel region `cpt1` chosen over Frankfurt (~90 ms vs ~160 ms to Lagos). Border colour #8A8F98 (2.96:1) raised to #757B85 (3.88:1) for contrast.

### 6.2 Phase 1 — nonexistent pins and toolchain breakage (20–21 Dec)
- `next-sanity@13.5.5` did not exist → replaced with published 13.5.2; similar stale-floor pins upgraded to published releases (Next 16.5.3, Sanity 7.1.0, client 8.18.0, TS 6.0.3, ESLint 10.17.0).
- `next lint` was removed in Next 16 → `lint` script now `eslint .`.
- Vitest 5/Rolldown failed on Windows optional native bindings → removed; unit testing moved to Playwright (§5.2).
- Cache Components / Partial Prefetching removed for the CMS-optional scaffold.
- Moved to pnpm 10.28.1 with a committed lockfile.
- Offline Sanity fetch fallback + build-only placeholder params added so an empty CMS still builds and renders designed empty states.

### 6.3 Phase 1b — CSP nonce broke hydration in production (22 Dec)
**The worst bug of the build.** `src/middleware.ts` did not publish the CSP on *request* headers, so Next never stamped the per-request nonce onto inline scripts — production hydration was silently blocked. Fix: migrate `src/middleware.ts` → `src/proxy.ts` (Next 16 deprecation) and set the CSP on request headers; root layout opts into dynamic rendering with `connection()`. Follow-ups: two `style-src` console errors from `PhotoPlaceholder` inline `style="aspect-ratio"` (replaced with CSS classes), wordmark accessible name, opaque `.todo` chip (6.57:1), favicon placeholder, log-spam reduction. e2e went **58 failed / 20 passed → 78/78**.

### 6.4 Phase 2 — the Yoruba glyph failure (22 Dec)
**Playfair Display SC lacks Ṣ/ṣ (U+1E62/U+1E63)** even though Google's unicode-range claims coverage — the browser silently fell back to Georgia per glyph, which A04 forbids. Found by parsing built woff2 `cmap` tables (`cmap-check.mjs`) and pixel comparison (`glyph-coverage.mjs`). All A04 candidates were tested programmatically (coverage union + GSUB `smcp` scan): **Cormorant SC** chosen at the time (PASS Yoruba, true small caps, SIL OFL 1.1) — replaced on 26 Dec by Fraunces + Plus Jakarta Sans at the client's request, then by Fraunces + Inter Tight on a client budget override (§6.10). Also: display headings dropped `text-transform: uppercase` (17 rules) so lowercase renders as true small caps; display weight set to 500 explicitly (no faux bold). Budget recorded honestly: 11 subset woff2 = 145.0 KB on disk vs the ≤100 KB note, but only ~63.9 KB preloaded/fetched by browsers at first paint.

### 6.5 Phase 3 — hero, `next/image`, and reported conflicts (22 Dec)
- `next/image` `fill` mode injects a `style` attribute blocked by the nonce-only `style-src` (error reproduced, then fixed) → plain `<img>` for the 17 KB hero; the optimizer is unnecessary.
- A26 build gate added (`hero-image-check.mjs` inside `pnpm run build`): warn <2000 px, fail <1200 px without `ALLOW_TODO=1`.
- Two `.jfif` files dropped at the repo root (23 Dec) were deleted after SHA-256 proved them duplicates of `hero-pic.jpg` and `pic-2-studio.jpg` — the genuine ≥1200 px hero original remains outstanding.
- **Conflicts reported, not resolved silently:** (1) A25's "3–4 lines at 1280" is arithmetically impossible with `--fs-5` + the 55/45 grid — kept the grid and font size, capped the gate at 5 lines with reasoning in-line; (2) A24 §2 omits Initiatives/Next event that docs/02 requires — kept and flagged; (3) news filters need CMS posts to be meaningful — not built.

### 6.6 Phase 4 — audit found by our own new tests (22 Dec)
- The new colour guardrail immediately caught hard-coded `rgb()` in 8 files → four new tokens (`--bg-inverse-tint`, `--bg-inverse-hover`, `--border-inverse`, `--shadow-2`) in **both** token files.
- Axe sweep widened from home-only to **every route** (18 + 404): e2e 78 → 144.
- Sanity probe circuit breaker (§3.3): TTFB 450 → 270 ms warm.
- Lighthouse Performance 0.69–0.75 documented as `warn` with three ranked causes (§6.7), never hidden.

### 6.7 Why Performance < 90 is a documented warn (not a failure)
1. **Nonce CSP forces dynamic rendering** (`await connection()` in `layout.tsx`) — static prerendering is impossible without dropping the nonce; `Cache-Control: no-store` kills back/forward cache (Lighthouse marks that "Not actionable").
2. **The lab machine** is an Intel Celeron N4100 @1.1 GHz with 4 GB RAM. The *same build unthrottled* scores **0.83–0.91** (TBT 137–232 ms) — the 4× simulated CPU slowdown is what fails the assertion, not the page.
3. TBT is the score driver; only two client components exist, unused JS is 51 KiB (React runtime), fonts self-hosted, ~8 KB render-blocking CSS.

Accessibility/SEO/Best-Practices are all 1.00; LCP ≤2.5 s met (0.99–1.72 s); CLS ≤0.1 met (0.000).

### 6.8 Phase 5 — structured data and header gaps (23 Dec)
- JSON-LD: a top-level array is valid JSON-LD but not addressable by `@type` — the e2e caught it on `/` → one entity per block; every `<` written as `\u003c` so CMS strings can never close the script tag; `Article` chosen over `NewsArticle` (publisher/logo requirements unmeetable without inventing assets); a unit test asserts the unconfirmed "Senior Special Assistant" title never leaks.
- **HSTS gap:** `/robots.txt` and `/sitemap.xml` bypassed the proxy matcher and `next.config.ts` never set HSTS despite docs claiming "every response" → HSTS added to the `/(.*)` header block; verified exactly one HSTS line on all four probe routes.
- `sitemap.ts` made `force-dynamic` (a static sitemap would freeze the empty CMS state forever).
- **Audit:** `pnpm audit --prod` reported 10 vulns (4 high, 6 moderate) — all `js-yaml`/`smol-toml`/`minimatch` under `sanity > @sanity/cli`, none in the served runtime. User-approved scoped `pnpm.overrides` (AGENTS rule 9) → **0 vulnerabilities**, with the clean `js-yaml 5.6.1` under `@lhci/cli` left untouched.

### 6.9 Phase 7 — the reported mobile menu failure (25 Dec)
**Reported:** "The menu bar at the top is not working" + general mobile misalignment.
**Root cause:** the mobile panel used `position: fixed; inset: 0; z-index: 99` *inside* the sticky header (`z-index: 100`) — the opaque header covered the panel's own close button and taps near the top hit the header, so the hamburger never appeared to change state. The bug did **not** reproduce in Chrome emulation at 390×844 (the emulated flow passed even pre-fix), so the reporter's device/browser is still unknown and worth identifying.
**Fixes:** panel now sits below the header (`top: var(--header-h)`); hamburger morphs to ✕ (single close control); header turns ink while open; 40 ms `nth-child` stagger (inline `style` is blocked by the nonce CSP); CTA pinned bottom; `overscroll-behavior: contain`; closes on link tap, Esc, wordmark tap, `popstate`.
**Also fixed:** horizontal overflow 1037 px → 0 on all 14 routes at 390 px (long TODO chip inside a `white-space: nowrap` disabled button — chip moved below the button); INTERIM flag stopped at ~599 px (global `p { max-width: var(--measure) }` capped it → `max-width: none`, verified 1440/1440); footer links → ≥44 px rows.
**Motion added (docs/07-compliant):** hero entrance (delays ≤180 ms), one-shot home section reveal (`ScrollReveal`, IntersectionObserver, offscreen-only hiding, visible without JS, reduced-motion skip, print guard), card hover lift under `@media (hover: hover)`.

### 6.10 Typography refresh + Lenis smooth scroll (26 Dec)
**Client request:** replace the fonts with the look of ayoolawande.com (Playfair Display SC small caps + Satoshi), Yoruba-safe; and add Lenis smooth scrolling.
- **Faces shipped: Fraunces 500 (display) + Inter Tight 400/600/700 (body/UI)**, both SIL OFL 1.1 (verified from google/fonts `OFL.txt`). The reference's own faces cannot ship: Playfair Display SC fails the Yoruba string (no Ṣ/ṣ, §6.4) and Satoshi is not on Google Fonts. Of the Yoruba-PASSING candidates, Fraunces is the closest high-contrast serif to Playfair Display SC. The body pick went through two steps: the byte budget first selected **Plus Jakarta Sans (56.1 KB, pair ≈ 96.6 KB)**, then the client overrode the budget for **Inter Tight (141.8 KB, pair ≈ 182 KB)** as the closest match to the reference's Satoshi — the A04 <100 KB note is knowingly exceeded, recorded in CHANGELOG, with Plus Jakarta Sans kept as the documented in-budget fallback.
- Fraunces has no `smcp` feature → `font-variant-caps: small-caps` added to every display rule (24 insertions across 22 CSS modules + globals + root addendum) — browser-synthesised caps match the reference look; A04 sanctions `font-variant-caps`.
- **Yoruba proof strengthened:** 21/21 A04 codepoints present in the *shipped* woff2 family cmaps (union across subsets, parsed from disk) — including the lone combining grave U+0300, which lives in the same vietnamese-subset file as ọ/ẹ (`U+1EA0–1EF9`), a file every Yoruba page loads, so system-font mixing is impossible. `glyph-coverage.mjs` now excludes the inkless lone mark and exits non-zero on FAIL.
- **Lenis 1.3.32** (exact pin): `SmoothScroll.tsx` + a small registry (`lib/smooth-scroll.ts`); `smoothWheel` only (`syncTouch: false` — touch stays native), `anchors: false` (skip link keeps native focus), never started under `prefers-reduced-motion`, destroyed on unmount; SiteHeader stops/starts it around the mobile-menu body lock. **docs/07 says "no animation libraries" — reported conflict, resolved in the client's favour and recorded here + in `globals.css`.**

---

## 7. Next-steps checklist

### 7.1 Blocked on the client (docs/14 — nothing code can do)

- [ ] **1 / 23** Confirm identity, titles and dates (only "Youth Leader, APC Lagos State" is published now)
- [ ] **2 / 24** Official biography, education, profession (the "psychologist, Ph.D. in view" claim is unverifiable — not published)
- [ ] **3 / 29** Hero photo original **≥1200 px** (A26 production gate) + gallery photos with credits/consent
- [ ] **4 / 5** Logo/wordmark approval; permission for party/State emblems (none used until then)
- [ ] **6 / 7** Official social accounts; office email, phone, address, press contact
- [ ] **8 / 37** Google Form URLs (youth, volunteer, event RSVP) via env vars or CMS
- [ ] **13** Legal pages (privacy, terms, cookies) drafted by Nigerian counsel — `TODO(legal)`
- [ ] **14** Domain name + registrar + DNS access (suggested `damilareorimoloye.com`, unchecked)
- [ ] **15 / 16 / 36** Client-owned Sanity project (**Free plan decided 27 Dec** — sign up, create project, supply Project ID + `production` dataset) + Vercel production env; nominate the Administrator (Free plan: Administrator + free Viewer seats only)
- [ ] **17 / 18** Launch date + election-period guidance; approved tagline
- [ ] **20** Missing client-brief sections 8–12
- [ ] **25 / 26 / 27 / 28 / 30** Keep Fit Lagos schedule; vision text approval; quote permission; volunteer safeguarding; party-activity decision
- [ ] **39 / 40** Approved 1200×630 OG image; real news covers (JSON-LD `Article.image` deliberately omitted until then)

### 7.2 In our control (immediate)

- [x] PR #7 mobile polish merged; CHANGELOG recorded; preview redeployed from `e3efe77` (`web-76dlte7v8`, alias updated, headers verified)
- [x] PR #8 typography + Lenis merged (26 Dec, `ea90054`); CHANGELOG Phase 8 recorded; preview redeployed manually (`vercel` — no auto-deploy from master) and the alias `hon-damilare-orimoloye.vercel.app` reassigned to `web-dkv495vwc` — verified serving Fraunces + Plus Jakarta Sans + Lenis CSS, `noindex` intact
- [x] **News fallback merged** (26 Dec, PR #9 → `3ed1079`): 8 sourced posts from `data/sources-addendum.csv` (S1, S2, S3, S6, S7, S8, S17, S21) mirroring `FALLBACK_INITIATIVES`; links out to sources, never copies article text; gates green in the branch worktree (typecheck, lint, unit 31/31, build, e2e 204/204)
- [x] Original menu-failure device question — **closed 26 Dec: the reporter confirms the menu works on mobile**; no device re-test needed
- [x] Lighthouse re-run done (26 Dec, §6.10): A11y/SEO/BP 1.00, LCP/CLS met, perf warn unchanged (0.71–0.74) — Phase 4 causes still apply (§6.7)
- [x] Client decision (26 Dec): **override to Inter Tight accepted** — A04's <100 KB note knowingly exceeded (pair runtime ≈ 182 KB vs 96.6 KB for the in-budget Plus Jakarta Sans); PJS kept as the documented fallback in `web/src/lib/fonts/index.ts`

### 7.3 Launch gates (all required, in order)

1. Client supplies real content and approves A24 copy (all `TODO(content)` resolved)
2. Real Sanity project created under the client account; prod env vars set (`NEXT_PUBLIC_SANITY_*`, form URLs, `NEXT_PUBLIC_SITE_URL`); **`ALLOW_TODO` left unset in production**
3. Hero original ≥1200 px in place; INTERIM flag removed via `heroImageStatus: "final"`
4. Domain added under Vercel Domains; DNS, `NEXT_PUBLIC_SITE_URL` and canonical metadata updated together
5. Google Rich Results Test + Schema Markup Validator on live URLs (docs/14 item 41 — needs public URL)
6. Legal text approved; OG/Twitter card image approved
7. **Explicit launch approval → deliberate `vercel --prod`** (docs/DEPLOY.md); never before
8. Post-launch: make-preview-public decision, monitoring, monthly dependency updates, CMS editor handover (2-page guide + 20-minute call; acceptance test = non-technical admin publishes unaided)

### 7.4 Known not-verified (honest list)

- The reporter's original device/browser for the menu bug; real-device rendering (iOS Safari, Android, screen readers)
- Lighthouse Performance ≥90 in this lab (documented warn, §6.7); INP (field-only metric, no field data)
- 1366×768 exact height; client design approval of the navy/gold direction (still *Assumed*)
- ~~Sanity free-tier limits and whether approval roles are paid features~~ — **resolved 27 Dec 2026: Free plan chosen**; its limits verified against the site's needs (docs/13 roles note), Editor/Contributor deferred to Growth
- Benchmark teardown incomplete (fewer sites opened than the Master Brief's 8–10 — docs/15)

---

*Generated 25 December 2026 from `master` @ `e3efe77`. Sources: `CHANGELOG.md`, `docs/01–22`, `docs/DEPLOY.md`, `data/sources*.csv`, `web/package.json`, git history. Not legal advice (docs/12).*
