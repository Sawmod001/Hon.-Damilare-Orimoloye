/**
 * Font definitions — self-hosted via next/font (downloads at build time,
 * served from /_next/static/media, no third-party CDN calls at runtime).
 *
 * v3 direction (docs/A04-typography-v3.md): two families only.
 *   Fraunces 500 — display: H1, hero, section headings.
 *       High-contrast serif in the Playfair lineage. Fraunces has no
 *       small-caps (smcp) feature, so headings get browser-synthesised
 *       `font-variant-caps: small-caps` (A04 sanctions font-variant-caps);
 *       this matches the reference look (ayoolawande.com: Playfair
 *       Display SC small caps) without shipping a font that fails Yoruba.
 *   Plus Jakarta Sans 400 / 600 / 700 — body text and everything UI.
 *       Modern grotesque; the closest Yoruba-PASSING face that stays
 *       inside the A04 byte budget (see below).
 *
 * FACE CHANGE (recorded in CHANGELOG.md): the previous pair was
 * Cormorant SC 500 + Public Sans 400/600/700. Both were Yoruba-safe, but
 * the client asked to match the look of ayoolawande.com (Playfair Display
 * SC headings + Satoshi body), refined to "match, but Yoruba-safe" after
 * Playfair Display SC was shown to fail the Yoruba test string (no
 * Ṣ/ṣ, U+1E62/U+1E63 — verified in Phase 2 via scripts/cmap-check.mjs;
 * A04 forbids per-glyph system-font fallback).
 *
 * WHY NOT THE CLOSER FACES (measured, Google-served woff2, Yoruba fetch =
 * latin + latin-ext + vietnamese — the subsets a Yoruba page pulls):
 *   Satoshi        — not on Google Fonts; would need committed files (not done)
 *   Inter Tight    — 141.8 KB fetch (VF: one file set carries 400/600/700)
 *   Inter          — 140.5 KB fetch
 *   Source Sans 3  — 97.0 KB alone; + Fraunces = 137.5 KB
 *   Plus Jakarta    — 56.1 KB ✓   Public Sans — 51.8 KB ✓ (unchanged option)
 *   Fraunces       — 40.5 KB ✓
 *   Pair total: 96.6 KB < A04's <100 KB (master pair was 97.5 KB).
 * All five Yoruba-PASSING sans candidates were tested with
 * scripts/font-candidate-test.mjs; only Public Sans and Plus Jakarta Sans
 * fit the budget, and the client wanted the old faces changed.
 *
 * Budget: ≤4 preloaded files (A04): Fraunces latin+latin-ext +
 * Plus Jakarta Sans latin+latin-ext = 4 files ≈ 82.4 KB preloaded;
 * on-disk total 98.3 KB. Preload: display + body regular only (A04
 * "Loading"); the 600/700 UI weights live in the same preloaded files.
 *
 * Subset: Latin + latin-ext — latin-ext carries U+1E63 ṣ (U+1E00–1E9F)
 * and vietnamese carries U+1EB9 ẹ, U+1ECD ọ (U+1EA0–1EF9), plus the
 * combining tone marks, required by the Yoruba test string in docs/A04:
 *   Ẹ kú àbọ̀ · Ọmọ Ìbàdàn · Ṣàngó · Ọlá · Adéwálé · Ọ̀rọ̀
 * Both families PASS the full string (scripts/font-candidate-test.mjs;
 * scripts/glyph-coverage.mjs re-verifies the shipped files after build).
 *
 * Licences: SIL OFL 1.1 both (google/fonts OFL.txt: Fraunces © Fraunces
 * Project Authors / Undercase Type; Plus Jakarta Sans © Plus Jakarta
 * Sans Project Authors / Tokotype, 2020). Also verified: Inter Tight ©
 * Inter Project Authors, 2022 (not shipped). Verified 2026-04,
 * recorded in CHANGELOG.md.
 */

import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";

/** Display face — high-contrast serif, hero + section titles (A04) */
export const fontDisplay = Fraunces({
  subsets: ["latin", "latin-ext"],
  weight: "500", // A04: display weights are 500/600; 500 suits the hero.
  // Static instance on purpose: `axes` would require weight: "variable"
  // and pull the full 100..900 VF (blows the ≤4-face / 100 KB budget).
  display: "swap",
  variable: "--font-display-loaded",
  preload: true,
  fallback: ["Georgia", "Times New Roman", "serif"],
  adjustFontFallback: true, // minimises CLS by matching fallback metrics
});

/** Body + UI face — paragraphs, nav, buttons, labels, captions (A04).
 *  One call for 400/600/700: Google serves them as shared subset files,
 *  so the family downloads once and the preloaded files carry all three
 *  weights. 400 = body regular (preloaded), 600/700 = UI. */
export const fontUI = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-ui-loaded",
  preload: true, // A04: display + body regular are preloaded
  fallback: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
  adjustFontFallback: true,
});
