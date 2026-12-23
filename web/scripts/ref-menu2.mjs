/**
 * Open the reference site's mobile menu and screenshot it (PART 1 audit).
 * Usage: node scripts/ref-menu2.mjs <baseURL> <outDir> [label]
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
await page.addStyleTag({ content: "html{scroll-behavior:auto!important}" });

const buttons = await page.evaluate(() =>
  Array.from(document.querySelectorAll("button, [role=button], a[class*=menu i], a[class*=nav i]"))
    .slice(0, 40)
    .map((el) => ({
      tag: el.tagName,
      cls: (el.className || "").toString().slice(0, 60),
      aria: el.getAttribute("aria-label"),
      txt: (el.textContent || "").trim().slice(0, 30),
      visible: !!(el.offsetWidth || el.offsetHeight),
    })),
);
console.log(JSON.stringify(buttons, null, 1));

await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(600);
console.log("scrollY:", await page.evaluate(() => window.scrollY));

const target = await page.evaluate(() => {
  const els = Array.from(document.querySelectorAll("button, [role=button]"));
  const el = els.find(
    (e) =>
      (e.offsetWidth || e.offsetHeight) &&
      e.getBoundingClientRect().top < 120 &&
      !(e.textContent || "").trim(),
  );
  if (!el) return null;
  el.click();
  return { cls: (el.className || "").toString(), aria: el.getAttribute("aria-label") };
});
console.log("clicked:", JSON.stringify(target));
await page.waitForTimeout(1500);
console.log(
  "after:",
  JSON.stringify({
    scrollY: await page.evaluate(() => window.scrollY),
    navVisible: await page.evaluate(() => {
      const nav = document.querySelector("nav");
      return nav ? getComputedStyle(nav).visibility + "/" + getComputedStyle(nav).display : "no nav";
    }),
    bodyClass: await page.evaluate(() => document.body.className),
  }),
);
await page.screenshot({ path: path.join(outDir, `${label}-390-menu.png`) });
await browser.close();
