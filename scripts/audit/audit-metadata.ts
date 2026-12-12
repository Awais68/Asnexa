#!/usr/bin/env npx tsx
/**
 * Metadata audit: title/description length, duplicates, missing canonical,
 * missing OG, meta robots, HTTP status.
 *
 * Usage:
 *   npx tsx scripts/audit/audit-metadata.ts               # default: http://localhost:3000
 *   npx tsx scripts/audit/audit-metadata.ts https://...    # custom origin
 *
 * Outputs CSV to stdout.
 */

import { JSDOM } from "jsdom";

const BASE = (process.argv[2] || "http://localhost:3000").replace(/\/+$/, "");

// Collect routes from the sitemap module
const sitemapMod = await import("../../src/app/sitemap.ts");
const sitemapEntries = sitemapMod.default() as { url: string }[];
const paths = sitemapEntries.map((e) => {
  try { return new URL(e.url).pathname; } catch { return e.url; }
});

// Also check known draft/noindex pages
const extraPaths = ["/privacy", "/terms", "/design-system"];
const allPaths = [...new Set([...paths, ...extraPaths])];

type Row = {
  path: string;
  status: number;
  title: string;
  titleLen: number;
  description: string;
  descLen: number;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  robots: string;
};

const rows: Row[] = [];

for (const path of allPaths) {
  try {
    const res = await fetch(`${BASE}${path}`, {
      headers: { "User-Agent": "audit-metadata/1.0" },
      signal: AbortSignal.timeout(15000),
      redirect: "follow",
    });
    const html = await res.text();
    const dom = new JSDOM(html);
    const doc = dom.window.document;

    const title = doc.querySelector("title")?.textContent?.trim() ?? "";
    const metaDesc = doc.querySelector('meta[name="description"]')?.getAttribute("content") ?? "";
    const canonical = doc.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? "";
    const ogTitle = doc.querySelector('meta[property="og:title"]')?.getAttribute("content") ?? "";
    const ogDesc = doc.querySelector('meta[property="og:description"]')?.getAttribute("content") ?? "";
    const ogImage = doc.querySelector('meta[property="og:image"]')?.getAttribute("content") ?? "";
    const robots = doc.querySelector('meta[name="robots"]')?.getAttribute("content") ?? "";

    rows.push({
      path,
      status: res.status,
      title,
      titleLen: title.length,
      description: metaDesc,
      descLen: metaDesc.length,
      canonical,
      ogTitle,
      ogDescription: ogDesc,
      ogImage: ogImage ? "yes" : "",
      robots,
    });
  } catch (err) {
    rows.push({
      path,
      status: 0,
      title: `ERROR: ${err instanceof Error ? err.message : err}`,
      titleLen: 0,
      description: "",
      descLen: 0,
      canonical: "",
      ogTitle: "",
      ogDescription: "",
      ogImage: "",
      robots: "",
    });
  }
}

// Print CSV
const headers = ["path", "status", "title", "titleLen", "description", "descLen", "canonical", "ogTitle", "ogDescription", "ogImage", "robots"];
const esc = (v: string | number) => {
  const s = String(v);
  return s.includes(",") || s.includes('"') || s.includes("\n") ? `"${s.replace(/"/g, '""')}"` : s;
};

console.log(headers.join(","));
for (const r of rows) {
  console.log(headers.map((h) => esc(r[h as keyof Row])).join(","));
}

// Summary
const dupeTitle = new Map<string, string[]>();
for (const r of rows) {
  if (!r.title) continue;
  const key = r.title.toLowerCase();
  if (!dupeTitle.has(key)) dupeTitle.set(key, []);
  dupeTitle.get(key)!.push(r.path);
}
const dupes = [...dupeTitle.entries()].filter(([, paths]) => paths.length > 1);

console.error("\n--- Summary ---");
console.error(`Total pages: ${rows.length}`);
console.error(`Titles > 60 chars: ${rows.filter((r) => r.titleLen > 60).length}`);
console.error(`Descriptions > 160 chars: ${rows.filter((r) => r.descLen > 160).length}`);
console.error(`Missing description: ${rows.filter((r) => !r.description).length}`);
console.error(`Missing canonical: ${rows.filter((r) => !r.canonical).length}`);
console.error(`Missing OG image: ${rows.filter((r) => !r.ogImage).length}`);
console.error(`Non-200 status: ${rows.filter((r) => r.status !== 200).length}`);
if (dupes.length) {
  console.error(`Duplicate titles:`);
  for (const [title, paths] of dupes) console.error(`  "${title}" → ${paths.join(", ")}`);
}
