/**
 * Phase 2 (design v3) verification â€” docs/A04-typography-v3.md,
 * docs/A05-colour-v3.md.
 *   1. Fonts actually loaded (Fraunces, Plus Jakarta Sans)
 *   2. Display headings use SMALL CAPS via font-variant-caps (the
 *      signature move — Fraunces has no smcp, so caps are synthesised)
 *   3. Yoruba test string: no tofu (glyph present) in display + body
 *   4. Gold palette applied (button fill = #D4A35A, ink text on it)
 *   5. Console errors; screenshots for eyeball check
 * Usage: node scripts/design-v3-check.mjs [baseURL]
 */
import { chromium } from "@playwright/test";

const base = process.argv[2] ?? "http://localhost:3000";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await (await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
})).newPage();

const errors = [];
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });

await page.goto(base + "/", { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(500);

const report = await page.evaluate(async () => {
  const YORUBA = "Ẹ kú àbọ̀ · Ọmọ Ìbàdàn · Ṣàngó · Ọlá · Adéwálé · Ọ̀rọ̀";
  const ctx = document.createElement("canvas").getContext("2d");

  // Subset faces (unicode-range) load lazily â€” force every face that can
  // serve this text to load before measuring.
  try {
    await document.fonts.load(`64px 'Fraunces'`, YORUBA);
    await document.fonts.load(`64px 'Plus Jakarta Sans'`, YORUBA);
    await document.fonts.load(`700 64px 'Plus Jakarta Sans'`, YORUBA);
  } catch { /* some browsers reject per-char loads */ }

  // Coverage: width in target family vs width with ONLY a nonexistent
  // fallback family. If equal, the glyph came from the system default,
  // i.e. the target family does not cover it. Zero-width marks (lone
  // combining characters) are excluded â€” their advance is 0 everywhere.
  const NOFALLBACK = "NoSuchFontXYZ";
  function coverage(family, chars) {
    const suspect = [];
    for (const ch of chars) {
      if (ch === "\u0300" || ch === "\u0301" || ch === "\u0303") continue;
      ctx.font = `64px '${family}', ${NOFALLBACK}`;
      const a = ctx.measureText(ch).width;
      ctx.font = `64px ${NOFALLBACK}`;
      const b = ctx.measureText(ch).width;
      if (Math.abs(a - b) < 0.01) suspect.push(ch);
    }
    return suspect;
  }

  // Small caps: Fraunces has no smcp feature, so display rules set
  // `font-variant-caps: small-caps` (browser synthesises scaled caps).
  // Verdict = the h1's computed style; canvas ratios of the raw face
  // (always ~0.5 for x) are kept as controls.
  function ratios(family) {
    ctx.font = `100px ${family}`;
    const H = ctx.measureText("H").actualBoundingBoxAscent;
    return {
      h: +(ctx.measureText("h").actualBoundingBoxAscent / H).toFixed(3),
      x: +(ctx.measureText("x").actualBoundingBoxAscent / H).toFixed(3),
    };
  }

  const yorubaChars = [...new Set(YORUBA.replace(/[\sÂ·]/g, ""))];

  const h1 = document.querySelector("h1");
  const btn = document.querySelector('a[class*="btn"], button[class*="btn"], [class*="primary"]');
  const cs = (el) => (el ? getComputedStyle(el) : null);

  return {
    fontsLoaded: [...document.fonts].filter((f) => f.status === "loaded")
      .map((f) => `${f.family} ${f.weight}`),
    displayFamily: h1 ? cs(h1).fontFamily : "(no h1)",
    bodyFamily: cs(document.body).fontFamily,
    smallCapsRatio: {
      h1Computed: h1 ? cs(h1).fontVariantCaps : "(no h1)",
      frauncesRaw: ratios("'Fraunces', NoSuchFontXYZ"),
      georgiaControl: ratios("Georgia, NoSuchFontXYZ"),
      verdanaControl: ratios("Verdana, NoSuchFontXYZ"),
    },
    yoruba: {
      displaySuspectChars: coverage("Fraunces", yorubaChars),
      bodySuspectChars: coverage("Plus Jakarta Sans", yorubaChars),
      sample: YORUBA,
    },
    gold: btn ? {
      bg: cs(btn).backgroundColor,
      color: cs(btn).color,
      text: (btn.textContent ?? "").trim().slice(0, 40),
    } : "(no button found)",
    h1Text: h1?.textContent?.trim().slice(0, 80),
  };
});

// Verdicts
const sc = report.smallCapsRatio;
sc.verdict =
  sc.h1Computed === "small-caps"
    ? "PASS: h1 uses font-variant-caps: small-caps (synthesised for Fraunces)"
    : "FAIL: h1 font-variant-caps = " + sc.h1Computed;
report.yoruba.displayPass = report.yoruba.displaySuspectChars.length === 0;
report.yoruba.bodyPass = report.yoruba.bodySuspectChars.length === 0;
report.gold.expected = "rgb(212, 163, 90) fill, rgb(11, 27, 46) text";
report.gold.pass = report.gold.bg === "rgb(212, 163, 90)" && report.gold.color === "rgb(11, 27, 46)";
report.consoleErrors = errors;

// Screenshots: hero (small caps + gold) at 390 and 1440
await page.screenshot({ path: "test-results/design-v3-390.png", fullPage: false });
await page.setViewportSize({ width: 1440, height: 900 });
await page.waitForTimeout(300);
await page.screenshot({ path: "test-results/design-v3-1440.png", fullPage: false });
// Yoruba string rendered in display face, zoomed
await page.evaluate((s) => {
  const d = document.createElement("div");
  d.id = "yoruba-test";
  d.textContent = s;
  d.style.cssText =
    "position:fixed;inset:auto 0 0 0;z-index:9999;background:#fff;color:#0b1b2e;" +
    "font-family:var(--font-display);font-size:28px;padding:12px;line-height:1.3";
  document.body.appendChild(d);
}, report.yoruba.sample);
await page.screenshot({ path: "test-results/design-v3-yoruba-display.png" });

console.log(JSON.stringify(report, null, 2));
await browser.close();
