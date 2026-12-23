/**
 * Capture the reference site's mobile menu and deeper sections (PART 1 audit).
 * Usage: node scripts/ref-menu-shots.mjs <baseURL> <outDir> [label]
 */
import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const [, , baseURL, outDirArg, label = "ref"] = process.argv;
const outDir = path.resolve(outDirArg);
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch({ channel: "chrome", headless: true });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await ctx.newPage();
await page.goto(baseURL, { waitUntil: "networkidle", timeout: 60000 });

// deeper sections
for (const y of [4500, 5400, 6300, 7200]) {
  await page.evaluate((yy) => window.scrollTo(0, yy), y);
  await page.waitForTimeout(700);
  await page
    .screenshot({ path: path.join(outDir, `${label}-390-y${y}.png`) })
    .catch(() => {});
}

// mobile menu: try a few likely toggles
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(400);
const toggles = [
  page.locator("button[aria-label*='menu' i]"),
  page.locator(".hamburger"),
  page.locator("button:has(svg)"),
];
let opened = false;
for (const t of toggles) {
  if ((await t.count()) > 0) {
    try {
      await t.first().click({ timeout: 3000 });
      await page.waitForTimeout(900);
      await page.screenshot({ path: path.join(outDir, `${label}-390-menu.png`) });
      opened = true;
      break;
    } catch {
      /* try next */
    }
  }
}
console.log(JSON.stringify({ opened }));
await browser.close();
