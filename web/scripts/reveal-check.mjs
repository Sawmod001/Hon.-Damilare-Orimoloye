/**
 * Scroll-through verification for the home page reveals + hero INTERIM flag.
 * Full-page screenshots do not scroll, so whileInView never fires and
 * [data-reveal] blocks stay hidden in captures. This script scrolls like a
 * user (which triggers the reveals), then screenshots the full page.
 *
 * Usage: node scripts/reveal-check.mjs [baseURL] [outDir]
 */
import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const base = process.argv[2] ?? "http://localhost:3001";
const out = path.resolve(process.argv[3] ?? "..\\..\\..\\..\\..\\AppData\\Local\\Temp\\opencode\\mobile-audit2");
await mkdir(out, { recursive: true });

const b = await chromium.launch({ channel: "chrome", headless: true });
const report = {};

// ── Mobile: scroll through the home page like a user, then capture ─────────
{
  const ctx = await b.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    deviceScaleFactor: 1,
  });
  const p = await ctx.newPage();
  await p.goto(base + "/", { waitUntil: "networkidle", timeout: 60000 });
  const height = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += 600) {
    await p.evaluate((nextY) => window.scrollTo(0, nextY), y);
    await p.waitForTimeout(120);
  }
  await p.waitForTimeout(600); // let the last transitions finish
  report.revealed = await p.evaluate(() => {
    const blocks = [...document.querySelectorAll("[data-reveal]")];
    return {
      total: blocks.length,
      stillHidden: blocks
        .filter(
          (el) => Number.parseFloat(getComputedStyle(el).opacity ?? "1") < 0.99
        )
        .map((el) => ({
          id:
            el.getAttribute("aria-labelledby") ??
            el.getAttribute("aria-label") ??
            el.className,
          top: Math.round(el.getBoundingClientRect().top),
          height: Math.round(el.getBoundingClientRect().height),
        })),
      sectionsSeen: document.querySelectorAll("main > section").length,
    };
  });
  await p.evaluate(() => window.scrollTo(0, 0));
  await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(out, "reveal-mobile-full.png"), fullPage: true });
  await ctx.close();
}

// ── Desktop: INTERIM flag must now span the full hero width ────────────────
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  await p.goto(base + "/", { waitUntil: "networkidle", timeout: 60000 });
  await p.waitForTimeout(500); // hero entrance finishes
  report.interimFlag = await p.evaluate(() => {
    const el = document.querySelector('section p[class*="interimFlag"]');
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { width: Math.round(r.width), viewport: document.documentElement.clientWidth };
  });
  await p.screenshot({ path: path.join(out, "d1440-hero-flag.png") });
  await ctx.close();
}

await b.close();
console.log(JSON.stringify(report, null, 2));
