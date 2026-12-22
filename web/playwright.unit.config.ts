import { defineConfig } from "@playwright/test";

/**
 * Unit tests — pure Node, no browser and no server.
 * Run: npm run test   (e2e stays in playwright.config.ts)
 *
 * docs/13 lists Playwright as the test runner, so the unit suite reuses it
 * instead of adding a second framework.
 */
export default defineConfig({
  testDir: "./unit",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: [["list"]],
  projects: [{ name: "node" }],
});
