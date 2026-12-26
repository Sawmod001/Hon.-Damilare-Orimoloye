# 13 Tech stack

Purpose: stack, CMS model, forms, hosting, security, phases. **Versions and prices were not verified.** Pin current stable versions at build time and note them in CHANGELOG.md.

> **v2:** the CMS choice is argued in docs/20 (hosted headless recommended; WordPress only if the client insists). Registration pages: docs/19. Add schema types `initiative`, `highlight` (achievement with required `source` and `date`), `visionPriority`, `quote` (with source and approval flag).

## Recommendation (Assumed)
| Layer | Choice | Why / alternative |
|---|---|---|
| Framework | Next.js (App Router) + TypeScript strict | Server rendering, image pipeline, SAWMOD already uses it. Alt: Astro (lighter JS for a mostly-content site; reasonable if the team prefers). |
| CMS | Sanity (hosted, roles, preview) | Alt: Payload (self-hosted, more setup) or WordPress (familiar to client staff, more patching). Choose before coding starts; docs below assume a hosted headless CMS. |
| Forms | Google Forms (external) | Required by client. Linked from /get-involved. Data stays in client's Google account. |
| Hosting | Vercel (client's account) | Alt: Netlify/Cloudflare Pages. Domain DNS under client's registrar. |
| Analytics | Cookie-less analytics (TODO(tech)) | See docs/09. |
| Email | Domain email via client's provider; contact via mailto | No custom mail backend. |
| Testing | Playwright (+axe), Lighthouse CI | |
| Dependencies | Next, React, TypeScript, CMS client SDK, one schema/validation lib if needed, Playwright, ESLint. Nothing else without asking. |

## CMS content model
- `post` (docs/02 News fields), `event`, `album` + `photo`, `initiative`, `page` (About, Get involved, Contact), `siteSettings` (name, roles, social links, contact, default OG image), `legal` (rich text, TODO(legal)).
- Required-field validation: alt text, caption, consent checkbox for photos; summary ≤160 chars; slug unique.
- Roles: **Administrator** (client's nominated person: users, settings, publish), **Editor** (create/edit/publish with approval), **Contributor** (drafts only). Two-factor sign-in required for all.
  - **Plan decision (27 December 2026): start on Sanity's Free plan ($0).** Free includes only **2 roles — Administrator + Viewer** (free view-only seats). Practical workflow on Free: the Administrator does all creating/editing/publishing; anyone who only needs to read/review gets a free Viewer seat. Editor/Contributor roles are Growth-only ($15/seat/month) — upgrade later only if a second person needs to publish without being a full admin, or if scheduled drafts are needed. Free also covers everything the site needs technically: unlimited content types, 2 public datasets, 10k documents, 1M CDN requests/month, 100 GB assets/bandwidth, **2 GROQ webhooks** (1 needed for publish→revalidation), hosted Studio, live preview, visual editing. Not on Free: scheduled drafts, comments/tasks, private datasets, automated backups (weekly export stays manual/scripted).
- Preview of drafts; publish triggers revalidation via webhook.
- Scheduled publishing optional.
- Backups: CMS export weekly (automate or document). Client owns all accounts; SAWMOD holds admin access only by invitation and can be removed.

## Google Forms integration
- Link or embed on `/get-involved` inside a branded page with privacy note. Prefer link (embedding adds third-party weight and cookies); open in new tab.
- Sheet owned by client's Google account, shared on need-to-know, 2-step verification on.
- Form must not ask for sensitive data beyond need (no ID numbers, no precise address).
- Response-count or notifications go to the client's office email.

## Security (minimum)
HTTPS only + HSTS · CSP (no inline scripts without nonces) · X-Content-Type-Options · Referrer-Policy · Permissions-Policy · frame-ancestors none · sanitised rich text · secrets in env vars · `.env.example` only · dependency audit in CI · least-privilege CMS tokens (read-only token for the site) · branch protection · no admin route on the public site (CMS is hosted separately) · rate limit any public endpoint (there should be none) · 2FA on GitHub, host, domain registrar, CMS, Google.

## Environments
`main` → production; PRs → preview deployments (noindex, password-protected); staging uses test CMS dataset.

## Build phases (matches client brief tail, Phases 4-6)
1. Scaffold, tokens, shell. 2. Home. 3. Inner pages. 4. CMS: blog, events, gallery, Google Forms link. 5. SEO + schema. 6. Testing (a11y, performance, cross-browser, mobile devices) and deployment (domain, SSL, redirects, analytics, handover docs + CMS training).
Quality gates after phases 1, 3, 5, 6 (design check, content check, technical check, launch check).

## Handover
README for developers; CMS editor guide (1-2 pages with screenshots); credentials transferred via client's password manager; list of accounts and owners; maintenance plan (monthly dependency updates, monitoring uptime) TODO(content: agreement).
