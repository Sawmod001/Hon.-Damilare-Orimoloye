/**
 * A26 hero image build check.
 *
 *   - Warn if the hero image is narrower than 2000 px (A25 wants >=2400 px
 *     originals for a full-height hero).
 *   - FAIL the production build if it is narrower than 1200 px, unless
 *     ALLOW_TODO=1 (preview builds run with interim images on purpose —
 *     the same gate TodoPlaceholder uses).
 *   - Fail if the file is missing at all (the hero would render broken).
 *   - Warn if the file is heavier than 200 KB (A25 mobile budget).
 *
 * The file checked is the bundled fallback the hero serves when the CMS has
 * no heroImage yet. Override with HERO_IMAGE_PATH (relative to web/).
 *
 * Usage: node scripts/hero-image-check.mjs   (wired into `pnpm run build`)
 */
import fs from "node:fs";
import path from "node:path";

const file = process.argv[2] ?? process.env.HERO_IMAGE_PATH ??
  "public/images/client-supplied/pic-2-studio.jpg";
const abs = path.resolve(file);

/** Read pixel dimensions from PNG / JPEG / WebP / AVIF headers. */
function readSize(buf) {
  if (buf.length < 24) return null;
  // PNG
  if (buf.readUInt32BE(0) === 0x89504e47) {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20), format: "png" };
  }
  // JPEG: walk markers to a SOF0/1/2 segment
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xff) { i++; continue; }
      const marker = buf[i + 1];
      if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
        i += 2; continue;
      }
      const len = buf.readUInt16BE(i + 2);
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 &&
          marker !== 0xc8 && marker !== 0xcc) {
        return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7), format: "jpeg" };
      }
      i += 2 + len;
    }
    return null;
  }
  // WebP
  if (buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") {
    const fourcc = buf.toString("ascii", 12, 16);
    if (fourcc === "VP8X") return { width: 1 + buf.readUIntLE(24, 3), height: 1 + buf.readUIntLE(27, 3), format: "webp" };
    if (fourcc === "VP8 ") return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff, format: "webp" };
    if (fourcc === "VP8L") {
      const b = buf.readUInt32LE(21);
      return { width: 1 + (b & 0x3fff), height: 1 + ((b >> 14) & 0x3fff), format: "webp" };
    }
    return null;
  }
  // AVIF / HEIF (ISO BMFF): 'ftyp' box, then 'ispe' box holds width/height
  if (buf.toString("ascii", 4, 8) === "ftyp") {
    const ispe = buf.indexOf(Buffer.from("ispe"));
    if (ispe !== -1) {
      return { width: buf.readUInt32BE(ispe + 4), height: buf.readUInt32BE(ispe + 8), format: "avif" };
    }
    return null;
  }
  return null;
}

if (!fs.existsSync(abs)) {
  console.error(
    `[hero-image] FAIL: hero image not found: ${file}\n` +
    `  Restore it, or point HERO_IMAGE_PATH at the hero image the site should serve.`
  );
  process.exit(1);
}

const buf = fs.readFileSync(abs);
const size = readSize(buf);
if (!size) {
  console.error(`[hero-image] FAIL: could not read image dimensions of ${file}`);
  process.exit(1);
}

const kb = buf.length / 1024;
const lines = [`[hero-image] ${file}: ${size.width}x${size.height} ${size.format}, ${kb.toFixed(1)} KB`];
let failed = false;

if (size.width < 1200) {
  if (process.env.ALLOW_TODO === "1") {
    lines.push(
      `  WARN: ${size.width}px wide (< 1200px). Preview build allowed because ` +
      `ALLOW_TODO=1, but a production build FAILS at this width (A26). ` +
      `Request the original >=2400px portrait from the client.`
    );
  } else {
    lines.push(
      `  FAIL: ${size.width}px wide (< 1200px) and ALLOW_TODO is not set. ` +
      `A26: production fails below 1200px. Ship the original portrait ` +
      `(>=2400px on the long side) or run preview with ALLOW_TODO=1.`
    );
    failed = true;
  }
} else if (size.width < 2000) {
  lines.push(
    `  WARN: ${size.width}px wide (< 2000px). Works, but A25 wants a ` +
    `>=2400px original for the full-height hero — ask for the original file.`
  );
}

if (kb > 200) {
  lines.push(`  WARN: ${kb.toFixed(1)} KB exceeds the A25 mobile budget of 200 KB — convert to AVIF.`);
}

console.log(lines.join("\n"));
process.exit(failed ? 1 : 0);
