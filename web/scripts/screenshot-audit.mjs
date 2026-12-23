/**
 * Audit screenshot helper (PART 1 of the takeover).
 * Playwright CDN is unreachable in this environment, so it drives the locally
 * installed Google Chrome via channel: "chrome".
 *
 * Usage: node scripts/screenshot-audit.mjs <baseURL> <outDir> [label]
 */
import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const [, , baseURL, outDirArg, label = "shot"] = process.argv;
if (!baseURL || !outDirArg) {
  console.error("usage: node scripts/screenshot-audit.mjs <baseURL> <outDir> [label]");
  process.exit(1);
}
const outDir = path.resolve(outDirArg);
await mkdir(outDir, { recursive: true });

const viewports = [
  { name: "390", width: 390, height: 844 },
  { name: "1440", width: 1440, height: 900 },
];

const browser = await chromium.launch({ channel: "chrome", headless: true });
const results = [];

for (const vp of viewports) {
  const ctx = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: 1,
  });
  const page = await ctx.newPage();
  const consoleErrors = [];
  page.on("console", (m) => {
    if (m.type() === "error") consoleErrors.push(m.text());
  });
  page.on("pageerror", (e) => consoleErrors.push(String(e)));

  try {
    await page.goto(baseURL, { waitUntil: "networkidle", timeout: 60000 });
  } catch (e) {
    results.push({ vp: vp.name, error: String(e) });
    await ctx.close();
    continue;
  }

  const file = path.join(outDir, `${label}-${vp.name}.png`);
  await page.screenshot({ path: file });
  results.push({ vp: vp.name, file, consoleErrors });

  // scroll-based shots for the reference site's long home page
  const scrolls = [0, 900, 1800, 2700, 3600];
  for (const y of scrolls) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(400);
    await page
      .screenshot({ path: path.join(outDir, `${label}-${vp.name}-y${y}.png`) })
      .catch(() => {});
  }

  await ctx.close();
}

await browser.close();
console.log(JSON.stringify(results, null, 2));
