# 09 SEO and structured data

Purpose: metadata, URLs, schema and name consistency. Search-guideline claims here were not re-verified in this pack; check current Google documentation when implementing.

## Basics
- One H1 per page. Unique `<title>` (50-60 chars) and meta description (~150 chars). Canonical URLs. `lang="en-NG"`.
- Clean slugs, lowercase, hyphens. 301s if slugs change.
- `sitemap.xml` and `robots.txt` generated. Block staging from indexing (`noindex` + auth) until launch; confirm production is indexable at launch.
- Open Graph + Twitter card with approved image (1200×630) per page type.
- Server-render all content; no content only available after client JS.
- Internal links with descriptive text. 404 page helpful.

## Target phrases (Assumed; no keyword-volume data was checked)
"Damilare Orimoloye", "Orimoloye Lagos APC youth leader", "Senior Special Assistant to the Governor on Sports Lagos". Use naturally in headings and the first paragraph. No keyword stuffing.

## Name/title consistency
Use one spelling everywhere (website, schema, social bios): **Damilare Orimoloye**. Titles exactly as the client confirms (TODO(content)).

## Schema (JSON-LD, server-rendered)
- `Person`: name, jobTitle (per role), url, image (approved), worksFor / affiliation (labelled), `sameAs` = **only verified official accounts** (TODO(content)). No birthDate, no address.
- `WebSite` (name, url). No sitelinks search box unless real search exists.
- `Article` / `NewsArticle` on posts: headline, datePublished, dateModified, author, image.
- `Event` on events: name, startDate (ISO with +01:00), location, eventStatus, url.
- `BreadcrumbList` on inner pages.
- Validate with Google's Rich Results Test and Schema validator before launch; record result.

## Analytics
Privacy-friendly, cookie-less where possible (e.g. Plausible/Umami/Cloudflare Web Analytics; choice TODO(tech), prices not checked). Track: outbound click to Google Form, RSVP clicks, press-kit downloads. No ad pixels.

## Content hygiene
Every news post gets summary, cover image with alt, and internal link to a related initiative/event. Archive nothing; never delete published URLs without redirect.
