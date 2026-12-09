import sharp from "sharp";
import { readdirSync, statSync } from "node:fs";
import path from "node:path";

// Usage: node montage.mjs "<srcFolder>" "<outPng>" [maxImages] [cols]
const [, , srcFolder, outPng, maxImagesArg, colsArg] = process.argv;
const maxImages = Number(maxImagesArg || 40);
const cols = Number(colsArg || 5);
const THUMB_W = 240;
const THUMB_H = 150;
const PAD = 6;
const LABEL_H = 16;

const exts = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);
let files = readdirSync(srcFolder)
  .filter((f) => exts.has(path.extname(f).toLowerCase()))
  .filter((f) => {
    try { return statSync(path.join(srcFolder, f)).size > 3000; } catch { return false; }
  })
  .sort();

files = files.slice(0, maxImages);
const rows = Math.ceil(files.length / cols);
const cellW = THUMB_W + PAD * 2;
const cellH = THUMB_H + LABEL_H + PAD * 2;
const W = cols * cellW;
const H = rows * cellH;

const composites = [];
for (let i = 0; i < files.length; i++) {
  const r = Math.floor(i / cols);
  const c = i % cols;
  const x = c * cellW + PAD;
  const y = r * cellH + PAD;
  try {
    const buf = await sharp(path.join(srcFolder, files[i]))
      .resize(THUMB_W, THUMB_H, { fit: "cover" })
      .jpeg({ quality: 70 })
      .toBuffer();
    composites.push({ input: buf, top: y, left: x });
  } catch (e) {
    // skip unreadable
  }
  // index label (white text on dark) via SVG
  const label = `#${i}`;
  const svg = Buffer.from(
    `<svg width="${THUMB_W}" height="${LABEL_H}"><rect width="100%" height="100%" fill="black"/><text x="3" y="12" font-family="monospace" font-size="12" fill="#5ff">${label}</text></svg>`
  );
  composites.push({ input: svg, top: y + THUMB_H, left: x });
}

await sharp({ create: { width: W, height: H, channels: 3, background: "#111" } })
  .composite(composites)
  .png()
  .toFile(outPng);

console.log(`Wrote ${outPng} (${files.length} imgs, ${W}x${H})`);
files.forEach((f, i) => console.log(`#${i}\t${f}`));
