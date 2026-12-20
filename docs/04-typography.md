# 04 Typography

Purpose: font choices, scale, loading rules and the Yoruba character requirement. Status: candidates are **Assumed**. Licences, current file sizes and glyph coverage were NOT checked when this pack was written. First coding task: verify and record in CHANGELOG.md.

## Families (max 2 files families in the master brief; we use a display face plus a text pair, so confirm budget below)
| Role | Candidate | Fallback | Use |
|---|---|---|---|
| Display | Anton (condensed) | Archivo Narrow, Arial Narrow, Impact | H1/hero/section titles, uppercase, large only (≥ `--fs-3`) |
| Body | Source Serif 4 | Georgia | Paragraphs, article text |
| UI | Public Sans | system-ui | Nav, buttons, labels, captions, forms |

Budget: ≤4 font files total, <100 KB total. If three families exceed that, drop to two: Display (Anton) + Public Sans for everything, and use Public Sans for body. Prefer the simpler option if in doubt. Alternatives to test: Archivo (condensed width axis), Bricolage Grotesque, Inter Tight.

## Loading
- Self-host WOFF2 (no third-party font CDN calls: privacy and speed).
- `font-display: swap`; preload only the display face and the body regular.
- Subset to Latin + latin-ext; keep U+1EB9, U+1ECD, U+1E63 (ẹ ọ ṣ), combining tone marks U+0300-U+0301 and U+0303.
- Match fallback metrics (`size-adjust`, `ascent-override`) to avoid layout shift. CLS budget in docs/11.

## Yoruba test string (must render without tofu or clipped marks)
`Ẹ kú àbọ̀ · Ọmọ Ìbàdàn · Ṣàngó · Ọlá · Adéwálé · Ọ̀rọ̀`
Test in display (uppercase) and body at 360px width. If Anton lacks coverage, choose another display face; do not mix in a system font for single characters.

## Scale (tokens)
`--fs-0` body 16-18px · `--fs-1` lead · `--fs-2` H3 · `--fs-3` H2 · `--fs-4` H1 inner · `--fs-5` hero H1 only · `--fs-small` · `--fs-caption`.
Line height: body 1.6; headings 1.2; display 1.05 (watch accent clipping).
Measure `--measure` 68ch. Max 3 lines for hero H1 on mobile.

## Rules
- Display face uppercase and large only. Never for body or small labels.
- Labels/eyebrows: Public Sans 600, uppercase, `--tracking-label`.
- Don't fake bold/italic; load only the weights used.
- Numerals: lining; dates written `8 December 2026`.
- Name always written "Damilare Orimoloye"; title "Hon." only per client instruction (TODO(content)).
