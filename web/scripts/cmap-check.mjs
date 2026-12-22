/**
 * Read codepoint coverage straight from WOFF2 files (cmap table) and detect
 * a real small-caps feature (GSUB 'smcp'). Decisive answer to "does this
 * face really contain ẹ ọ ṣ?" (docs/A04), independent of browser fallback
 * behaviour — Google's unicode-range headers over-claim coverage.
 *
 * WOFF2: header + table directory, then one brotli stream of table data
 * (glyf/loca are transformed; cmap/GSUB are not).
 *
 * Usage:
 *   node scripts/cmap-check.mjs <file.woff2> <U+XXXX ...>   CLI
 *   import { analyzeWoff2 } from "./cmap-check.mjs"         module
 */
import fs from "node:fs";
import { brotliDecompressSync } from "node:zlib";

// Known table tags, index = flags & 0x3f (63 = custom tag follows)
const TAGS = ["cmap","head","hhea","hmtx","maxp","name","OS/2","post","cvt ","fpgm",
  "glyf","loca","prep","CFF ","VORG","EBDT","EBLC","gasp","hdmx","kern","LTSH",
  "PCLT","VDMX","vhea","vmtx","BASE","GDEF","GPOS","GSUB","EBSC","JSTF","MATH",
  "CBDT","CBLC","COLR","CPAL","SVG ","sbix","acnt","avar","bdat","bloc","bsln",
  "cvar","fdsc","feat","fmtx","fvar","gvar","hsty","lcar","morx","opbd","prop",
  "trak","Zapf","Silf","Glat","Gloc","Feat","Sill"];

function readUBase128(b, off) {
  let value = 0;
  for (let i = 0; i < 5; i++) {
    const byte = b[off.i++];
    value = (value << 7) | (byte & 0x7f);
    if ((byte & 0x80) === 0) break;
  }
  return value;
}

function extractTables(buf) {
  if (buf.toString("ascii", 0, 4) !== "wOF2") throw new Error("not a woff2 file");
  const numTables = buf.readUInt16BE(12);
  const off = { i: 48 }; // after WOFF2 header
  const tables = [];
  for (let t = 0; t < numTables; t++) {
    const flags = buf[off.i++];
    const idx = flags & 0x3f;
    const transformVersion = (flags >> 6) & 0x3;
    let tag;
    if (idx === 0x3f) {
      tag = buf.toString("ascii", off.i, off.i + 4);
      off.i += 4;
    } else tag = TAGS[idx];
    const origLength = readUBase128(buf, off);
    let transformLength = origLength;
    // transformLength field present when transform version != 0, and always
    // for glyf/loca (their version 0 still denotes the transformed form).
    const isGlyfLoca = tag === "glyf" || tag === "loca";
    if (transformVersion !== 0 || isGlyfLoca) transformLength = readUBase128(buf, off);
    tables.push({
      tag,
      origLength,
      transformLength,
      transformed: transformVersion !== 0 || isGlyfLoca,
    });
  }

  // totalCompressedSize lives at header offset 20 (16 is totalSfntSize).
  const totalCompressed = buf.readUInt32BE(20);
  const data = brotliDecompressSync(buf.subarray(off.i, off.i + totalCompressed));

  const out = {};
  let p = 0;
  for (const t of tables) {
    const len = t.transformed ? t.transformLength : t.origLength;
    out[t.tag] = data.subarray(p, p + len);
    p += len;
  }
  return out;
}

function covered(format, cp, view) {
  if (format === 4) {
    const segCountX2 = view.readUInt16BE(6);
    const segCount = segCountX2 / 2;
    const endO = 14;
    const startO = endO + segCountX2 + 2;
    const deltaO = startO + segCountX2;
    const rangeO = deltaO + segCountX2;
    for (let s = 0; s < segCount; s++) {
      const end = view.readUInt16BE(endO + s * 2);
      const start = view.readUInt16BE(startO + s * 2);
      if (cp > end) continue;
      if (cp < start) return false;
      const delta = view.readInt16BE(deltaO + s * 2);
      const rangeOffset = view.readUInt16BE(rangeO + s * 2);
      if (rangeOffset === 0) return ((cp + delta) & 0xffff) !== 0;
      const giAddr = rangeO + s * 2 + rangeOffset + (cp - start) * 2;
      if (giAddr + 1 >= view.length) return false;
      const glyphId = view.readUInt16BE(giAddr);
      return glyphId !== 0 && ((glyphId + delta) & 0xffff) !== 0;
    }
    return false;
  }
  if (format === 12) {
    const nGroups = view.readUInt32BE(12);
    for (let g = 0; g < nGroups; g++) {
      const base = 16 + g * 12;
      const start = view.readUInt32BE(base);
      const end = view.readUInt32BE(base + 4);
      if (cp >= start && cp <= end) return true;
    }
    return false;
  }
  if (format === 6) {
    const first = view.readUInt16BE(6);
    const count = view.readUInt16BE(8);
    return cp >= first && cp < first + count;
  }
  if (format === 0) return cp < 256 && view[cp + 6] !== 0;
  return null; // unsupported format
}

/**
 * @param {Buffer} buf woff2 file bytes
 * @param {number[]} codepoints codepoints to test
 * @returns {{ coverage: Record<string, boolean>, hasSmcp: boolean, hasCmap: boolean }}
 */
export function analyzeWoff2(buf, codepoints) {
  const tables = extractTables(buf);
  const cmap = tables.cmap;
  const coverage = {};
  if (!cmap) return { coverage: Object.fromEntries(codepoints.map((c) => [c, false])), hasSmcp: false, hasCmap: false };

  const numEnc = cmap.readUInt16BE(2);
  const subtables = [];
  for (let e = 0; e < numEnc; e++) {
    const base = 4 + e * 8;
    subtables.push({
      platform: cmap.readUInt16BE(base),
      encoding: cmap.readUInt16BE(base + 2),
      offset: cmap.readUInt32BE(base + 4),
    });
  }
  for (const cp of codepoints) {
    let ok = false;
    for (const st of subtables) {
      const fmt = cmap.readUInt16BE(st.offset);
      if (covered(fmt, cp, cmap.subarray(st.offset)) === true) { ok = true; break; }
    }
    coverage[cp] = ok;
  }
  // small-caps feature: the GSUB table contains the ASCII tag 'smcp'
  const gsub = tables.GSUB;
  const hasSmcp = !!gsub && Buffer.from(gsub).includes(Buffer.from("smcp"));
  return { coverage, hasSmcp, hasCmap: true };
}

// ── CLI ────────────────────────────────────────────────────────────────────
import { pathToFileURL } from "node:url";
const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) {
  const [file, ...codepoints] = process.argv.slice(2);
  if (!file) {
    console.error("usage: node scripts/cmap-check.mjs <file.woff2> <U+XXXX ...>");
    process.exit(1);
  }
  const cps = codepoints.map((s) => parseInt(s.replace(/^U\+/i, ""), 16));
  const { coverage, hasSmcp } = analyzeWoff2(fs.readFileSync(file), cps);
  const result = {};
  for (const cp of cps) {
    const key = `U+${cp.toString(16).toUpperCase().padStart(4, "0")} ${String.fromCodePoint(cp)}`;
    result[key] = coverage[cp] ? "COVERED" : "NOT COVERED";
  }
  result["GSUB smcp (true small caps)"] = hasSmcp ? "present" : "absent";
  console.log(`${file}`);
  console.log(JSON.stringify(result, null, 1));
}
