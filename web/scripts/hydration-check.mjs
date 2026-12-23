/**
 * Verify the production build: CSP nonce applied, hydration works,
 * mobile menu opens, no favicon 404.
 * Usage: node scripts/hydration-check.mjs [baseURL]
 */
import { chromium } from "@playwright/test";

const base = process.argv[2] ?? "http://localhost:3000";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await (await browser.newContext({ viewport: { width: 390, height: 844 } })).newPage();

const errors = [];
page.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text());
});

const res = await page.goto(base + "/", { waitUntil: "load" });
const csp = (await res.headers())["content-security-policy"];

const inline = await page.evaluate(() => {
  const all = Array.from(document.scripts).filter((s) => !s.src);
  return { total: all.length, withNonce: all.filter((s) => s.nonce).length };
});

const toggle = page.getByRole("button", { name: /open navigation menu/i });
const before = await toggle.getAttribute("aria-expanded");
await toggle.click();
await page.waitForTimeout(600);
const dialogCount = await page.locator('[role="dialog"][aria-modal="true"]').count();
const closeCount = await page.getByRole("button", { name: /close navigation menu/i }).count();
await page.keyboard.press("Escape");
await page.waitForTimeout(400);
const closedCount = await page.locator('[role="dialog"][aria-modal="true"]').count();
const focusBack = await page.evaluate(
  () => document.activeElement?.getAttribute("aria-label") ?? "",
);

console.log(
  JSON.stringify(
    {
      status: res.status(),
      cspHasNonce: /'nonce-/.test(csp ?? ""),
      inlineScripts: inline,
      menu: { ariaExpandedBefore: before, dialogAfterClick: dialogCount, closeButton: closeCount, dialogAfterEsc: closedCount, focusReturnedTo: focusBack },
      consoleErrors: errors,
    },
    null,
    2,
  ),
);
await browser.close();
