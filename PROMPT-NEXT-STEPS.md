# PROMPT-NEXT-STEPS

Purpose: the prompt to paste into the AI coding tool that is already building the site. Paste everything inside the box.

```
You are continuing a build already in progress: the personal leadership website for Hon. Damilare Orimoloye.
A new folder, _addendum-2026-12-22/, has been added at the repository root. It ADDS to the existing Build Pack.
It does not replace anything. Do not delete, overwrite or revert existing work.

STEP 0: AUDIT (report before changing anything)
1. Read _addendum-2026-12-22/00-READ-FIRST.md and docs/A00-RECONCILIATION.md.
2. Inspect the current repository: which phases from README.md are done, which routes and components exist, which versions are pinned, what tokens and fonts are in use, whether the Vercel preview builds.
3. Reply with: (a) a short status of what exists, (b) a table of every conflict between the current build and the addendum, (c) your plan for the next phases. Then continue without waiting unless a client fact blocks you.

STEP 1: APPLY THE ADDENDUM (additive, on a new branch, one commit per concern)
- Design v3: import styles/addendum-overrides.css after the existing CSS (navy and gold, serif display Playfair Display SC, body Public Sans). Self-host the fonts, subset with latin-ext, and verify this test string renders: Ẹ kú àbọ̀ · Ọmọ Ìbàdàn · Ṣàngó · Ọlá. If a font fails, choose a close alternative and record it in CHANGELOG.md. Follow docs/A00-DESIGN-v3.md, A04, A05. Gold is a button fill and text on dark only, never text on paper.
- Content: replace placeholder text in pages with the wording in docs/A24-content-bible.md (every section, microcopy, SEO titles and descriptions, starter posts). Keep [bracketed] items as visible TODO placeholders; never invent facts.
- Pages and menu per docs/A02-sitemap-changes.md: add Vision, Get involved hub with Youth and Volunteer, In the press (links out, no excerpts), unlisted Achievements (noindex). No Politics page, no campaign or vote language.
- Hero per docs/A25-hero-spec.md and A26: navy textured background, label + large serif H1 left, portrait right bottom-anchored on desktop, portrait first on mobile, never text over the face. Interim image: _addendum-2026-12-22/assets/client-supplied/pic-2-studio.jpg behind a visible INTERIM flag (see reference/hero-preview.html). The client's named hero choice, hero-pic.jpg, is only 200x200 and cannot be the final hero. Make the hero image a single swappable CMS field. Warn at build if the hero is under 2000 px wide and fail the production build under 1200 px. Never upscale or AI-enhance any image. Never publish lagos-story-congratulation-graphic.jpg. The football photo goes only on the flag football page and gallery with a placeholder caption until the client confirms details. Move used images into the app's own public/ assets via the framework image pipeline and log every image in data/image-licences-addendum.csv.
- CMS: add the schema types and rules in docs/A13-cms-schema-additions.md (highlight, visionPriority, quote, pressLink, draftCopy, hero image status, form URLs in siteSettings).
- Append the addendum rows to AGENTS.md, docs/12, docs/13, docs/14, docs/15 as described in A00-RECONCILIATION.md.

STEP 2: CONTINUE THE BUILD
Finish any unfinished phase from README.md (Foundation, Home, Inner pages, CMS, SEO and schema, Hardening). Build the youth and volunteer pages per docs/A19 (external Google Forms only, URLs in env or CMS, disabled button with TODO marker when empty).

STEP 3: TESTING AND VERIFICATION (heavy, required before saying done)
- Run lint, typecheck, unit tests, production build, and Playwright e2e: every route with and without CMS content; mobile menu keyboard flow; skip link; Google Form buttons; 404; no horizontal scroll at 360, 390, 768, 1024, 1280, 1440, 1366x768 and 1920; no console errors.
- Accessibility: axe in e2e plus a manual keyboard pass; WCAG 2.2 AA; check text contrast over the hero with the real image.
- Performance: Lighthouse mobile on a production build; targets LCP 2.5 s, INP 200 ms, CLS 0.1; JS under 150 KB per page; hero image under 200 KB; fonts under 100 KB. Report real numbers and say they are lab data.
- Security: headers (CSP with nonces, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, frame-ancestors none), sanitised rich text, no secrets, dependency audit.
- SEO: JSON-LD (Person, WebSite, Article, Event, BreadcrumbList) without unverified sameAs links; sitemap; robots; previews and staging noindex.
- Do not claim anything passed unless you ran it. Paste a summary of the output.

STEP 4: VERCEL
Keep the project deployable on Vercel (Next.js preset, Node version pinned, env vars documented in .env.example and docs/DEPLOY.md, preview deployments noindex, production indexable only after the client confirms launch). The production build must fail while any TODO placeholder remains unless ALLOW_TODO=1 is set for previews. Update docs/DEPLOY.md with the launch checklist. Do not publish to production or change DNS. Use one branch and one pull request per phase so I get preview URLs.

RULES THAT NEVER CHANGE
Never invent facts, titles, quotes, numbers, contacts, social links, legal text or biography. Show only client-confirmed titles; verified now: Youth Leader, APC Lagos State. Credentials (MBA, PMP, MSc I/O Psychology, MITD) are reported from one graphic and stay placeholders until the client confirms. Tokens only, no 100vw, no overflow-x hidden on html or body. Registration is external Google Forms only. The CMS is for publishing only. Keep party and government roles separate.

At the end of each phase tell me: what changed, what you verified (with results), what you could not verify, the next phase, and what I must get from the client. Begin with STEP 0 now.
```
