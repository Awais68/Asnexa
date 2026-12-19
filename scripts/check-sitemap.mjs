#!/usr/bin/env node
/** Check the sitemap emitted by the last production build. Run npm run build first. */
import { readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

const appDir = resolve("src/app");
const sitemapFile = resolve(".next/server/app/sitemap.xml.body");
const expectedCount = 77;
const publishedGuideRoutes = new Set([
  "/insights/enterprise-rag-implementation-guide",
  "/insights/enterprise-voice-ai-deployment-guide",
]);
const excluded = ["/admin", "/api", "/design-system", "/privacy", "/terms"];
const isExcluded = (path) => excluded.some((route) => path === route || path.startsWith(`${route}/`));

function collectPageRoutes(dir, prefix = "") {
  const routes = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      const segment = entry.name.startsWith("(") ? "" : entry.name;
      routes.push(...collectPageRoutes(full, segment ? `${prefix}/${segment}` : prefix));
    } else if (entry.name === "page.tsx" || entry.name === "page.ts") {
      routes.push(prefix || "/");
    }
  }
  return routes;
}

let xml;
try {
  xml = readFileSync(sitemapFile, "utf8");
} catch {
  console.error("✗ Built sitemap not found. Run npm run build first.");
  process.exit(1);
}

const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const paths = urls.map((url) => new URL(url).pathname);
const unique = new Set(paths);
const eligibleRoutes = new Set(
  collectPageRoutes(appDir).filter((route) => !route.includes("[") && !isExcluded(route)),
);
const missing = [...eligibleRoutes].filter((route) => !unique.has(route));
const leaked = [...unique].filter(isExcluded);
const insightArticles = paths.filter((path) => path.startsWith("/insights/"));
const unexpectedInsightArticles = insightArticles.filter((path) => !publishedGuideRoutes.has(path));
const missingInsightArticles = [...publishedGuideRoutes].filter((path) => !unique.has(path));
const duplicates = paths.filter((path, index) => paths.indexOf(path) !== index);
let failed = false;

if (missing.length) {
  console.error(`✗ ${missing.length} eligible static page(s) missing: ${missing.sort().join(", ")}`);
  failed = true;
} else {
  console.log(`✓ All ${eligibleRoutes.size} eligible static pages are in the sitemap.`);
}
if (leaked.length) {
  console.error(`✗ Excluded routes leaked: ${leaked.join(", ")}`);
  failed = true;
} else {
  console.log("✓ Excluded routes are absent.");
}
if (unexpectedInsightArticles.length || missingInsightArticles.length || insightArticles.length !== publishedGuideRoutes.size) {
  console.error(`✗ Insight guide routes mismatch. Unexpected: ${unexpectedInsightArticles.join(", ") || "none"}; missing: ${missingInsightArticles.join(", ") || "none"}.`);
  failed = true;
} else {
  console.log("✓ Only the two approved insight guides are listed.");
}
if (urls.length !== expectedCount || unique.size !== expectedCount || !unique.has("/insights")) {
  console.error(`✗ Expected exactly ${expectedCount} unique URLs including /insights; found ${urls.length} entries / ${unique.size} unique.`);
  failed = true;
} else {
  console.log(`✓ Exactly ${expectedCount} unique URLs; /insights is included.`);
}
if (duplicates.length) {
  console.error(`✗ Duplicate URLs: ${[...new Set(duplicates)].join(", ")}`);
  failed = true;
} else {
  console.log("✓ No duplicate URLs.");
}
process.exit(failed ? 1 : 0);
