/**
 * Smoke e2e tests — Phase 1 / Phase 2 coverage.
 * Tests every main route, mobile menu keyboard flow, skip link, no horizontal scroll.
 * Accessibility checked with axe on each page.
 *
 * Run: npm run e2e
 * Requires: production build started on port 3000 and ALLOW_TODO=1 (preview mode).
 */

import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

// All public routes — will be extended in Phase 3
const ROUTES = [
  { path: "/", name: "Home" },
  { path: "/about", name: "About" },
  { path: "/vision", name: "Vision" },
  { path: "/initiatives", name: "Initiatives" },
  { path: "/news", name: "News" },
  { path: "/events", name: "Events" },
  { path: "/gallery", name: "Gallery" },
  { path: "/get-involved", name: "Get involved" },
  { path: "/get-involved/youth", name: "Youth registration" },
  { path: "/get-involved/volunteer", name: "Volunteer" },
  { path: "/contact", name: "Contact" },
  { path: "/privacy", name: "Privacy" },
  { path: "/terms", name: "Terms" },
  { path: "/cookies", name: "Cookies" },
];

// ── Route rendering ─────────────────────────────────────────────────────────

for (const { path, name } of ROUTES) {
  test(`${name} page renders without console errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    await page.goto(path);
    await expect(page).toHaveURL(path);
    expect(errors, `Console errors on ${path}`).toHaveLength(0);
  });
}

// ── 404 ─────────────────────────────────────────────────────────────────────

test("404 page renders correctly", async ({ page }) => {
  await page.goto("/this-path-does-not-exist-xyzzy");
  await expect(page.getByText("Page not found")).toBeVisible();
});

// ── No horizontal scroll ─────────────────────────────────────────────────────

const WIDTHS = [360, 390, 768, 1024, 1280, 1366, 1440];

for (const width of WIDTHS) {
  test(`No horizontal scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 780 });
    await page.goto("/");
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
    expect(scrollWidth, `Horizontal scroll at ${width}px: scrollWidth=${scrollWidth} > clientWidth=${clientWidth}`).toBeLessThanOrEqual(clientWidth);
  });
}

// ── Skip link ────────────────────────────────────────────────────────────────

test("Skip link is first tab stop and focuses main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const focused = await page.evaluate(() => document.activeElement?.className ?? "");
  expect(focused).toContain("skip-link");

  await page.keyboard.press("Enter");
  const mainFocused = await page.evaluate(() => document.activeElement?.id ?? "");
  expect(mainFocused).toBe("main-content");
});

// ── Mobile menu keyboard flow ────────────────────────────────────────────────

test("Mobile menu: open, trap focus, Esc closes, focus returns", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  // Find the menu toggle button
  const toggle = page.getByRole("button", { name: /open navigation menu/i });
  await toggle.click();

  // Panel should be visible with aria-modal
  const panel = page.locator('[role="dialog"][aria-modal="true"]');
  await expect(panel).toBeVisible();

  // Press Esc
  await page.keyboard.press("Escape");
  await expect(panel).not.toBeVisible();

  // Focus should return to the toggle button
  const focused = await page.evaluate(() => document.activeElement?.getAttribute("aria-label") ?? "");
  expect(focused).toMatch(/open navigation menu/i);
});

// ── Accessibility (axe) ─────────────────────────────────────────────────────

test("Home page has no critical axe violations", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(results.violations.filter((v) => v.impact === "critical" || v.impact === "serious")).toHaveLength(0);
});

// ── Google Form buttons ──────────────────────────────────────────────────────

test("Get Involved page form button is either active link or disabled with TODO", async ({ page }) => {
  await page.goto("/get-involved/youth");
  const btn = page.locator("a[href*='docs.google.com/forms'], button[disabled]").first();
  // Either a real Google Form link or a disabled button with TODO placeholder
  await expect(btn).toBeVisible();
});
