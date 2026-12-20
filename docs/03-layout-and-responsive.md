# 03 Layout and responsive

Purpose: grid, breakpoints, spacing and page wireframes. Values come from styles/tokens.css.

## Rules
- Mobile-first. Test widths: 360, 390, 768, 1024, 1280, 1440 and 1366x768 (common laptop).
- Grid: 4 columns (<768), 8 (768-1023), 12 (≥1024). Gap `--grid-gap`. Container `--container` (72rem), wide `--container-wide` (80rem). Gutter `--gutter`.
- Spacing only from scale 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px (`--sp-*`). Section vertical rhythm `--section-y`.
- Same content at every width. Reflow, never hide.
- No `100vw`, no horizontal scroll, no `overflow-x:hidden` on html/body.
- Text measure 60-75 characters (`--measure`).
- Use `svh`/`dvh` for hero height (`--hero-min-h`), never fixed `vh` that breaks on mobile browser bars.

## Header
Height `--header-h`. Logo/wordmark left (text wordmark "Damilare Orimoloye" until a logo is approved), nav centre/right, Get involved button right. Sticky on scroll with solid background (no blur-only, for legibility). ≥1024: inline nav. <1024: menu button opening a full-screen panel with focus trap, Esc to close.

## Wireframes (text)

### Hero, desktop ≥1024
```
[ header                                                   ]
[ text column (cols 1-6)         | photo, face in right third ]
[ eyebrow: Youth Leader · Lagos  |                            ]
[ H1 DISPLAY (3 lines max)       |      (scrim on left only)  ]
[ one-sentence statement         |                            ]
[ [Get involved]  About →        |                            ]
[ caption: PLACE · EVENT · MONTH YEAR (bottom right)         ]
```
### Hero, mobile <768
```
[ header ]
[ photo (aspect 4:5, face centred, no text on it) ]
[ caption ]
[ eyebrow ]
[ H1 ]
[ statement ]
[ [Get involved] ]
[ About → ]
```
### Home below hero
Roles list (3 rows) · About (text left cols 1-7, image right cols 8-12) · Initiatives (3 cards; 1 col mobile, 3 cols desktop) · Next event (card, ink-on-paper) · News (3 cards) · Gallery strip (6; 2 cols mobile, 3 tablet, 6 desktop; no auto-scroll) · Get involved band · Footer.

### Inner pages
H1 + intro (max 68ch) → content. Article pages: single column 68ch centred, cover image full container width, caption below.

## Footer
4 groups: identity + one-line role; pages; contact/press; legal. Social icons only for verified accounts. "Site last updated" date (from CMS) optional.

## Edge cases to test
Long names/titles wrapping; missing image; no upcoming events; 0 news posts; very long caption; browser zoom 200%; text-only zoom; landscape phone; Yoruba diacritics in headings (display font must not clip accents: check `line-height` on uppercase accents).
