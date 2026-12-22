# A26 Image assets supplied by the client

Purpose: what each supplied image is, what it can be used for, what is wrong with it, and what the coder does with it. Files are in `_addendum-2026-12-22/assets/client-supplied/`. Log: `data/image-licences-addendum.csv`. Rule from A21 still holds: **nothing is taken from the internet.** These four came from the client (SAWMOD) on 21 Dec 2026. Their origin, photographer and permission are **unconfirmed**, so each is "interim" until the team confirms.

| File | Pixels | What it is | Use | Problems |
|---|---|---|---|---|
| `hero-pic.jpg` (client name: HERO_PIC) | 200×200 | Portrait, navy suit, finger raised, plain white background | Client's chosen hero | **Far too small** (hero needs ≥2400 px). At desktop size it is blurry and pixelated. The white background shows as a white box on navy (see `_addendum-2026-12-22/reference/hero-preview.html?img=hero`). A navy suit also blends into a navy hero. Needs the original file and a proper cut-out |
| `pic-2-studio.jpg` (PIC_2) | 447×447 | Studio portrait, white shirt, maroon tie, dark moody lighting | Best natural fit for the navy hero: its dark grey-blue background blends into the page with a CSS mask (see `_addendum-2026-12-22/reference/hero-preview.html`) | Small (447 px). Very smooth, dramatic rendering: **we cannot tell if it is a real photo or AI-made or heavily edited**. Client said no AI-looking images, so ask the team for the original camera file and photographer |
| `sport-pic-flag-football.jpg` (SPORT_PIC) | 646×473 | Real event photo on a pitch at a flag football event; the man in the middle holds a ball; a woman and several men and players are visible | Flag football initiative page, gallery, news post | Event, place and date unknown (caption needs them); other identifiable people need consent; small (646 px): fine at card size, not as a full-width banner |
| `lagos-story-congratulation-graphic.jpg` | 399×501 | A designed graphic by **Lagos Story** congratulating him on emerging as APC Youth Leader of Lagos State. It carries his credentials and a short summary line | **Fact source only** (credentials: A16). | Third-party branding and design: **do not publish the image** unless Lagos Story gives permission. Date unknown |

## Decisions
1. **Hero (interim):** use `pic-2-studio.jpg` in the build so the team can see the intended look, behind a visible INTERIM flag (as in the preview). Keep `hero-pic.jpg` as the client's named choice: the hero component takes an image path from CMS `siteSettings.heroImage`, so swapping is one upload. **Do not ship to production with either image** until the original files arrive. Add a build check: warn if the hero image is narrower than 2000 px; fail the production build below 1200 px.
2. **Do not upscale or "enhance" with AI.** It alters his likeness and looks fake. Request originals instead.
3. **Cut-out:** for the reference-style hero, the client's photographer or a designer removes the background from the original with natural hair edges. The CSS mask fallback in the preview works only for a photo with a dark background.
4. **Suit colour:** the navy suit in `hero-pic.jpg` will blend into the navy background; a cut-out on navy needs a rim light or a subtle lighter radial glow behind him (spec in A25), or a lighter background section for that shot.
5. **Sport photo:** use only once the team gives place, event, month/year and photographer; credit; and consent for the people shown. Caption pattern from docs/08.
6. **Graphic:** copy credentials into text after the client confirms them (A16 §6). Show Lagos Story as a press link only with permission.

## Message to send the team about the photos
"Thank you for the pictures. For the website we need the original, full-size files (not WhatsApp copies), especially the portrait in the navy suit and the dark studio portrait. Please tell us who took each photo, when and where, and confirm we can publish them. For the football photo, please tell us the event, place and date and whether the people in it have agreed to appear. If the dark studio portrait was edited or AI-generated, please tell us, and send the original photo."

## Content slots that these images fill
Hero (interim) · About portrait · Flag football initiative · Gallery album "Flag football" (1 image so far) · Home photo strip (needs ≥6 images: **only 1 real event photo exists**, so the strip stays hidden until the team sends more; do not pad with stock).
