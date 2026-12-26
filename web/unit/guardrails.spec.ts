/**
 * Guardrail unit tests — the AGENTS.md hard rules, checked mechanically.
 * Pure Node: reads the repo, never launches a browser.
 *
 * Rules covered:
 *   3  tokens only — no hard-coded colours outside styles/tokens.css
 *   3  no 100vw, no overflow-x:hidden on html/body
 *   7  no campaign / vote / ballot language (docs/12)
 *   9  required npm scripts exist (dev/build/start/lint/typecheck/test/e2e)
 *  15  every served image is logged in data/image-licences*.csv; the
 *      DO-NOT-PUBLISH graphic and the 200 px hero-pic are never referenced
 *   A04 two font families only
 */

import { test, expect } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const WEB = path.resolve(__dirname, "..");
const ROOT = path.resolve(WEB, "..");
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
/** Strip CSS comments so documented hex values in prose do not fail the test. */
const stripCssComments = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, "");

// ── Rule 3: tokens only ──────────────────────────────────────────────────────

test("no hard-coded colours outside styles/tokens.css", () => {
  const files = walk(SRC, [".css"]).filter(
    (f) => path.basename(f) !== "tokens.css",
  );
  const hex = /#[0-9a-fA-F]{3,8}\b/;
  const fn = /\b(rgba?|hsla?)\(/;
  const offenders: string[] = [];
  for (const file of files) {
    const css = stripCssComments(read(file));
    const hits = css
      .split("\n")
      .map((line, i) => ({ line, i }))
      .filter(({ line }) => hex.test(line) || fn.test(line));
    if (hits.length) {
      offenders.push(
        `${path.relative(ROOT, file)}: ${hits.map((h) => h.i + 1).join(", ")}`,
      );
    }
  }
  expect(
    offenders,
    `Add a token in styles/tokens.css first (AGENTS rule 3):\n${offenders.join("\n")}`,
  ).toEqual([]);
});

test("no 100vw and no overflow-x:hidden on html/body", () => {
  const files = walk(SRC, [".css"]);
  const offenders: string[] = [];
  for (const file of files) {
    const css = stripCssComments(read(file));
    if (/100vw/.test(css)) offenders.push(`${path.relative(ROOT, file)}: 100vw`);
    if (/(^|[}\s,])(html|body)[^{]*\{[^}]*overflow-x:\s*hidden/s.test(css)) {
      offenders.push(`${path.relative(ROOT, file)}: overflow-x hidden on html/body`);
    }
  }
  expect(offenders, offenders.join("\n")).toEqual([]);
});

// ── Rule 7: no campaign language (docs/12) ──────────────────────────────────

test("no vote, ballot, election or campaign wording in app source", () => {
  const files = walk(SRC, [".ts", ".tsx"]);
  const forbidden = /\b(votes?|ballots?|elections?|campaigns?|candidacy)\b/i;
  const offenders: string[] = [];
  for (const file of files) {
    read(file)
      .split("\n")
      .forEach((line, i) => {
        if (forbidden.test(line)) {
          offenders.push(`${path.relative(ROOT, file)}:${i + 1}: ${line.trim()}`);
        }
      });
  }
  expect(offenders, offenders.join("\n")).toEqual([]);
});

// ── Rule 9: required scripts ────────────────────────────────────────────────

test("package.json exposes every script AGENTS requires", () => {
  const pkg = JSON.parse(read(path.join(WEB, "package.json")));
  for (const script of ["dev", "build", "start", "lint", "typecheck", "test", "e2e"]) {
    expect(pkg.scripts[script], `missing script: ${script}`).toBeTruthy();
  }
});

// ── Rule 15 / A26: image inventory ──────────────────────────────────────────

test("every served image is logged in data/image-licences*.csv", () => {
  const imageDir = path.join(WEB, "public", "images");
  const served = walk(imageDir, [".jpg", ".jpeg", ".png", ".webp", ".avif"]).map(
    (f) => path.basename(f),
  );
  expect(served.length, "expected the interim images to be present").toBeGreaterThan(0);

  const logged = ["image-licences.csv", "image-licences-addendum.csv"]
    .map((f) => path.join(ROOT, "data", f))
    .filter((f) => fs.existsSync(f))
    .flatMap((f) => read(f).split("\n"));

  for (const file of served) {
    expect(
      logged.some((line) => line.includes(file)),
      `${file} is served but not logged in data/image-licences*.csv (AGENTS rule 15)`,
    ).toBe(true);
  }
});

test("never-served images are not referenced anywhere in the app", () => {
  const files = [
    ...walk(SRC, [".ts", ".tsx", ".css"]),
    ...walk(path.join(WEB, "public"), [".html", ".txt", ".json"]),
    path.join(WEB, "next.config.ts"),
    path.join(WEB, "package.json"),
  ];
  const banned = ["lagos-story-congratulation-graphic", "hero-pic.jpg"];
  const offenders: string[] = [];
  for (const file of files) {
    if (!fs.existsSync(file)) continue;
    const content = read(file);
    for (const name of banned) {
      if (content.includes(name)) {
        offenders.push(`${path.relative(ROOT, file)} references ${name}`);
      }
    }
  }
  expect(offenders, offenders.join("\n")).toEqual([]);
});

// ── A04: two font families only ─────────────────────────────────────────────

test("tokens define exactly two font families", () => {
  const css = read(path.join(SRC, "styles", "tokens.css"));
  const stacks = [...css.matchAll(/--font-[a-z]+:\s*([^;]+);/g)].map((m) => m[1] ?? "");
  expect(stacks.length).toBeGreaterThanOrEqual(2);
  const families = new Set(
    stacks.map((s) => (s.split(",")[0] ?? "").trim().replace(/^"|"$/g, "")),
  );
  expect(
    [...families],
    "A04: two families only — serif small-caps display + one sans",
  ).toEqual(["Fraunces", "Plus Jakarta Sans"]);
});

// ── Tokens stay in sync with the build pack copy ────────────────────────────

test("root styles/tokens.css defines every token the app defines", () => {
  const app = read(path.join(SRC, "styles", "tokens.css"));
  const root = read(path.join(ROOT, "styles", "tokens.css"));
  const names = (css: string) =>
    new Set([...css.matchAll(/(--[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
  const appNames = names(app);
  const rootNames = names(root);
  const missing = [...appNames].filter((n) => !rootNames.has(n));
  expect(missing, `root styles/tokens.css is missing: ${missing.join(", ")}`).toEqual([]);
});
