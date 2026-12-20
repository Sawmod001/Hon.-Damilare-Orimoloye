# 02 Sitemap and content

Purpose: every page, its sections, content slots, and the working answers to open questions. Copy marked TODO(content) is not to be invented.

> **v2 update:** menu and pages extended to match the client brief section 5. See also docs/17-19 and 22.

## Primary menu (7 items max, one highlighted)
About · Vision & Mission · Initiatives · News · Events · Gallery · **Get involved** (accent button; opens a 2-item submenu or hub: Youth registration, Volunteer). Achievements is NOT in the menu until it has ≥5 verified entries (docs/18).
Footer: Contact and press · Privacy · Terms · Cookies · social links (verified accounts only).
Mobile: logo + menu button; full-screen menu, 44px targets, Get involved pinned at the bottom.

## Pages
| Route | Purpose |
|---|---|
| `/` | Home |
| `/about` | Biography, roles, timeline |
| `/initiatives` | Index of initiatives |
| `/initiatives/[slug]` | One initiative (what, who, when, how to join) |
| `/news` | Posts list (filter: category) |
| `/news/[slug]` | Post |
| `/events` | Upcoming and past |
| `/events/[slug]` | Event with date, place, RSVP link |
| `/gallery` | Albums |
| `/gallery/[slug]` | Album with captions |
| `/vision` | Vision & Mission (docs/18) |
| `/achievements` | Unlisted, noindex until ≥5 verified entries (docs/18) |
| `/get-involved` | Hub for youth and volunteer registration |
| `/get-involved/youth` | Youth registration, button to Google Form (docs/19) |
| `/get-involved/volunteer` | Volunteer registration (docs/19) |
| `/contact` | Office contact, press kit, media enquiries |
| `/privacy` `/terms` `/cookies` | Legal pages: TODO(legal) |
| `/404` | Helpful not-found page with links |

Not at launch: donations, public comments, manifesto/policy page, election countdown, newsletter popup, shop, a Hausa/Yoruba version. Revisit with client.

Home page additions from the brief: "Vision and mission" strip (3 priorities, once approved) and "Highlights" list (docs/18) between About and Initiatives. Hero must NOT use a slogan from the brief as his own: "Leadership. Service. Opportunity. Impact." is a proposal only.

## Home page (order is fixed)
1. **Hero:** photo of him, name, one-line role statement, primary button Get involved, secondary link About.
2. **Current roles** (3 short lines with dates): Youth Leader, APC Lagos State · SSA Sports to the Governor · Board, Lagos State Football Association. Each line: role, body, since TODO(content).
3. **About** (~80 words) + link. TODO(content) client-approved bio.
4. **Three featured initiatives** (cards: image, title, one-line, link). Initial candidates (from verified/reported activity): Youth Stakeholder Engagement; Sports Fiesta; Stadium/Facility Programme (describe only what is sourced).
5. **Next event** with date, place, RSVP button. If none: "No upcoming events. See past events."
6. **Latest news** (3 cards).
7. **Gallery strip** (6 images with captions).
8. **Get involved** band (ink background, accent button, short privacy line).
9. Footer.
No stats strip or testimonials until each number/quote has a source and permission.

## About page
Opening paragraph; roles table (role · institution · period); timeline (only verified entries); "In his words" quote (TODO(content), only if client supplies); downloadable bio and headshots in `/contact`. Education/career: TODO(content).

## Initiatives
Each initiative: title, one-sentence summary, why it matters, what has been done (dated, sourced), how to take part, photos with captions. If no verified detail, mark the page `TODO(content)` and do not publish.

## News (blog)
Fields: title, slug, date, author, category, summary (≤160 chars), cover image + caption + alt, body (rich text), related event/initiative, SEO overrides, status (draft/in review/published). Categories (Assumed): Youth, Sports, Community, Statements, Media.
A "Statements" post requires client sign-off recorded in the CMS.

## Events
Fields: title, slug, start/end (Africa/Lagos), venue, address, summary, body, image, RSVP link (Google Form or external), status. Past events auto-move to "Past". Add to calendar (.ics) link optional.

## Gallery
Albums with title, date, place, cover. Each photo: image, alt text (required), caption `PLACE · EVENT · MONTH YEAR` (required), credit/photographer, consent confirmed checkbox (required for identifiable people, especially minors).

## Get involved
What the registration is for (TODO(content) exact programme), who can register (see Q below), what data is collected, who sees it, how to withdraw, button to external Google Form. Branded intro page, form opens in new tab.

## Contact and press
Office email/phone/address TODO(content); media enquiries email; press kit (short bio, long bio, approved headshots, logo usage) TODO(content); a simple mailto or form link (no custom backend).

## Working answers to the open questions (Assumed, change in docs/14)
| Question | Working answer |
|---|---|
| Which role leads? | Show both, clearly labelled and separate. Youth Leader first for audience fit. |
| Party logos / Lagos State emblem? | None until written permission. TODO(brand). |
| Who may register? | Ages 18+ by default; under-18 NOT accepted until client and counsel decide. |
| Where does form data live? | Client's own Google account (Sheet), restricted access. |
| Tone? | Formal-leaning, warm, specific. |
| Languages? | English at launch. Yoruba names/terms render correctly; full Yoruba version later. |
| Launch date? | TODO(content). Plan assumes ~6-8 weeks from content delivery. |
| Domain? | TODO(tech): client buys under their own registrar account. Suggested: damilareorimoloye.com (availability unchecked). |
