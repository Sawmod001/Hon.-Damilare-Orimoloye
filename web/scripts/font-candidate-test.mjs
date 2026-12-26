/**
 * Test display-face candidates from docs/A04-typography-v3.md against the
 * Yoruba test string, using the real font files (not Google's unicode-range
 * headers, which over-claim coverage — see scripts/cmap-check.mjs).
 *
 * For each candidate:
 *   - download every subset woff2 Google serves
 *   - union cmap coverage of the Yoruba codepoints across subsets
 *   - detect a genuine small-caps feature (GSUB 'smcp') or an SC family
 *   - list available weights and total bytes
 *
 * Usage: node scripts/font-candidate-test.mjs
 */
import { analyzeWoff2 } from "./cmap-check.mjs";

const CANDIDATES = [
  // ── display (serif) ──
  "Cormorant SC",         // previous pick — control
  "Playfair Display",     // known Yoruba failure — control
  "Fraunces",             // SHIPPED display face — A04 alternative, warm editorial authority
  "Newsreader",           // editorial, optical sizes
  "Source Serif 4",       // sturdy, credible
  "Libre Caslon Display", // classic statesmanlike
  "EB Garamond",          // classic, smcp feature
  "Spectral",             // screen-first serif
  "Lora",                 // balanced brushed serif
  "Bodoni Moda",          // high-contrast luxury
  "Petrona",              // contemporary serif
  "Literata",             // reading serif
  "Instrument Serif",     // modern editorial display
  "Marcellus",            // roman inscriptional
  // ── body + UI (sans) ──
  "Public Sans",          // previous pick — control
  "Inter",                // neutral, superb readability
  "Inter Tight",          // closest to reference Satoshi — FAILS A04 budget (141.8 KB)
  "Plus Jakarta Sans",    // SHIPPED body/UI face — Yoruba-safe, in budget
  "Figtree",              // friendly geometric
  "Plus Jakarta Sans",    // modern, characterful
  "Source Sans 3",        // humanist, highly readable
  "Manrope",              // modern semi-geometric
  "Outfit",               // A04 alternative
  "Jost",                 // A04 alternative
  "IBM Plex Sans",        // institutional credibility
  "Geist",                // contemporary grotesque
  "Hanken Grotesk",       // warm grotesque
  "DM Sans",              // geometric, clean
];

// Yoruba test string (docs/A04): Ẹ kú àbọ̀ · Ọmọ Ìbàdàn · Ṣàngó · Ọlá · Adéwálé · Ọ̀rọ̀
// Ṣ U+1E62 and ṣ U+1E63 are the chars Playfair Display SC is missing.
const CPS = [0x1e62, 0x1e63, 0x1eb9, 0x1ecd, 0x1ecc, 0x1ece, 0x0300, 0x0301, 0x0303, 0x0041];

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
  "(KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

async function fetchCss(family) {
  const q = encodeURIComponent(family).replace(/%20/g, "+");
  for (const spec of ["", ":wght@400;500;600;700"]) {
    const res = await fetch(
      `https://fonts.googleapis.com/css2?family=${q}${spec}&display=swap`,
      { headers: { "User-Agent": UA } },
    );
    if (res.ok) return await res.text();
  }
  return null;
}

const rows = [];
for (const family of CANDIDATES) {
  const css = await fetchCss(family);
  if (!css) {
    rows.push({ family, result: "NOT ON GOOGLE FONTS (or no such weights)" });
    continue;
  }
  const urls = [...new Set([...css.matchAll(/url\((https:\/\/[^)]+\.woff2)\)/g)].map((m) => m[1]))];
  const weights = [...new Set([...css.matchAll(/font-weight:\s*([^;]+);/g)].map((m) => m[1].trim()))];
  const coverage = Object.fromEntries(CPS.map((c) => [c, false]));
  let hasSmcp = false;
  let bytes = 0;
  for (const u of urls) {
    const buf = Buffer.from(await (await fetch(u, { headers: { "User-Agent": UA } })).arrayBuffer());
    bytes += buf.length;
    const r = analyzeWoff2(buf, CPS);
    hasSmcp = hasSmcp || r.hasSmcp;
    for (const c of CPS) coverage[c] = coverage[c] || r.coverage[c];
  }
  const missing = CPS.filter((c) => !coverage[c]).map((c) => `U+${c.toString(16).toUpperCase()}`);
  rows.push({
    family,
    yoruba: missing.length === 0 ? "PASS" : `MISSING ${missing.join(" ")}`,
    smallCaps: hasSmcp ? "smcp feature" : family.includes(" SC") ? "SC family (by design)" : "none",
    weights,
    files: urls.length,
    kb: +(bytes / 1024).toFixed(1),
  });
}
console.log(JSON.stringify(rows, null, 1));
