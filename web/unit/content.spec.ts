/**
 * Content unit tests — the copy bible (docs/A24) and the source register
 * (data/sources-addendum.csv) must stay in sync with what ships.
 * Pure Node: reads files, never launches a browser.
 */

import { test, expect } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { FALLBACK_INITIATIVES } from "../src/lib/initiative-fallback";
import { FALLBACK_POSTS } from "../src/lib/news-fallback";

const WEB = path.resolve(__dirname, "..");
const ROOT = path.resolve(WEB, "..");
const read = (p: string) => fs.readFileSync(p, "utf8");

/** Minimal RFC-4180 CSV parser (quoted fields with embedded commas). */
function parseCsv(text: string): Record<string, string>[] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n") { row.push(field); rows.push(row); row = []; field = ""; }
    else if (c !== "\r") field += c;
  }
  if (field.length || row.length) { row.push(field); rows.push(row); }
  const nonEmpty = rows.filter((r) => r.some((c) => c.trim() !== ""));
  const header = nonEmpty[0] ?? [];
  return nonEmpty
    .slice(1)
    .map((r) => Object.fromEntries(header.map((h, i) => [h, r[i] ?? ""])));
}

const SOURCES = parseCsv(read(path.join(ROOT, "data", "sources-addendum.csv")));
const SOURCE_IDS = new Set(SOURCES.map((s) => s.id));
const SOURCE_URLS = new Set(SOURCES.map((s) => s.url));

function expectSource(id: string, url: string | undefined, where: string) {
  expect(SOURCE_IDS.has(id), `${where}: unknown source id ${id}`).toBe(true);
  if (url) {
    const row = SOURCES.find((s) => s.id === id);
    expect(
      row?.url,
      `${where}: ${id} url does not match data/sources-addendum.csv`,
    ).toBe(url);
  }
}

// ── Home: press links (A24 §2.8) ────────────────────────────────────────────

test("every In-the-news press link matches the source register", () => {
  const src = read(
    path.join(WEB, "src", "components", "sections", "InTheNewsSection.tsx"),
  );
  const pairs = [
    ...src.matchAll(/id: "(S\d+)"[\s\S]*?url: "(https:[^"]+)"/g),
  ].map((m) => ({ id: m[1], url: m[2] }));
  expect(pairs.length, "expected press links to parse").toBeGreaterThanOrEqual(8);
  for (const p of pairs) expectSource(p.id ?? "", p.url, "InTheNewsSection");
});

// ── Home: highlights ledger (A24 §2.6) ──────────────────────────────────────

test("every highlight fallback source URL exists in the source register", () => {
  const src = read(
    path.join(WEB, "src", "components", "sections", "HighlightsSection.tsx"),
  );
  const urls = [...src.matchAll(/sourceUrl:\s*\n?\s*"([^"]+)"/g)].map((m) => m[1]);
  expect(urls.length).toBeGreaterThanOrEqual(4);
  for (const url of urls) {
    expect(
      SOURCE_URLS.has(url),
      `HighlightsSection: url not in data/sources-addendum.csv: ${url}`,
    ).toBe(true);
  }
});

// ── About: leadership timeline (A24 §3) ─────────────────────────────────────

test("every About timeline source matches the source register", () => {
  const src = read(path.join(WEB, "src", "app", "(site)", "about", "page.tsx"));
  const pairs = [
    ...src.matchAll(/\{ id: "(S\d+)"(?:, href: "([^"]+)")? \}/g),
  ].map((m) => ({ id: m[1], url: m[2] }));
  expect(pairs.length, "expected timeline sources to parse").toBeGreaterThanOrEqual(8);
  for (const p of pairs) expectSource(p.id ?? "", p.url, "about timeline");
});

// ── Initiatives fallback (A24 §5) ───────────────────────────────────────────

test("initiative fallbacks are unique, sourced and within the summary budget", () => {
  const slugs = FALLBACK_INITIATIVES.map((i) => i.slug);
  expect(new Set(slugs).size).toBe(slugs.length);
  expect(slugs).toEqual([
    "keep-fit-lagos",
    "flag-football",
    "sports-fiesta",
    "supporting-local-football",
  ]);
  for (const item of FALLBACK_INITIATIVES) {
    expect(item.summary.length, `${item.slug} summary > 160 chars`).toBeLessThanOrEqual(160);
    expect(item.body.length, `${item.slug} has no body`).toBeGreaterThan(0);
    expect(item.sources.length, `${item.slug} has no sources`).toBeGreaterThan(0);
    for (const s of item.sources) expectSource(s.id, s.href, item.slug);
    // AGENTS rule 12: no delivery claims in fallback copy
    for (const p of item.body) {
      expect(
        /\b(completed|commissioned|delivered|inaugurated)\b/i.test(p),
        `${item.slug}: unsourced delivery claim`,
      ).toBe(false);
    }
  }
});

// ── News fallback (sourced press posts) ──────────────────────────────────────

const NEWS_CATEGORIES = ["Youth", "Sports", "Community", "Statements", "Media"];

test("news fallback posts are unique, sourced and within the copy budgets", () => {
  const slugs = FALLBACK_POSTS.map((p) => p.slug);
  expect(new Set(slugs).size, "duplicate news fallback slugs").toBe(slugs.length);
  expect(slugs).toEqual([
    "2025-sports-fiesta",
    "keep-fit-lagos-expansion",
    "flag-football-national-sports-festival",
    "showtime-flag-football-hailed",
    "keep-fit-lagos-one-year",
    "keep-fit-lagos-november",
    "ikorodu-city-visit",
    "support-for-lagos-clubs",
  ]);

  // The eight register entries this feature is allowed to use.
  const usedIds = FALLBACK_POSTS.flatMap((p) => p.sources.map((s) => s.id));
  expect([...usedIds].sort()).toEqual(
    ["S1", "S17", "S2", "S21", "S3", "S6", "S7", "S8"].sort(),
  );

  for (const post of FALLBACK_POSTS) {
    expect(
      NEWS_CATEGORIES,
      `${post.slug}: category outside the CMS post values`,
    ).toContain(post.category);

    // Dates are the register dates, written as ISO 8601 for Africa/Lagos.
    expect(
      post.publishedAt,
      `${post.slug}: publishedAt must be ISO 8601 with +01:00`,
    ).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\+01:00$/);

    expect(post.summary.length, `${post.slug} summary > 160 chars`).toBeLessThanOrEqual(160);
    expect(post.seoTitle.length, `${post.slug} seoTitle > 60 chars`).toBeLessThanOrEqual(60);
    expect(post.seoDescription.length, `${post.slug} seoDescription > 155 chars`).toBeLessThanOrEqual(155);
    expect(post.body.length, `${post.slug} needs 2-4 paragraphs`).toBeGreaterThanOrEqual(2);
    expect(post.body.length, `${post.slug} has too many paragraphs`).toBeLessThanOrEqual(4);

    expect(post.sources.length, `${post.slug} has no sources`).toBeGreaterThan(0);
    for (const s of post.sources) expectSource(s.id, s.href, post.slug);

    // Titles are the press headlines as published in the register — no
    // invented titles (AGENTS rule 1).
    const row = SOURCES.find((s) => s.id === post.sources[0]?.id);
    expect(post.title, `${post.slug}: title must match the register`).toBe(row?.title);

    const copy = [post.summary, post.seoTitle, post.seoDescription, ...post.body].join("\n");
    // AGENTS rule 12: no delivery claims in fallback copy
    expect(
      /\b(completed|commissioned|delivered|inaugurated)\b/i.test(copy),
      `${post.slug}: unsourced delivery claim`,
    ).toBe(false);
    // AGENTS rule 7 / docs/12: no political wording anywhere
    expect(
      /\b(votes?|ballots?|elections?|campaigns?|candidacy)\b/i.test(copy),
      `${post.slug}: political wording`,
    ).toBe(false);
    // AGENTS rule 13: no personal contact details in fallback copy
    expect(/\b\d{7,}\b/.test(copy), `${post.slug}: looks like a phone number`).toBe(false);
  }
});

// ── SEO metadata (A24 §11) ──────────────────────────────────────────────────

const SEO: { file: string[]; title: string; description: string }[] = [
  {
    file: ["src", "app", "(site)", "page.tsx"],
    title: "Damilare Orimoloye | Lagos Youth Leader and Sports Advocate",
    description:
      "Free fitness, grassroots sport and youth engagement in Lagos with Damilare Orimoloye. Join Keep Fit Lagos and get involved.",
  },
  {
    file: ["src", "app", "(site)", "about", "page.tsx"],
    title: "About Damilare Orimoloye | Sports Administrator, Lagos",
    description: "The story, roles and leadership journey of Damilare Orimoloye.",
  },
  {
    file: ["src", "app", "(site)", "vision", "page.tsx"],
    title: "Vision | Damilare Orimoloye",
    description:
      "Healthy communities, sport for young people and a voice for youth in Lagos.",
  },
  {
    file: ["src", "app", "(site)", "initiatives", "page.tsx"],
    title: "Initiatives | Damilare Orimoloye",
    description:
      "Keep Fit Lagos, flag football and sport programmes for young people in Lagos.",
  },
  {
    file: ["src", "app", "(site)", "get-involved", "page.tsx"],
    title: "Get Involved | Register or Volunteer in Lagos",
    description:
      "Register your interest or volunteer for free fitness, sports and youth events in Lagos.",
  },
  {
    file: ["src", "app", "(site)", "contact", "page.tsx"],
    title: "Contact and Press | Damilare Orimoloye",
    description:
      "Reach the office of Damilare Orimoloye for partnerships and media requests.",
  },
];

test("A24 §11 titles and descriptions ship verbatim", () => {
  for (const page of SEO) {
    const src = read(path.join(WEB, ...page.file));
    expect(src, `${page.file.join("/")}: title`).toContain(page.title);
    expect(src, `${page.file.join("/")}: description`).toContain(page.description);
  }
});

test("Keep Fit Lagos fallback ships the A24 §11 metadata", () => {
  const item = FALLBACK_INITIATIVES.find((i) => i.slug === "keep-fit-lagos");
  expect(item?.seoTitle).toBe("Keep Fit Lagos: Free Monthly Workouts in Lagos");
  expect(item?.seoDescription).toBe(
    "A free monthly fitness programme at Mobolaji Johnson Arena, convened with the Lagos State Sports Commission.",
  );
});
