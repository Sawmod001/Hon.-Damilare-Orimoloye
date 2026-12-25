/**
 * Mobile responsiveness audit (adapt pass).
 * Drives locally installed Chrome via channel: "chrome" (Playwright CDN is
 * unreachable in this environment — same pin as playwright.config.ts).
 *
 * Usage: node scripts/mobile-audit.mjs [baseURL] [outDir]
 *   - full-page screenshots of every route at 390x844
 *   - menu interaction: open -> panel visible -> navigate via panel link
 *   - horizontal overflow + console error report per route
 */
import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const base = process.argv[2] ?? "http://localhost:3001";
const out = path.resolve(process.argv[3] ?? "..\\..\\..\\..\\..\\AppData\\Local\\Temp\\opencode\\mobile-audit");
await mkdir(out, { recursive: true });

const routes = [
  ["home", "/"],
  ["about", "/about"],
  ["vision", "/vision"],
  ["initiatives", "/initiatives"],
  ["news", "/news"],
  ["events", "/events"],
  ["gallery", "/gallery"],
  ["get-involved", "/get-involved"],
  ["youth", "/get-involved/youth"],
  ["volunteer", "/get-involved/volunteer"],
  ["contact", "/contact"],
  ["privacy", "/privacy"],
  ["terms", "/terms"],
  ["cookies", "/cookies"],
];

const b = await chromium.launch({ channel: "chrome", headless: true });
const report = [];

// ── Pass 1: full-page mobile shots + overflow + console errors ──────────────
for (const [name, url] of routes) {
  const ctx = await b.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    hasTouch: true,
    isMobile: true,
  });
  const p = await ctx.newPage();
  const errors = [];
  p.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  p.on("pageerror", (e) => errors.push(String(e)));
  try {
    await p.goto(base + url, { waitUntil: "networkidle", timeout: 60000 });
    await p.screenshot({ path: path.join(out, `m390-${name}.png`), fullPage: true });
    const overflow = await p.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    // find elements wider than the viewport (overflow culprits)
    const culprits = await p.evaluate(() => {
      const vw = document.documentElement.clientWidth;
      return [...document.querySelectorAll("body *")]
        .filter((el) => {
          const r = el.getBoundingClientRect();
          return r.right > vw + 1 || r.left < -1;
        })
        .slice(0, 5)
        .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 40)}`);
    });
    report.push({ name, url, overflowPx: overflow, culprits, errors });
  } catch (e) {
    report.push({ name, url, error: String(e), errors });
  }
  await ctx.close();
}

// ── Pass 2: menu interaction at 390 ────────────────────────────────────────
{
  const ctx = await b.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  const p = await ctx.newPage();
  const errors = [];
  p.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  p.on("pageerror", (e) => errors.push(String(e)));
  const step = {};
  try {
    await p.goto(base + "/", { waitUntil: "networkidle", timeout: 60000 });
    await p.screenshot({ path: path.join(out, "menu-01-closed.png") });
    step.buttonVisible = await p.isVisible('button[aria-controls="mobile-menu"]');
    await p.tap('button[aria-controls="mobile-menu"]');
    await p.waitForTimeout(450); // panel animation is 250ms
    step.dialogVisible = await p.isVisible('[role="dialog"][aria-modal="true"]');
    await p.screenshot({ path: path.join(out, "menu-02-open.png") });
    await p.tap('#mobile-menu a[href="/about"]');
    await p.waitForURL("**/about", { timeout: 15000 }).catch(() => {});
    await p.waitForLoadState("networkidle", { timeout: 30000 }).catch(() => {});
    step.navigatedTo = p.url();
    step.menuClosedAfterNav = !(await p.isVisible('[role="dialog"][aria-modal="true"]').catch(() => false));
    await p.screenshot({ path: path.join(out, "menu-03-after-nav.png") });
    // reopen after navigation (toggle should still work on inner page)
    await p.tap('button[aria-controls="mobile-menu"]');
    await p.waitForTimeout(450);
    step.reopenWorks = await p.isVisible('[role="dialog"][aria-modal="true"]');
    await p.screenshot({ path: path.join(out, "menu-04-reopen.png") });
    // While open, the middle bar must be faded out (hamburger → X morph)
    step.toggleIsX = await p.evaluate(() => {
      const b = document.querySelector('button[aria-controls="mobile-menu"]');
      const mid = b?.querySelectorAll("span")[1];
      return b != null && mid != null && getComputedStyle(mid).opacity === "0";
    });
    // Close via the toggle itself — it morphs into an X (single close control)
    await p.tap('button[aria-controls="mobile-menu"]');
    await p.waitForTimeout(400);
    step.closedViaToggle = !(await p.isVisible('[role="dialog"][aria-modal="true"]').catch(() => false));
  } catch (e) {
    step.error = String(e);
  }
  step.errors = errors;
  report.push({ menuTest: step });
  await ctx.close();
}

// ── Pass 3: desktop reference + tablet ─────────────────────────────────────
for (const [label, w, h, url, full] of [
  ["d1440-home", 1440, 900, "/", false],
  ["t768-home", 768, 1024, "/", true],
  ["m360-home", 360, 800, "/", true],
]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  try {
    await p.goto(base + url, { waitUntil: "networkidle", timeout: 60000 });
    await p.screenshot({ path: path.join(out, `${label}.png`), fullPage: full });
    if (label === "d1440-home") {
      // INTERIM flag must span the full hero width on desktop
      const flag = await p.evaluate(() => {
        const el = document.querySelector('section p[class*="interimFlag"]');
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { width: Math.round(r.width), viewport: document.documentElement.clientWidth };
      });
      report.push({ interimFlag: flag });
    }
  } catch (e) {
    report.push({ label, error: String(e) });
  }
  await ctx.close();
}

await b.close();
console.log(JSON.stringify(report, null, 2));
