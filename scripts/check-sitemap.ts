#!/usr/bin/env -S npx tsx
/**
 * Verify that eligible static pages are listed and excluded routes are absent.
 *
 * Run: npx tsx scripts/check-sitemap.ts
 *
 * Use the same INSIGHTS_ENABLED setting as the sitemap you are validating.
 */
import { readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import sitemap from "../src/app/sitemap";

const APP_DIR = resolve("src/app");

const EXCLUDED_ROUTES = [
  "/admin",
  "/api",
  "/design-system",
  "/privacy",
  "/terms",
  ...(process.env.INSIGHTS_ENABLED ? [] : ["/insights"]),
];

function isExcluded(path: string): boolean {
  return EXCLUDED_ROUTES.some((route) => path === route || path.startsWith(`${route}/`));
}

function collectRoutes(dir: string, prefix = ""): string[] {
  const routes: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      // Skip route groups (parenthesized) in path but recurse into them
      const seg = entry.name.startsWith("(") ? "" : entry.name;
      const nextPrefix = seg ? `${prefix}/${seg}` : prefix;
      routes.push(...collectRoutes(full, nextPrefix));
    } else if (entry.name === "page.tsx" || entry.name === "page.ts") {
      routes.push(prefix || "/");
    }
  }
  return routes;
}

const eligibleRoutes = new Set(collectRoutes(APP_DIR).filter((route) => !route.includes("[") && !isExcluded(route)));
const sitemapPaths = new Set(sitemap().map(({ url }) => new URL(url).pathname));
const missing = [...eligibleRoutes].filter((route) => !sitemapPaths.has(route));
const leaked = [...sitemapPaths].filter(isExcluded);

let exitCode = 0;

if (missing.length === 0) {
  console.log(`✓ All ${eligibleRoutes.size} eligible static pages are in the sitemap.`);
} else {
  console.error(`✗ ${missing.length} route(s) missing from the sitemap:`);
  for (const r of missing.sort()) console.error(`  ${r}`);
  exitCode = 1;
}

if (leaked.length === 0) {
  console.log("✓ All excluded routes are absent from the sitemap.");
} else {
  console.error(`✗ ${leaked.length} excluded route(s) found in the sitemap:`);
  for (const r of leaked.sort()) console.error(`  ${r}`);
  exitCode = 1;
}

process.exit(exitCode);
