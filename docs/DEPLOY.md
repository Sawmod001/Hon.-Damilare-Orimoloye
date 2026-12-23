# Vercel Deployment Guide

## Successful preview deployment

- Vercel project: `abdusawmod/web`
- Preview URL: https://hon-damilare-orimoloye.vercel.app
- Alias source: https://web-4ewyli47p-abdusawmod.vercel.app
- Project dashboard: https://vercel.com/abdusawmod/web
- Latest generated Preview: https://web-4ewyli47p-abdusawmod.vercel.app
- Status: Ready
- Environment: Preview-only
- Access: Team-protected because Vercel Preview Deployment Protection is enabled for the project.
- Current CMS: placeholder project `todo0001`; no live Sanity data
- Preview flags set: `ALLOW_TODO=1`, `ROBOTS_NOINDEX=1`
- Preview Sanity values set: placeholder project `todo0001`, dataset `production`, API version `2026-12-21`
- Account: `sawmod001`
- Team: `abdusawmod`
- Package manager: pnpm 10.28.1
- Node.js: 24.x on Vercel; 26.15.1 verified locally

Production alias: `web-chi-one-18.vercel.app` is mentioned by the CLI but is not yet confirmed as the launch domain and must not receive production content until real environment variables and launch approval exist.

## Make the preview public

1. Open https://vercel.com/abdusawmod/web/settings/deployment-protection.
2. Sign in to the `abdusawmod` team.
3. Set **Vercel Authentication / Standard Protection** to **Off** for Preview deployments.
4. If team-level SSO protection remains, disable that team protection for Preview deployments or create a public Production deployment.
5. Redeploy or wait for the existing alias to refresh, then open https://hon-damilare-orimoloye.vercel.app.

This is a Vercel platform setting. It is not a Next.js, DNS, or application-route issue, and `npx vercel --public` is not a supported option in the installed CLI.

## Project configuration

- Repository root: repository folder
- Vercel Root Directory: `web`
- Framework preset: Next.js
- Node.js runtime: 24.x (Vercel-supported; local Node 26 remains fine for development)
- Package manager: pnpm
- Region: `cpt1` (Cape Town)
- Production branch: `master`

Vercel may detect pnpm through `pnpm-lock.yaml`. Use `pnpm run build` as the build command and `pnpm run start` if a custom start command is required.

## Required preview variables

Set these in Vercel Preview and Development environments:

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Client-owned Sanity project ID, or a temporary preview value until CMS setup is complete |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` or `preview` |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Use `2026-12-21` initially |
| `ALLOW_TODO` | `1` |
| `ROBOTS_NOINDEX` | `1` |
| `NEXT_PUBLIC_SITE_URL` | The assigned Vercel preview URL initially |

Do not set real secrets in preview variables unless the project access is restricted.

## Required production variables

Set these only after the client supplies real values:

- `NEXT_PUBLIC_SANITY_PROJECT_ID`
- `NEXT_PUBLIC_SANITY_DATASET`
- `NEXT_PUBLIC_SANITY_API_VERSION`
- `SANITY_API_READ_TOKEN` for private read access, if needed
- `SANITY_API_PREVIEW_TOKEN`
- `SANITY_WEBHOOK_SECRET`
- `NEXT_PUBLIC_FORM_YOUTH_URL`
- `NEXT_PUBLIC_FORM_VOLUNTEER_URL`
- `NEXT_PUBLIC_FORM_EVENT_URL`
- `NEXT_PUBLIC_SITE_URL`

Leave `ALLOW_TODO` unset in production. Leave `ROBOTS_NOINDEX` unset in production unless the domain is not ready for indexing.

## Connect GitHub

1. Open Vercel and create or link the `Sawmod001/Hon.-Damilare-Orimoloye` repository.
2. Set Root Directory to `web`.
3. Add Preview environment variables.
4. Deploy the `master` branch.
5. Open the preview deployment and verify `/`, `/about`, `/vision`, `/initiatives`, `/news`, `/events`, `/gallery`, `/get-involved`, and `/not-found`.

## Current preview limitation

The local and initial preview build may use `TODO0001` and return Sanity dataset-not-found responses. The app is designed to catch CMS fetch failures and render empty states. Before launch:

- Create the Sanity project under the client account.
- Replace placeholder environment values.
- Publish at least one visible CMS record for a smoke test.
- Configure the Sanity revalidation webhook.

## Security headers

`next.config.ts` and `src/middleware.ts` provide CSP, HSTS, nosniff, frame denial, referrer, permissions, and preview noindex headers. Verify response headers after deployment.

## Domain setup

The client must supply the registrar and domain. Until then:

- Do not invent or permanently publish a domain.
- Use the Vercel preview URL.
- Add the approved domain under Vercel Domains.
- Update `NEXT_PUBLIC_SITE_URL`, DNS records, and canonical metadata together.
