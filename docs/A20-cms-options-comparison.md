# A20 CMS options comparison and recommendation

Purpose: answers brief section 7 (compare headless CMS, lightweight WordPress, custom admin on cost, free tier, ease, security, hosting, image storage, SEO, developer experience, maintenance). **Prices and free-tier limits were NOT verified** (the vendors' pricing pages could not be opened in this session). Check current plans before committing. Ratings below are our judgement, not measured.

| Criterion | 1. Headless hosted CMS (Sanity) | 2. WordPress + custom frontend | 3. Custom admin (own DB + storage) |
|---|---|---|---|
| Cost | Free tier exists (limits unverified); paid grows with users/usage | Hosting needed (shared or managed); plugins may cost | DB + storage + hosting; highest build cost |
| Ease for 1-2 admins | Good once schema is tailored; Studio is clean | Very familiar to many editors | Only as good as we build it |
| Security | Vendor handles auth, patching, backups; smallest attack surface on our side | Largest target: plugins, themes, logins need constant patching | We own all auth, upload, XSS risks |
| Hosting | Studio hosted by vendor; site on Vercel | Separate PHP host for CMS plus frontend host (headless) or one host (classic) | One app host + DB + file storage |
| Image storage | Built-in asset CDN with transforms | Media library on host; needs optimisation plugin/CDN | Must integrate S3/R2 etc. |
| SEO | Full control (fields for title, description, OG); frontend renders | Strong tooling (plugins) if classic; headless needs extra work | Everything custom |
| Developer experience | Typed schema, preview, webhooks; matches Next.js | PHP/React split in headless mode | Most code to write and maintain |
| Long-term maintenance | Low; vendor-run; watch plan limits and pricing | Medium-high: updates, plugin conflicts, backups | High: we are the vendor |
| Lock-in risk | Moderate (content exportable; schema is ours) | Low | None, but all burden is ours |
| Roles/approval workflow | Roles available; approval flows may need paid features (verify) | Mature roles; workflows via plugins | Build ourselves |

## Recommendation
**Option 1 (Sanity or comparable hosted headless CMS) with a Next.js frontend.** Reasons: smallest security surface for a public figure's site (a defaced or hacked political site is a reputational risk), no server to patch, built-in image CDN, simple for 1-2 admins, matches SAWMOD's existing Next.js work. Option 3 is not justified: the brief's own rule is no unnecessary backend.
**Choose WordPress instead only if** the client's team already runs WordPress and insists on it. Then: managed WordPress hosting, auto-updates, few plugins, 2FA, and use it as the API for the same Next.js frontend or as a classic theme.
**Decision gates:** (1) verify free-tier limits and whether draft/approval roles are included; (2) confirm the client owns the CMS and hosting accounts; (3) agree who pays for plan upgrades. Record the outcome in CHANGELOG.

## Admin capabilities required (brief section 7)
Secure login with 2FA · create/edit/delete or archive posts · upload featured images · categories · drafts · publish/unpublish · SEO title and description · manage homepage announcements, featured initiatives, events and gallery · no CRM, no registration management. Map each to a CMS schema type in `docs/13`.

## Editor experience requirement
Deliver a 2-page guide with screenshots and a 20-minute handover call. Acceptance test: a non-technical admin publishes a post with image, category and SEO fields unaided.
