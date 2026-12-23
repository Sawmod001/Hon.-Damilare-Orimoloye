# REFERENCE-NOTES — observations from ayoolawande.com

Purpose: observations only, for the design of our site. **No text, logo, photo, section name or
asset from this site is copied.** Screenshots used for these notes are in
`docs/screenshots-audit/reference/` (captured 22 Dec 2026 at 390 px and 1440 px).

Limits: captured with headless Chromium on a desktop, so hover states, real-device touch
behaviour and font rendering on a phone were not observed. One 404 console error appears on
the reference at 390 px (unknown resource). See `docs/A23-reference-teardown.md` for the
earlier teardown, which was made from a single client screenshot.

## Hero (desktop, 1440)
- Full-bleed dark navy with a visible **painted / paper texture**, not a flat colour. Adds depth
  without putting a photo behind the text.
- Portrait is a **cut-out anchored to the bottom edge and cropped at the chest**, sitting in the
  right portion of the frame. No rectangle edge, no card, no border.
- Text occupies the left zone only; the face is never covered. Left/right are two clear zones.
- Three type tiers: small **gold, uppercase, letter-spaced label** → very large **serif headline
  in small-caps style** (3 lines at 1440) → one supporting line → a single outlined button.
- Header sits on top of the hero: signature-style wordmark left, quiet light-coloured nav centre,
  thin gold-outlined square icon buttons right.
- Headline is about the audience and the outcome; the person's title lives only in the small label.

## Hero (mobile, 390)
- Same navy texture. Wordmark left, hamburger right, both on the hero (no solid header bar).
- Order observed: **label → headline → button → portrait**, i.e. the portrait sits below the text
  and fills the lower part of the first screen. The face is fully visible, never overlapped.
  (Our A25 spec asks for portrait-first on mobile — see the conflict recorded in the report.)
- Headline scales down but stays large and centred; the button is a single outlined control.
- No fixed `vh` hero height observed; content drives the height.

## Content sections
- Sections alternate **white / navy** full-width bands; one idea per band.
- Section labels are small gold script/italic accents above a serif heading.
- Feature blocks pair a large image with a heading and two short paragraphs; text is left-aligned
  with generous measure.
- Body copy is small, light-weight, generously line-spaced, in short paragraphs.
- Reveal-on-scroll: elements fade in as they enter the viewport (mid-scroll screenshots show
  sections at partial opacity). We keep our reduced-motion rule and do not copy the effect.

## News wall
- Begins as a navy band with a centred serif heading, then a grid of cards.
- Each card is a link out to the original publisher; outlet/branding shows inside the card image.
- We adopt the *pattern* (links out, no article text) with our own wording, outlet name, date and
  a maximum of nine on Home.

## Menu (mobile, open)
- Full-screen navy overlay, no card or shadow.
- Signature-style wordmark top left, **X** close control top right.
- Single vertical list of links, centred, light text, generous vertical spacing.
- Social icons sit as a centred row beneath the links, outlined in gold.
- No visible focus ring in the capture — ours must keep a visible focus indicator.

## Palette and type read from the captures
- Navy background (deep, slightly desaturated), warm gold accent, off-white text.
- Display face reads as a high-contrast serif used in small caps / caps at large sizes.
- Body face reads as a light humanist sans.
- Note: `docs/A23-reference-teardown.md` states the reference's fonts and colours were read from
  a screenshot and are **Assumed**; these captures agree with that reading.

## Adopt / do not copy
- Adopt: textured navy hero, gold label, large serif display, bottom-anchored cut-out portrait,
  benefit-led section headings, press wall that links out, alternating white/navy bands.
- Do not copy: wording, section names, logo/signature style, photos, the photo-strip name, the
  carousel, the lightbox, or the duplicated desktop/mobile navigation markup.
