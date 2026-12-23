# A04 Typography

> SUPERSEDES docs/04-typography.md for the v3 direction (serif display + one sans). Do not delete the old file; if both exist, follow this one.

Purpose: font choices, scale, loading rules and the Yoruba character requirement. **v3 change:** display face moved from condensed sans (Anton) to a refined serif in small-caps style, matching the hero direction the client prefers (A23). Candidates are **Assumed**, read from a screenshot of the reference. Licences, file sizes and Yoruba glyph coverage were NOT checked. First coding task: verify and record in CHANGELOG.md.

## Families (two)
| Role | Candidate | Fallback | Use |
|---|---|---|---|
| Display | Playfair Display SC (or Playfair Display with `font-variant-caps: small-caps`) | Georgia | H1, hero, section headings; large sizes |
| Body + UI | Public Sans | system-ui | Everything else: nav, buttons, labels, paragraphs, captions, forms |

Alternatives to test if glyph coverage or weight fails: Cormorant Garamond, DM Serif Display, Fraunces (display); Jost, Outfit, Inter Tight (body). Pick by test string below, not by taste alone.
Budget: ≤4 font files, <100 KB total. Load only the weights used (display 500/600; body 400/600/700).

## Loading
- Self-host WOFF2 via the framework font system; no third-party CDN calls.
- `font-display: swap`; preload display regular and body regular only.
- Subset to Latin + latin-ext; keep U+1EB9 U+1ECD U+1E63 (ẹ ọ ṣ) and combining tone marks U+0300 U+0301 U+0303.
- Fallback metric matching (`size-adjust`) to avoid layout shift.

## Yoruba test string (must render with no tofu, clipped or misplaced marks)
`Ẹ kú àbọ̀ · Ọmọ Ìbàdàn · Ṣàngó · Ọlá · Adéwálé · Ọ̀rọ̀`
Test in display (small caps) at 390px and in body. If the display face fails, change the face; never mix a system font for single characters.

## Scale (tokens)
`--fs-0` body 16-18px · `--fs-1` lead · `--fs-2` H3 · `--fs-3` H2 · `--fs-4` inner H1 · `--fs-5` hero H1 only · `--fs-small` · `--fs-caption`.
Line height: body 1.6; headings 1.2; display 1.08. Measure 68ch.

## Rules
- Display serif for headings only. Hero H1 up to 4 lines at 1280px; max 5 at 390px.
- Eyebrow/labels: Public Sans 600, uppercase, tracked; gold only on dark backgrounds.
- No faux bold or italic. Dates: "8 December 2026".
- Name always "Damilare Orimoloye"; titles only as client-confirmed.
