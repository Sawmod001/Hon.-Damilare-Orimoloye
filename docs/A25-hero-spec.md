# A25 Hero spec

Purpose: exact build spec for the Home hero, inspired by the reference's structure (A23) but original. Tokens in styles/tokens.css. The coder implements this; the style tile shows it.

> **v4 interim:** supplied portraits are low-res (200 px and 447 px). Until originals arrive, build the hero with `_addendum-2026-12-22/assets/client-supplied/pic-2-studio.jpg` (best blend with navy, see `_addendum-2026-12-22/reference/hero-preview.html`) behind a visible INTERIM flag; the client named `hero-pic.jpg` as the hero choice, which needs a 2400 px original and a cut-out. Details: A26.

## Layers (back to front)
1. **Base:** `--bg-hero` navy (`--c-ink`) with a soft vignette: radial gradient of `--c-navy` at ~70% right, fading to ink. A subtle grain texture (optional SVG noise at ≤3% opacity, inline or one tiny file ≤8 KB). CSS only if possible.
2. **Portrait (cut-out):** transparent-background image (AVIF/WebP with alpha), positioned bottom-right, bleeding off the bottom edge, cropped at chest, height ~92% of hero on desktop. Soft ground shadow or gradient so he sits in the scene. **If the client's photo has a plain background:** use `object-fit: cover` crop and a left-to-right gradient mask instead of a cut-out.
3. **Left scrim:** only if the photo has detail behind text; linear gradient from `--c-ink` to transparent covering cols 1-7.
4. **Text block** (cols 1-7 on desktop, vertically centred, bottom aligned on tall screens).
5. **Top bar:** wordmark left, nav centre, Get involved button right (no social icons in header; they live in the footer and the Contact page).

## Text block
- Label (eyebrow): `--c-accent` gold, uppercase, tracked, 14-16px: the confirmed title. **Placeholder until confirmed.**
- H1: display serif, `--fs-5`, small-caps style, 3-4 lines max at 1280, max 5 at 390. Colour `--text-inverse`.
- Lead: one sentence, `--fs-1`, `--text-inverse-muted`.
- Quote (optional, only when approved): one line, italic, gold rule on the left, attribution outlet + date.
- Buttons: primary gold fill with ink text; secondary outline.
- Caption on the portrait (bottom right, small): `PLACE · EVENT · MONTH YEAR`.

## Breakpoints
- ≥1024: two zones. Portrait occupies right 45%; text left 55%. Hero min-height `--hero-min-h`.
- 768-1023: same but portrait 50%, H1 `--fs-4`.
- <768: **portrait first** (aspect 4:5, chest-up, gradient fade to ink at the bottom 30%), then label, H1, lead, buttons stacked, in a normal flow below. Never text over his face. Hero height is content-driven, no fixed `vh`.
- Test 360, 390, 768, 1024, 1280, 1440, 1366x768, and 1920 wide. Face must never be cropped at any width.

## Photo requirements (client)
- Chest-up portrait, looking at camera or slightly off-axis toward the text, even soft light, formal or smart wear in colours that separate from navy (white, light blue, grey, gold accents; avoid dark navy suit on dark navy).
- Shot on a plain light or grey backdrop for easy cut-out, ≥3000 px on the long side, RAW or max-quality JPEG. Provide the original file for the designer to cut out; the cut-out must keep natural hair edges. Do not use AI to invent or alter his likeness (docs/08).
- Additional tighter crop for mobile if possible.

## States
- No photo yet: show a navy-2 silhouette panel with the `.todo` marker "TODO(content): hero portrait". Do not ship.
- Slow network: portrait loads with fixed aspect box (no layout shift), `fetchpriority="high"`; background renders first.

## Accessibility and performance
- Text contrast (paper on ink 15.8:1; gold on ink 7.59:1; muted on ink 9.64:1). Check again over the gradient with the real photo.
- Portrait `alt`: describes him (name, role) once; decorative texture has no alt.
- Hero images ≤200 KB on mobile (AVIF), LCP element = portrait or H1; set `fetchpriority` accordingly.
- No parallax, no auto-play, no slideshow. Reduced-motion: no entrance animation.
