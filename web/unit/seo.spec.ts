/**
 * SEO and structured-data unit tests — docs/09, HANDOFF Phase 5.
 * Pure Node: builders, robots.txt and sitemap.xml logic. No browser, no server.
 *
 * Google's Rich Results Test needs a public URL, which this pack does not
 * have, so it cannot run here. These tests parse the JSON-LD the builders
 * emit instead; e2e/seo.spec.ts checks the same payload in the served HTML.
 * Rich Results Test itself is reported as not verified.
 */

import { test, expect } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

import robots from "../src/app/robots";
import sitemap from "../src/app/sitemap";
import { FALLBACK_INITIATIVES } from "../src/lib/initiative-fallback";
import { FALLBACK_POSTS } from "../src/lib/news-fallback";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  eventJsonLd,
  personJsonLd,
  serializeJsonLd,
  toLagosIso,
  websiteJsonLd,
} from "../src/lib/seo/jsonld";
import { breadcrumbTrail, ROUTE_LABELS } from "../src/lib/seo/routes";
import { PERSON_JOB_TITLE, SITE_NAME, SITE_URL } from "../src/lib/seo/site";

const WEB = path.resolve(__dirname, "..");
const SRC = path.join(WEB, "src");

function walk(dir: string, exts: string[]): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full, exts));
    else if (exts.some((e) => entry.name.endsWith(e))) out.push(full);
  }
  return out;
}

const read = (file: string) => fs.readFileSync(file, "utf8");

// ── Serialisation ────────────────────────────────────────────────────────────

test("serializeJsonLd escapes < so a CMS string cannot close the script tag", () => {
  const payload = {
    "@context": "https://schema.org",
    name: "</script><img src=x onerror=alert(1)>",
  };
  const out = serializeJsonLd(payload);
  expect(out).not.toContain("<");
  expect(out).toContain("\\u003c");
  // The escape is inert: the JSON parses back to the original string.
  expect(JSON.parse(out)).toEqual(payload);
});

test("serializeJsonLd never emits an empty payload", () => {
  expect(serializeJsonLd(undefined)).toBe("{}");
});

// ── Africa/Lagos date normalisation (docs/09) ───────────────────────────────

test("toLagosIso writes ISO 8601 with +01:00 and keeps the instant", () => {
  expect(toLagosIso("2026-12-08T10:00:00.000Z")).toBe("2026-12-08T11:00:00+01:00");
  expect(toLagosIso("2026-12-08T10:00:00+01:00")).toBe("2026-12-08T10:00:00+01:00");
  // Wall-clock with no zone: the field is documented as Africa/Lagos.
  expect(toLagosIso("2026-12-08T10:00:00")).toBe("2026-12-08T10:00:00+01:00");
  expect(toLagosIso("2026-12-08")).toBe("2026-12-08T00:00:00+01:00");
  // Unparseable input is passed through rather than invented away.
  expect(toLagosIso("not-a-date")).toBe("not-a-date");
});

// ── Person / WebSite (docs/09) ──────────────────────────────────────────────

test("personJsonLd uses only client-confirmed facts", () => {
  const json = personJsonLd();
  expect(json["@type"]).toBe("Person");
  expect(json.name).toBe(SITE_NAME);
  expect(json.jobTitle).toBe(PERSON_JOB_TITLE);
  expect(json.url).toBe(`${SITE_URL}/about`);
  expect(json.image).toBe(`${SITE_URL}/images/client-supplied/pic-2-studio.jpg`);
  // docs/14 item 6 — official accounts not yet confirmed.
  expect(json.sameAs).toEqual([]);
  // docs/09 / AGENTS rule 13 — never publish these.
  expect(json).not.toHaveProperty("birthDate");
  expect(json).not.toHaveProperty("address");
  expect(json).not.toHaveProperty("telephone");
  expect(json).not.toHaveProperty("email");
  // AGENTS-ADDENDUM item 2 — the SSA Sports title is unconfirmed.
  expect(JSON.stringify(json)).not.toMatch(/Senior Special Assistant/i);
});

test("websiteJsonLd names the site and offers no sitelinks search box", () => {
  const json = websiteJsonLd();
  expect(json["@type"]).toBe("WebSite");
  expect(json.name).toBe(SITE_NAME);
  expect(json.url).toBe(SITE_URL);
  // docs/09: no PotentialAction unless real search exists — the site has none.
  expect(json).not.toHaveProperty("potentialAction");
});

// ── Article (docs/09) ───────────────────────────────────────────────────────

test("articleJsonLd emits the documented Article fields", () => {
  const json = articleJsonLd({
    title: "A verified news post",
    slug: "a-verified-news-post",
    publishedAt: "2026-12-01T09:00:00.000Z",
    updatedAt: "2026-12-02T09:00:00.000Z",
    description: "A summary of the post.",
    category: "News",
  });
  expect(json["@type"]).toBe("Article");
  expect(json.headline).toBe("A verified news post");
  expect(json.url).toBe(`${SITE_URL}/news/a-verified-news-post`);
  expect(json.datePublished).toBe("2026-12-01T09:00:00.000Z");
  expect(json.dateModified).toBe("2026-12-02T09:00:00.000Z");
  expect(json.description).toBe("A summary of the post.");
  expect(json.articleSection).toBe("News");
  expect((json.author as Record<string, unknown>).name).toBe(SITE_NAME);
});

test("articleJsonLd omits rather than invents dateModified and image", () => {
  const json = articleJsonLd({
    title: "Post",
    slug: "post",
    publishedAt: "2026-12-01T09:00:00.000Z",
  });
  expect(json).not.toHaveProperty("dateModified");
  // Placeholder covers ship on every post today (docs/14 item 3).
  expect(json).not.toHaveProperty("image");
});

// ── Event (docs/09) ─────────────────────────────────────────────────────────

test("eventJsonLd emits name, startDate, location, eventStatus and url", () => {
  const json = eventJsonLd({
    title: "Keep Fit Lagos",
    slug: "keep-fit-lagos-december",
    startDate: "2026-12-08T10:00:00.000Z",
    endDate: "2026-12-08T12:00:00.000Z",
    venue: "Mobolaji Johnson Arena",
    address: "Onikan, Lagos",
    summary: "Free monthly outdoor workout.",
  });
  expect(json["@type"]).toBe("Event");
  expect(json.name).toBe("Keep Fit Lagos");
  expect(json.startDate).toBe("2026-12-08T11:00:00+01:00");
  expect(json.endDate).toBe("2026-12-08T13:00:00+01:00");
  expect(json.eventStatus).toBe("https://schema.org/EventScheduled");
  expect(json.url).toBe(`${SITE_URL}/events/keep-fit-lagos-december`);
  expect(json.location).toEqual({
    "@type": "Place",
    name: "Mobolaji Johnson Arena",
    address: { "@type": "PostalAddress", streetAddress: "Onikan, Lagos" },
  });
  expect((json.organizer as Record<string, unknown>).name).toBe(SITE_NAME);
});

test("eventJsonLd leaves out location when there is no venue or address", () => {
  const json = eventJsonLd({
    title: "Event with no venue yet",
    slug: "no-venue",
    startDate: "2026-12-08T10:00:00Z",
  });
  expect(json).not.toHaveProperty("location");
  // The CMS has no field for attendance mode — do not guess one.
  expect(json).not.toHaveProperty("eventAttendanceMode");
  expect(json.startDate).toBe("2026-12-08T11:00:00+01:00");
});

// ── Breadcrumbs (docs/06, docs/09) ──────────────────────────────────────────

test("breadcrumbTrail starts at Home and ends at the current page", () => {
  expect(breadcrumbTrail("/news/my-post", "My post")).toEqual([
    { name: "Home", path: "/" },
    { name: "News", path: "/news" },
    { name: "My post", path: "/news/my-post" },
  ]);

  expect(breadcrumbTrail("/about", "About")).toEqual([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]);

  expect(breadcrumbTrail("/get-involved/youth", "Youth registration")).toEqual([
    { name: "Home", path: "/" },
    { name: "Get involved", path: "/get-involved" },
    { name: "Youth registration", path: "/get-involved/youth" },
  ]);
});

test("breadcrumb labels match the nav labels in SiteHeader", () => {
  const header = read(path.join(SRC, "components", "layout", "SiteHeader.tsx"));
  for (const [route, label] of Object.entries(ROUTE_LABELS)) {
    if (route === "/") continue;
    if (!header.includes(`"${route}"`)) continue;
    expect(
      header.includes(`label: "${label}"`),
      `SiteHeader label for ${route} is not "${label}"`,
    ).toBe(true);
  }
});

test("breadcrumbJsonLd numbers crumbs from 1 with absolute URLs", () => {
  const json = breadcrumbJsonLd(breadcrumbTrail("/news/my-post", "My post"));
  expect(json["@type"]).toBe("BreadcrumbList");
  const items = json.itemListElement as Array<Record<string, unknown>>;
  expect(items.map((i) => i.position)).toEqual([1, 2, 3]);
  expect(items.map((i) => i.name)).toEqual(["Home", "News", "My post"]);
  expect(items[0]!.item).toBe(`${SITE_URL}/`);
  expect(items[2]!.item).toBe(`${SITE_URL}/news/my-post`);
});

test("every publishable inner page renders Breadcrumbs", () => {
  const siteDir = path.join(SRC, "app", "(site)");
  const pages = walk(siteDir, [".tsx"]).filter(
    (f) => path.basename(f) === "page.tsx",
  );
  expect(pages.length, "route walk found no pages").toBeGreaterThan(15);

  const offenders: string[] = [];
  for (const page of pages) {
    const rel = path.relative(siteDir, page);
    const segments = rel.split(path.sep);
    if (segments.length === 1) continue; // home — a single crumb is meaningless
    if (segments.includes("achievements")) continue; // noindex, robots-disallowed
    if (!read(page).includes("<Breadcrumbs")) offenders.push(rel);
  }
  expect(
    offenders,
    `Add <Breadcrumbs path="…" name="…" /> to: ${offenders.join(", ")}`,
  ).toEqual([]);
});

// ── robots.txt (docs/09, HANDOFF Phase 5) ───────────────────────────────────

function asRules(rules: ReturnType<typeof robots>["rules"]) {
  return Array.isArray(rules) ? rules : [rules];
}

test("robots.txt allows the site and keeps unlisted/admin routes out", () => {
  const out = robots();
  expect(out.sitemap).toBe(`${SITE_URL}/sitemap.xml`);

  const [rule] = asRules(out.rules);
  expect(rule!.userAgent).toBe("*");
  expect(rule!.allow).toBe("/");
  expect(rule!.disallow).toEqual(["/achievements", "/studio", "/api/"]);
});

test("robots.txt disallows everything when ROBOTS_NOINDEX=1", () => {
  const previous = process.env.ROBOTS_NOINDEX;
  process.env.ROBOTS_NOINDEX = "1";
  try {
    const [rule] = asRules(robots().rules);
    expect(rule!.disallow).toBe("/");
    expect(rule!.allow).toBeUndefined();
    expect(robots().sitemap).toBeUndefined();
  } finally {
    if (previous === undefined) delete process.env.ROBOTS_NOINDEX;
    else process.env.ROBOTS_NOINDEX = previous;
  }
});

// ── sitemap.xml (docs/09, HANDOFF Phase 5) ──────────────────────────────────

test("sitemap.xml lists every publishable route and nothing noindexed", async () => {
  const entries = await sitemap();
  const urls = entries.map((e) => e.url);

  const required = [
    "/",
    "/about",
    "/vision",
    "/initiatives",
    "/news",
    "/events",
    "/gallery",
    "/get-involved",
    "/get-involved/youth",
    "/get-involved/volunteer",
    "/contact",
    "/terms",
    "/privacy",
    "/cookies",
  ];
  for (const route of required) {
    expect(urls, `missing ${route}`).toContain(`${SITE_URL}${route}`);
  }

  // A24 §5 fallback initiatives are real, reachable pages.
  for (const fallback of FALLBACK_INITIATIVES) {
    expect(urls).toContain(`${SITE_URL}/initiatives/${fallback.slug}`);
  }

  // Sourced press fallbacks are real, reachable pages too.
  for (const fallback of FALLBACK_POSTS) {
    expect(urls).toContain(`${SITE_URL}/news/${fallback.slug}`);
  }

  for (const banned of ["/achievements", "/studio", "/api/", "/robots.txt", "/sitemap.xml"]) {
    expect(
      urls.some((u) => u.includes(banned)),
      `${banned} must not be in the sitemap`,
    ).toBe(false);
  }

  expect(new Set(urls).size, "duplicate URLs in the sitemap").toBe(urls.length);

  // Every entry carries an absolute URL on the canonical origin.
  for (const entry of entries) expect(entry.url.startsWith(`${SITE_URL}/`)).toBe(true);
});
