import { defineConfig, devices } from "@playwright/test";

/**
 * Playwright configuration.
 * Tests run against the production build (npm run build && npm run start).
 * Run: npm run e2e
 */

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  ...(process.env.CI ? { workers: 1 } : {}),
  reporter: [["html", { open: "never" }], ["list"]],

  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000",
    trace: "on-first-retry",
    // Drive the locally installed Google Chrome. The Playwright browser CDN
    // (cdn.playwright.dev) is unreachable in this build environment, so the
    // bundled Chromium is not available. Set PLAYWRIGHT_CHANNEL=bundled to
    // use Playwright's own Chromium where it is installed (e.g. CI).
    channel: process.env.PLAYWRIGHT_CHANNEL ?? "chrome",
    extraHTTPHeaders: {},
  },

  projects: [
    // Desktop
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"], browserName: "chromium" },
    },
    // Mobile viewport 390 (iPhone 14 metrics, driven by Chromium: the
    // WebKit engine is not available in this environment)
    {
      name: "mobile-390",
      use: { ...devices["iPhone 14"], browserName: "chromium" },
    },
    // Mobile viewport 360 (Android)
    {
      name: "mobile-360",
      use: {
        browserName: "chromium",
        viewport: { width: 360, height: 780 },
        userAgent: devices["Pixel 5"]!.userAgent,
      },
    },
  ],

  webServer: {
    command: "npm run start",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },
});
