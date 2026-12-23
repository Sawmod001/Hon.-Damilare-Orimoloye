/**
 * Font definitions — self-hosted via next/font (downloads at build time,
 * served from /_next/static/media, no third-party CDN calls at runtime).
 *
 * v3 direction (docs/A04-typography-v3.md): two families only.
 *   Cormorant SC 500 — display: H1, hero, section headings.
 *       SC = the lowercase glyphs ARE small caps, so display headings are
 *       NOT text-transform: uppercase (that would defeat the small caps).
 *   Public Sans 400 / 600 / 700 — body text and everything UI.
 *
 * FACE CHANGE (recorded in CHANGELOG.md): A04's primary candidate,
 * Playfair Display SC, fails the Yoruba test string — its font files do
 * not contain Ṣ/ṣ (U+1E62/U+1E63) even though Google's unicode-range
 * header claims U+1E00-1E9F (verified by parsing the woff2 cmap with
 * scripts/cmap-check.mjs; the browser silently falls back to Georgia for
 * that one glyph, which A04 forbids: "never mix a system font for single
 * characters"). Of the A04 alternatives tested with
 * scripts/font-candidate-test.mjs, Cormorant SC is the only face that
 * both covers the Yoruba string AND renders true small caps (Cormorant
 * is listed in A04; SC is its small-caps sibling).
 *
 * Budget: ≤4 faces (A04): Cormorant SC 500 + Public Sans 400/600/700.
 * Preload: display + body regular only (A04 "Loading"); the 600/700 UI
 * weights load with the UI, no preload.
 *
 * Subset: Latin + latin-ext — latin-ext carries U+1EB9 ẹ, U+1ECD ọ,
 * U+1E63 ṣ (Latin Extended Additional, U+1E00–1EFF) plus the combining
 * tone marks, required by the Yoruba test string in docs/A04:
 *   Ẹ kú àbọ̀ · Ọmọ Ìbàdàn · Ṣàngó · Ọlá · Adéwálé · Ọ̀rọ̀
 * (Coverage of ẹ/ọ in Cormorant SC comes from its vietnamese subset —
 * verified, see CHANGELOG.)
 *
 * TODO(tech): licence + file-size verification recorded in CHANGELOG.md.
 */

import { Cormorant_SC, Public_Sans } from "next/font/google";

/** Display face — serif small caps, hero + section titles (A04) */
export const fontDisplay = Cormorant_SC({
  subsets: ["latin", "latin-ext"],
  weight: "500", // A04: display weights are 500/600; 500 suits the hero
  display: "swap",
  variable: "--font-display-loaded",
  preload: true,
  fallback: ["Georgia", "Times New Roman", "serif"],
  adjustFontFallback: true, // minimises CLS by matching fallback metrics
});

/** Body face — paragraphs, article text (A04: body regular is preloaded) */
export const fontBody = Public_Sans({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  display: "swap",
  variable: "--font-body-loaded",
  preload: true,
  fallback: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
  adjustFontFallback: true,
});

/** UI face — nav, buttons, labels, captions, eyebrows (600/700 only;
 *  400 comes from fontBody so the family is downloaded once) */
export const fontUI = Public_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700"],
  display: "swap",
  variable: "--font-ui-loaded",
  preload: false, // A04: only display + body regular are preloaded
  fallback: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
  adjustFontFallback: true,
});
