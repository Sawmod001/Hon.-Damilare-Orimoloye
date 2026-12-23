/**
 * SEO e2e — JSON-LD in the served HTML, robots.txt, sitemap.xml and the
 * security headers (docs/09, HANDOFF Phase 5).
 *
 * Why this exists: Google's Rich Results Test needs a public URL, which this
 * pack does not have, so it cannot run before launch. These tests parse the
 * JSON-LD the browser actually receives — the local substitute. Rich Results
 * Test and the Schema Markup Validator stay on the launch checklist and are
 * reported as not verified.
 *
 * Run: npm run e2e   (requires the production build on port 3000, ALLOW_TODO=1)
 */

import { test, expect, type Page } from "@playwright/test";

interface RouteExpectation {
  path: string;
  /** JSON-LD @type values that must be present. */
  types: string[];
  /** Name of the last breadcrumb crumb, when the route has one. */
  lastCrumb?: string;
}

const ROUTES: RouteExpectation[] = [
  { path: "/", types: ["WebSite", "Person"] },
  { path: "/about", types: ["Person", "BreadcrumbList"], lastCrumb: "About" },
  { path: "/vision", types: ["BreadcrumbList"], lastCrumb: "Vision" },
  { path: "/initiatives", types: ["BreadcrumbList"], lastCrumb: "Initiatives" },
  {
    path: "/initiatives/keep-fit-lagos",
    types: ["BreadcrumbList"],
    lastCrumb: "Keep Fit Lagos",
  },
  { path: "/news", types: ["BreadcrumbList"], lastCrumb: "News" },
  { path: "/events", types: ["BreadcrumbList"], lastCrumb: "Events" },
  { path: "/gallery", types: ["BreadcrumbList"], lastCrumb: "Gallery" },
  {
    path: "/get-involved",
    types: ["BreadcrumbList"],
    lastCrumb: "Get involved",
  },
  {
    path: "/get-involved/youth",
    types: ["BreadcrumbList"],
    lastCrumb: "Youth registration",
  },
  {
    path: "/get-involved/volunteer",
    types: ["BreadcrumbList"],
    lastCrumb: "Volunteer",
  },
  { path: "/contact", types: ["BreadcrumbList"], lastCrumb: "Contact" },
  { path: "/privacy", types: ["BreadcrumbList"], lastCrumb: "Privacy notice" },
  { path: "/terms", types: ["BreadcrumbList"], lastCrumb: "Terms of use" },
  { path: "/cookies", types: ["BreadcrumbList"], lastCrumb: "Cookie notice" },
];

/** Read and parse every JSON-LD block on the current page. */
async function readJsonLd(page: Page): Promise<Array<Record<string, unknown>>> {
  const blocks = page.locator('script[type="application/ld+json"]');
  const count = await blocks.count();
  const parsed: Array<Record<string, unknown>> = [];
  for (let i = 0; i < count; i++) {
    const text = (await blocks.nth(i).textContent()) ?? "";
    expect(text, "empty JSON-LD block").not.toBe("");
    // Throws if the payload is not valid JSON.
    const parsedBlock = JSON.parse(text) as unknown;
    expect(
      Array.isArray(parsedBlock),
      `JSON-LD blocks must be a single object each, not a top-level array (${page.url()})`,
    ).toBe(false);
    parsed.push(parsedBlock as Record<string, unknown>);
  }
  return parsed;
}

// ── JSON-LD in the served HTML ───────────────────────────────────────────────

for (const { path, types, lastCrumb } of ROUTES) {
  test(`${path} serves the expected JSON-LD`, async ({ page }) => {
    await page.goto(path);
    const blocks = await readJsonLd(page);
    expect(blocks.length, `no JSON-LD on ${path}`).toBeGreaterThan(0);

    for (const type of types) {
      expect(
        blocks.some((b) => b["@type"] === type),
        `${path}: missing ${type} JSON-LD (got ${blocks.map((b) => b["@type"]).join(", ")})`,
      ).toBe(true);
    }

    // Every block must declare the schema.org context.
    for (const block of blocks) {
      expect(block["@context"]).toBe("https://schema.org");
    }

    if (lastCrumb) {
      const crumb = blocks.find((b) => b["@type"] === "BreadcrumbList");
      const items = (crumb!.itemListElement ?? []) as Array<Record<string, unknown>>;
      expect(items.length, `${path}: breadcrumb trail too short`).toBeGreaterThan(1);
      expect(items[0]!.name).toBe("Home");
      expect(items[items.length - 1]!.name).toBe(lastCrumb);
      // Positions are 1-based and sequential.
      expect(items.map((i) => i.position)).toEqual(
        items.map((_, index) => index + 1),
      );
      // Crumb targets are absolute URLs on the canonical origin.
      for (const item of items) {
        expect(String(item.item)).toMatch(/^https?:\/\//);
      }
    }
  });
}

test("home page emits no BreadcrumbList (a single crumb is meaningless)", async ({
  page,
}) => {
  await page.goto("/");
  const blocks = await readJsonLd(page);
  expect(blocks.some((b) => b["@type"] === "BreadcrumbList")).toBe(false);
});

test("Person JSON-LD carries only the confirmed job title", async ({ page }) => {
  await page.goto("/about");
  const blocks = await readJsonLd(page);
  const person = blocks.find((b) => b["@type"] === "Person")!;
  expect(person.jobTitle).toBe("Youth Leader, APC Lagos State");
  expect(person.sameAs).toEqual([]);
  expect(person).not.toHaveProperty("birthDate");
  expect(person).not.toHaveProperty("address");
});

// ── robots.txt ───────────────────────────────────────────────────────────────

test("robots.txt allows the site and disallows unlisted/admin routes", async ({
  page,
}) => {
  const res = await page.request.get("/robots.txt");
  expect(res.status()).toBe(200);

  const body = await res.text();
  expect(body).toMatch(/user-agent:\s*\*/i);
  expect(body).toMatch(/allow:\s*\//i);
  expect(body).toMatch(/disallow:\s*\/achievements/i);
  expect(body).toMatch(/disallow:\s*\/studio/i);
  expect(body).toMatch(/sitemap:\s*https?:\/\/.+\/sitemap\.xml/i);
});

// ── sitemap.xml ──────────────────────────────────────────────────────────────

test("sitemap.xml lists the publishable routes and nothing noindexed", async ({
  page,
}) => {
  const res = await page.request.get("/sitemap.xml");
  expect(res.status()).toBe(200);

  const body = await res.text();
  expect(body).toContain("<urlset");
  const locs = [...body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1] ?? "");

  const required = [
    "/about",
    "/vision",
    "/initiatives",
    "/initiatives/keep-fit-lagos",
    "/news",
    "/events",
    "/gallery",
    "/get-involved",
    "/contact",
    "/terms",
    "/privacy",
    "/cookies",
  ];
  for (const route of required) {
    expect(
      locs.some((l) => l.endsWith(route)),
      `sitemap.xml is missing ${route}`,
    ).toBe(true);
  }

  expect(locs.some((l) => l.includes("/achievements"))).toBe(false);
  expect(locs.some((l) => l.includes("/studio"))).toBe(false);
  expect(locs.some((l) => l.includes("/api/"))).toBe(false);
  expect(new Set(locs).size, "duplicate URLs in sitemap.xml").toBe(locs.length);
});

// ── Security headers (HANDOFF Phase 5 launch checks) ────────────────────────

test("page responses carry every documented security header", async ({ page }) => {
  const response = await page.goto("/");
  expect(response).not.toBeNull();
  const headers = response!.headers();

  expect(headers["content-security-policy"] ?? "").toMatch(/script-src[^;]*nonce-/);
  expect(headers["content-security-policy"] ?? "").toContain("default-src 'self'");
  expect(headers["strict-transport-security"] ?? "").toMatch(/max-age=\d+/);
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["permissions-policy"] ?? "").toContain("camera=()");
});
