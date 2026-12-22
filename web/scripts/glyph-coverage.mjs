/**
 * Pixel-level glyph coverage for the Yoruba test string (docs/A04).
 * Renders each character twice on a canvas:
 *   A = 'Cormorant SC', NoSuchFontXYZ
 *   B = NoSuchFontXYZ  (system default only)
 * If A and B pixels are identical, the display face fell through for that glyph
 * (i.e. does not cover it). Different pixels = the display face supplied its own.
 * Usage: node scripts/glyph-coverage.mjs [baseURL]
 */
import { chromium } from "@playwright/test";

const base = process.argv[2] ?? "http://localhost:3000";
const YORUBA = "Ẹ kú àbọ̀ · Ọmọ Ìbàdàn · Ṣàngó · Ọlá · Adéwálé · Ọ̀rọ̀";
const chars = [...new Set(YORUBA.replace(/[\sÂ·]/g, ""))];

const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage();
await page.goto(base + "/", { waitUntil: "load" });

const result = await page.evaluate(async ({ chars, YORUBA }) => {
  try {
    await document.fonts.load(`64px 'Cormorant SC'`, YORUBA);
    await document.fonts.load(`64px 'Public Sans'`, YORUBA);
  } catch {}
  await document.fonts.ready;

  const size = 72;
  function render(ch, font) {
    const c = document.createElement("canvas");
    c.width = size; c.height = size;
    const ctx = c.getContext("2d", { willReadFrequently: true });
    ctx.font = `${size}px ${font}`;
    ctx.fillStyle = "#000";
    ctx.textBaseline = "alphabetic";
    ctx.fillText(ch, 4, size - 12);
    return Array.from(ctx.getImageData(0, 0, size, size).data)
      .filter((_, i) => i % 4 === 3).join(","); // alpha: black text on transparent
  }

  const out = {};
  for (const ch of chars) {
    const a = render(ch, "'Cormorant SC', NoSuchFontXYZ");
    const b = render(ch, "NoSuchFontXYZ");
    const c = render(ch, "'Public Sans', NoSuchFontXYZ");
    if ([a, b, c].some((s) => !s.includes("255"))) {
      out[ch] = { error: "harness drew no ink â€” test invalid" };
      continue;
    }
    out[ch] = {
      displayCovered: a !== b,   // different pixels => display-face glyph used
      bodyCovered: c !== b,      // different pixels => Public Sans glyph used
      sameAsSystem: a === b,
    };
  }
  return out;
}, { chars, YORUBA });

const bad = Object.entries(result).filter(([, v]) => !v.displayCovered || !v.bodyCovered);
console.log(JSON.stringify(result, null, 1));
console.log(bad.length === 0
  ? "\nPASS: every Yoruba glyph is supplied by both families"
  : `\nFAIL: ${bad.map(([c]) => c).join(" ")}`);
await browser.close();
