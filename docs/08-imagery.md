# 08 Imagery

Purpose: what photos we need, how to treat them, and why we do not source them online.

## Hard rule
Do **not** download, hotlink or embed photos from search results, news sites or social media. They belong to photographers/publishers/subjects. The only image found while researching was 992×744 px, too small for a hero anyway. Photos must be supplied by the client or commissioned, with written permission.

## Needed from client (TODO(content))
1. **Hero portrait:** original, ≥2400 px wide, landscape, face placed in the right third with clear space on the left, sharp, natural light, formal-smart-casual. Ideally 2-3 options. Plus the same shoot in portrait 4:5 for mobile crop.
2. 2-3 headshots (square, neutral background) for press kit.
3. 12-20 event photos from the last 12 months, each with place, event, month/year, photographer name, and consent notes.
4. Initiative images (3 featured).
5. Optional: short, captioned video (not auto-play).

## Specs
- Source ≥2400 px wide; deliver AVIF/WebP with JPEG fallback via the framework image pipeline; hero ≤200 KB delivered on mobile.
- Hero: `fetchpriority="high"`, no lazy-load, width/height set. All other images lazy.
- Art direction: `<picture>` with separate mobile crop (4:5) and desktop crop (16:9-ish).
- Alt text: describe what is shown, not "image of". Decorative = empty alt.
- Caption on every photo: `PLACE · EVENT · MONTH YEAR` (+ `Photo: Name` where credited).
- Strip location metadata (EXIF GPS) before publishing.
- Minors: no identifiable photos of under-18s without written parental consent (TODO(legal)).
- No stock "crowd" or "handshake" photos presented as him or his events. If stock is ever used, label as illustrative.
- No AI-generated or heavily retouched likeness of him or other real people.

## Placeholder until the photo arrives
Navy panel (`--bg-inverse-2`) with visible `TODO(content): hero photo` using `.todo`. Never ship with it.

## Overlay rule
Dark scrim only where text sits (left on desktop). Re-test contrast with the real photo; adjust opacity until text ≥4.5:1.
