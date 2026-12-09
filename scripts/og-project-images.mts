// Writes public/images/og/projects/<slug>.jpg: a 1200×630 JPEG share card
// for every project whose cover image lives in public/, and
// public/images/og/services/<slug>.jpg for every service cover listed in
// src/pf/data/service-share-images.ts. Run after adding or changing a cover:
//
//   npm run og:projects
//
// Why: project pages used the raw cover as og:image — PNG screenshots of up
// to 2.7 MB at 1920×900 — while the tags declared 1200×630. Several social
// crawlers drop images that large, and the declared size was wrong. The page
// (app/projects/[slug]/page.tsx) points og:image at these files instead.
import { existsSync, mkdirSync } from "node:fs";
import sharp from "sharp";
import { projects } from "../src/pf/data/projects.ts";
import { SERVICE_COVERS, serviceShareImagePath } from "../src/pf/data/service-share-images.ts";

const OUT = "public/images/og/projects";
mkdirSync(OUT, { recursive: true });

/** Mirrors projectImageSrc() in src/pf/lib/utils.ts, as a public/ file path. */
function localPath(image: string): string | null {
  if (/^(https?:)?\/\//.test(image)) return null;
  return image.startsWith("/") ? `public${image}` : `public/images/projects/${image}`;
}

let written = 0;
for (const p of projects) {
  const cover = p.images?.[0];
  if (!cover) continue;
  const src = localPath(cover);
  if (!src) continue;
  if (!existsSync(src)) throw new Error(`${p.slug}: cover not found at ${src}`);
  // Screenshots: keep the top (nav + hero) when trimming to 1.91:1.
  await sharp(src)
    .resize(1200, 630, { fit: "cover", position: "top" })
    .flatten({ background: "#0b0b12" })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(`${OUT}/${p.slug}.jpg`);
  written++;
}
console.log(`wrote ${written} share images to ${OUT}`);

let services = 0;
for (const [slug, cover] of Object.entries(SERVICE_COVERS)) {
  const src = `public${cover.src}`;
  if (!existsSync(src)) throw new Error(`service ${slug}: cover not found at ${src}`);
  const out = `public${serviceShareImagePath(slug)}`;
  mkdirSync(out.slice(0, out.lastIndexOf("/")), { recursive: true });
  // Covers lead with their headline; keep the top when trimming to 1.91:1.
  await sharp(src)
    .resize(1200, 630, { fit: "cover", position: "top" })
    .flatten({ background: "#0b0b12" })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(out);
  services++;
}
console.log(`wrote ${services} service share images to public/images/og/services`);
