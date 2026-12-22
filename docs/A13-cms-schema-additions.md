# A13 CMS schema additions

Purpose: extra content types and rules to ADD to the existing CMS model in docs/13-tech-stack.md. Do not remove existing types.

- `initiative`: title, slug, category, summary, body, period, location, outcomes (each with `source` and `date`), gallery, related posts, status.
- `highlight` (achievement): text, month, year, `source` URL (required), `date` (required), status. Powers Home highlights and the unlisted /achievements page.
- `visionPriority`: title, one-line text, linked initiative, order, `approvedByClient` boolean (default false; hidden on production until true).
- `quote`: text, speaker, outlet, date, URL, `permissionConfirmed` boolean (hidden until true).
- `pressLink`: outlet, headline (as published), date, URL, order. No excerpts.
- `siteSettings.heroImage` + `heroImageStatus` (interim | final). Production build warns if the hero image is under 2000 px wide and fails under 1200 px.
- `draftCopy` flag on any document: shows a DRAFT banner in preview and is blocked from production while true.
- Registration URLs (youth, volunteer, event) live in `siteSettings`, empty by default (button disabled with a TODO marker).
