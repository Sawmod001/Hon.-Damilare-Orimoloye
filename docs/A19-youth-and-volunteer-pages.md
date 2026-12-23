# A19 Youth registration and volunteer pages

Purpose: content and build spec for the two registration pages, and the Google Form field design. Follows brief section 6: forms are external (Google Forms); the site stores no submissions. This replaces the single "Get involved" page in docs/02 with a hub plus two child pages.

## Routes
- `/get-involved` hub: explains the two ways to take part, two cards, privacy line.
- `/get-involved/youth` Youth registration.
- `/get-involved/volunteer` Volunteer registration.
- Events use the event's own RSVP link (a third Google Form or the same form with an event field).

## Implementation
Default: a clear button that opens the Google Form in a new tab (`rel="noopener"`, "opens in a new tab" text). Embedding (iframe) is allowed only if the client wants it: set a fixed min-height, `title` attribute, lazy loading, a visible fallback link below it, and note that embedding loads Google content on the page (privacy/performance cost). Placeholder URL until supplied: `NEXT_PUBLIC_FORM_YOUTH_URL`, `NEXT_PUBLIC_FORM_VOLUNTEER_URL`, `NEXT_PUBLIC_FORM_EVENT_URL`; when empty, render the button disabled with a `TODO(content)` marker. URLs live in env or CMS `siteSettings`, never hard-coded.

## Youth registration page: content slots
1. Why register (2-3 sentences) `TODO(content)`: what programmes the list is for. Suggested starting scope based on documented work: Keep Fit Lagos, sport programmes, youth stakeholder events.
2. Who can register: ages 18+ (Assumed, see docs/12 item 6); Lagos residents `TODO(content)`.
3. What happens next: how the office will use the details and how soon they respond `TODO(content)`.
4. Button: "Register on Google Forms".
5. Privacy note (short) linking to Privacy page `TODO(legal)`.
6. FAQ (3-5 items): cost (Keep Fit Lagos is free per sources; confirm for others), data use, how to withdraw, contact.

## Volunteer page: content slots
1. Why volunteer `TODO(content)`.
2. Areas of participation (proposed, client to confirm): event support and crowd welfare · fitness and sports activations · media and photography · community outreach · logistics.
3. Skills welcome (proposal): coordination, first aid, social media, photography, coaching.
4. How it works: sign up, brief, assignment `TODO(content)`.
5. Button to volunteer form; privacy note; safeguarding note for minors `TODO(legal)`.

## Suggested Google Form fields (keep short; collect only what is needed)
Youth: full name · phone/WhatsApp · email (optional) · LGA/area of Lagos · age range (18-24, 25-30, 31-35, 36+) · interests (checkboxes: fitness, football, flag football, basketball, other sport, skills, entrepreneurship, mentorship) · how you heard · consent checkbox (required) with link to privacy notice.
Volunteer: the above plus areas of participation, availability, relevant skills, emergency contact (optional; consider removing).
Do **not** collect: date of birth, home address, national ID/BVN/NIN, party membership, voter card number (political data is sensitive; docs/12).

## Form hygiene for the client (give to his team)
Form and linked Google Sheet owned by an official office account (not a personal one); 2-step verification; restrict Sheet sharing; turn off "collect email" unless needed; set a response-notification email; keep a short retention rule `TODO(legal)`; export and delete old responses periodically.

## Analytics
Count clicks on the register buttons (outbound event, cookie-less analytics). Do not track submissions (the site cannot see them).
