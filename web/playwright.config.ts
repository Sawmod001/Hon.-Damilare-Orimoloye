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
  workers: process.env.CI ? 1 : undefined,
  reporter: [["html", { open: "never" }], ["list"]],

  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000",
    trace: "on-first-retry",
    // Set ALLOW_TODO=1 so TodoPlaceholder doesn't throw in test builds
    extraHTTPHeaders: {},
  },

  projects: [
    // Desktop
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    // Mobile viewport 390 (iPhone 14)
    {
      name: "mobile-390",
      use: { ...devices["iPhone 14"] },
    },
    // Mobile viewport 360 (Android)
    {
      name: "mobile-360",
      use: {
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
