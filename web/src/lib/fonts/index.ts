/**
 * Font definitions — self-hosted via next/font (downloads at build time,
 * served from /_next/static/media, no third-party CDN calls at runtime).
 *
 * Budget: 4 font files, <100 KB total (docs/04).
 *   Anton     — 1 file  (display, uppercase only, large scale)
 *   Public Sans 400 + 600 — 2 files (UI, labels, buttons, captions, nav)
 *   Source Serif 4 400    — 1 file  (body text, articles)
 *
 * Subset: Latin + latin-ext (includes Yoruba: ẹ ọ ṣ and tone marks).
 * Preload: Anton (display/hero) + Source Serif 4 (body) only.
 *
 * Yoruba test string (must render without tofu): docs/04
 *   Ẹ kú àbọ̀ · Ọmọ Ìbàdàn · Ṣàngó · Ọlá · Adéwálé · Ọ̀rọ̀
 *
 * TODO(tech): After first build, verify the test string renders at 360 px
 * in both Anton (uppercase) and Source Serif 4. If Anton lacks coverage for
 * Yoruba accents in uppercase, switch to Archivo Narrow (variable, has
 * latin-ext) and log the change in CHANGELOG.md.
 */

import { Anton, Public_Sans, Source_Serif_4 } from "next/font/google";

/** Display face — uppercase only, hero + section titles */
export const fontDisplay = Anton({
  subsets: ["latin", "latin-ext"],
  weight: "400", // Anton has only one weight
  display: "swap",
  variable: "--font-display-loaded",
  preload: true,
  fallback: ["Archivo Narrow", "Arial Narrow", "Impact", "sans-serif"],
  adjustFontFallback: true, // minimises CLS by matching fallback metrics
});

/** UI face — nav, buttons, labels, captions, eyebrows */
export const fontUI = Public_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-ui-loaded",
  preload: false, // body text loads first; UI can swap
  fallback: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
  adjustFontFallback: true,
});

/** Body face — paragraphs, article text */
export const fontBody = Source_Serif_4({
  subsets: ["latin", "latin-ext"],
  weight: ["400"],
  display: "swap",
  variable: "--font-body-loaded",
  preload: true,
  fallback: ["Georgia", "Times New Roman", "serif"],
  adjustFontFallback: true,
});
