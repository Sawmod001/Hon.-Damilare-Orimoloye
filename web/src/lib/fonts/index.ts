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
 *   Inter Tight 400 / 600 / 700 — body text and everything UI.
 *       Tight grotesque, the closest Yoruba-safe match to the reference
 *       site's Satoshi (which is not on Google Fonts). One next/font call:
 *       Google serves the weights as shared variable-font subset files.
 *
 * FACE CHANGE (recorded in CHANGELOG.md): the previous pair was
 * Cormorant SC 500 + Public Sans 400/600/700, replaced on 26 Dec 2026 by
 * Fraunces + Plus Jakarta Sans after the client asked for the
 * ayoolawande.com look (Playfair Display SC fails the Yoruba test string —
 * no Ṣ/ṣ, U+1E62/U+1E63, verified in Phase 2 via scripts/cmap-check.mjs;
 * A04 forbids per-glyph system-font fallback). Plus Jakarta Sans was the
 * closest face that fit the A04 byte budget; the client then chose to
 * override the budget in favour of Inter Tight, the closest match to the
 * reference Satoshi — see below.
 *
 * BUDGET: A04 says "≤4 font files, <100 KB total". Files: 4 ✓ (Fraunces
 * latin+latin-ext + Inter Tight latin+latin-ext; the 600/700 UI weights
 * live inside the same shared files). Bytes: knowingly EXCEEDED by client
 * decision (26 Dec 2026, recorded in CHANGELOG.md) — measured
 * Google-served woff2:
 *   Fraunces wght@500 static        40.5 KB (latin 17.6 + latin-ext 16.9 + vietnamese 6.0)
 *   Inter Tight wght@400;600;700   141.8 KB Yoruba fetch (latin 43.8 + latin-ext 87.7 + vietnamese 10.2; VF files shared by all three weights)
 *   Pair runtime on a Yoruba page  ≈ 182 KB (≈166 KB preloaded) vs the 100 KB note.
 * The in-budget alternative (Plus Jakarta Sans, 56.1 KB — pair ≈96.6 KB)
 * is documented in CHANGELOG.md and can be restored by swapping the
 * fontUI call below; the guardrail test asserts the family list.
 *
 * Subset: Latin + latin-ext — latin-ext carries U+1E63 ṣ (U+1E00–1EFF)
 * and vietnamese carries U+1EB9 ẹ, U+1ECD ọ (U+1EA0–1EF9), plus the
 * combining tone marks, required by the Yoruba test string in docs/A04:
 *   Ẹ kú àbọ̀ · Ọmọ Ìbàdàn · Ṣàngó · Ọlá · Adéwálé · Ọ̀rọ̀
 * Both families PASS the full string (scripts/font-candidate-test.mjs;
 * scripts/glyph-coverage.mjs re-verifies the shipped files after build).
 *
 * Licences: SIL OFL 1.1 both (google/fonts OFL.txt: Fraunces © Fraunces
 * Project Authors / Undercase Type; Inter Tight © Inter Project Authors,
 * 2022). Verified 2026-04, recorded in CHANGELOG.md.
 */

import { Fraunces, Inter_Tight } from "next/font/google";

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
export const fontUI = Inter_Tight({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-ui-loaded",
  preload: true, // A04: display + body regular are preloaded
  fallback: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
  adjustFontFallback: true,
});
