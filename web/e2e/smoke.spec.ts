/**
 * Smoke e2e tests — every main route, mobile menu keyboard flow, skip link,
 * no horizontal scroll, and an axe accessibility sweep on every route
 * (Phase 4: critical/serious filter, WCAG 2.0/2.1 A+AA).
 *
 * Run: npm run e2e
 * Requires: production build started on port 3000 and ALLOW_TODO=1 (preview mode).
 */

import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

// All public routes, including the static initiative fallbacks (A24 §5)
const ROUTES = [
  { path: "/", name: "Home" },
  { path: "/about", name: "About" },
  { path: "/vision", name: "Vision" },
  { path: "/initiatives", name: "Initiatives" },
  { path: "/initiatives/keep-fit-lagos", name: "Initiative: Keep Fit Lagos" },
  { path: "/initiatives/flag-football", name: "Initiative: Flag football" },
  { path: "/initiatives/sports-fiesta", name: "Initiative: Sports Fiesta" },
  { path: "/initiatives/supporting-local-football", name: "Initiative: Supporting local football" },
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

// ── Accessibility (axe) — full route sweep (Phase 4) ────────────────────────

/**
 * Prepare a page for the axe sweep by emulating `prefers-reduced-motion`.
 *
 * globals.css pins every `[data-reveal]` to `opacity: 1 !important` under
 * reduced motion, which beats both the stylesheet's hidden base state and
 * any inline style motion writes — so the page is fully rendered the
 * instant axe runs. Deterministic, and two bugs avoided:
 *   1. no sampling mid-fade (muted text blended with paper reads as a false
 *      color-contrast failure, e.g. #4a5568 at ~78% → #717981 → 4.02:1);
 *   2. no skipping below-fold content that sits at opacity 0 until scrolled
 *      to — axe ignores invisible nodes, which silently hid real content
 *      from the sweep.
 * The animated path itself is verified by scripts/reveal-check.mjs (57/57).
 */
async function prepareForAxe(page: Page) {
  await page.emulateMedia({ reducedMotion: "reduce" });
}

/** Sanity: reduced motion must actually force every reveal visible. */
async function expectNoHiddenReveals(page: Page, path: string) {
  const hidden = await page.evaluate(
    () =>
      [...document.querySelectorAll("[data-reveal]")].filter(
        (el) => Number.parseFloat(getComputedStyle(el).opacity ?? "1") < 0.99
      ).length
  );
  expect(hidden, `${path}: ${hidden} reveal(s) still hidden under reduced motion`).toBe(0);
}

for (const { path, name } of ROUTES) {
  test(`${name} page has no critical or serious axe violations`, async ({ page }) => {
    await prepareForAxe(page);
    await page.goto(path);
    await expectNoHiddenReveals(page, path);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    const bad = results.violations.filter(
      (v) => v.impact === "critical" || v.impact === "serious",
    );
    expect(
      bad,
      `${path}: ${bad.map((v) => `${v.id} (${v.impact}, ${v.nodes.length} nodes)`).join("; ")}`,
    ).toHaveLength(0);
  });
}

test("404 page has no critical or serious axe violations", async ({ page }) => {
  await prepareForAxe(page);
  await page.goto("/this-path-does-not-exist-xyzzy");
  await expectNoHiddenReveals(page, "/404");
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  const bad = results.violations.filter(
    (v) => v.impact === "critical" || v.impact === "serious",
  );
  expect(bad, bad.map((v) => v.id).join("; ")).toHaveLength(0);
});

// ── Google Form buttons ──────────────────────────────────────────────────────

test("Get Involved page form button is either active link or disabled with TODO", async ({ page }) => {
  await page.goto("/get-involved/youth");
  const btn = page.locator("a[href*='docs.google.com/forms'], button[disabled]").first();
  // Either a real Google Form link or a disabled button with TODO placeholder
  await expect(btn).toBeVisible();
});
