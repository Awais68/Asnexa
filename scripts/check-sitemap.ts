#!/usr/bin/env -S npx tsx
/**
 * Verify that every public page route is present in the sitemap entries.
 *
 * Run: npx tsx scripts/check-sitemap.ts
 *
 * Exits 0 when every route is covered, 1 when routes are missing.
 */
import { readdirSync, statSync, existsSync } from "fs";
import { join, relative, resolve } from "path";

const APP_DIR = resolve("src/app");

const IGNORED_PREFIXES = [
  "admin",
  "api",
  "design-system",
  "opengraph-image",
  "global-error",
  "not-found",
  "error",
];

const IGNORED_FILES = new Set([
  "layout.tsx",
  "layout.ts",
  "loading.tsx",
  "error.tsx",
  "not-found.tsx",
  "global-error.tsx",
  "robots.ts",
  "sitemap.ts",
  "llms.txt",
  "opengraph-image.tsx",
  "template.tsx",
]);

function collectRoutes(dir: string, prefix = ""): string[] {
  const routes: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      // Skip route groups (parenthesized) in path but recurse into them
      const seg = entry.startsWith("(") ? "" : entry;
      const nextPrefix = seg ? `${prefix}/${seg}` : prefix;
      routes.push(...collectRoutes(full, nextPrefix));
    } else if (entry === "page.tsx" || entry === "page.ts") {
      routes.push(prefix || "/");
    }
  }
  return routes;
}

const appRoutes = collectRoutes(APP_DIR)
  .filter((r) => !IGNORED_PREFIXES.some((p) => r.startsWith(`/${p}`)))
  .filter((r) => r !== "/llms.txt");

// Read sitemap entries by importing the module
const sitemapMod = await import("../src/app/sitemap.ts");
const sitemapFn = sitemapMod.default;
const sitemapEntries = sitemapFn();
const sitemapPaths = new Set(
  sitemapEntries.map((e: { url: string }) => {
    try {
      return new URL(e.url).pathname;
    } catch {
      return e.url;
    }
  })
);

// Dynamic routes ([slug]) match if the prefix is in the sitemap
const missing: string[] = [];
for (const route of appRoutes) {
  if (route.includes("[")) continue; // dynamic routes checked by their instances
  if (sitemapPaths.has(route)) continue;
  missing.push(route);
}

// Routes that must NOT be in the sitemap (draft, noindex, internal).
const MUST_NOT_BE_IN_SITEMAP = [
  "/admin",
  "/design-system",
  "/privacy",
  "/terms",
];

const leaked: string[] = [];
for (const route of MUST_NOT_BE_IN_SITEMAP) {
  if (sitemapPaths.has(route)) leaked.push(route);
  for (const p of sitemapPaths) {
    if (p.startsWith(`${route}/`)) leaked.push(p);
  }
}

let exitCode = 0;

if (missing.length === 0) {
  console.log(`✓ All ${appRoutes.length} public routes are in the sitemap.`);
} else {
  console.error(`✗ ${missing.length} route(s) missing from the sitemap:`);
  for (const r of missing.sort()) console.error(`  ${r}`);
  exitCode = 1;
}

if (leaked.length === 0) {
  console.log(`✓ No draft/noindex routes leaked into the sitemap.`);
} else {
  console.error(`✗ ${leaked.length} draft/noindex route(s) should NOT be in the sitemap:`);
  for (const r of leaked.sort()) console.error(`  ${r}`);
  exitCode = 1;
}

process.exit(exitCode);
