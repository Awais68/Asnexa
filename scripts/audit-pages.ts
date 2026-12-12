#!/usr/bin/env -S npx tsx
/**
 * Content audit: fetches every service and industry page from the local dev
 * server (or production), counts words and H2s per page, and computes pairwise
 * duplicate-text percentage between industry pages. Outputs CSV to stdout.
 *
 * Usage:
 *   npx tsx scripts/audit-pages.ts                   # defaults to http://localhost:3000
 *   npx tsx scripts/audit-pages.ts https://asnexatech.com
 */

const BASE = process.argv[2] ?? "http://localhost:3000";

const SERVICE_PATHS = [
  "/services/ai-voice-agents",
  "/services/ai-chatbots",
  "/services/rag-chatbots",
  "/services/ai-automation",
  "/services/mcp-integrations",
  "/services/ai-consulting",
  "/services/ksor",
  "/services/web-development",
  "/services/mobile-app-development",
  "/services/enterprise-ai",
  "/services/ai-agent-development",
  "/services/generative-ai-development",
  "/services/custom-agents-automation",
  // pf catalogue services
  "/services/full-stack-development",
  "/services/saas-development",
  "/services/digital-fte",
];

const INDUSTRY_PATHS = [
  "/industries/healthcare",
  "/industries/finance",
  "/industries/legal",
  "/industries/real-estate",
  "/industries/insurance",
  "/industries/retail",
  "/industries/transportation",
  "/industries/education",
  "/industries/marketing",
  "/industries/supply-chain",
  "/industries/sports",
  "/industries/fashion",
  "/industries/manufacturing",
  "/industries/hospitality",
];

type PageData = {
  path: string;
  status: number;
  wordCount: number;
  h2Count: number;
  bodyText: string;
};

function stripHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&\w+;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function countH2(html: string): number {
  return (html.match(/<h2[\s>]/gi) ?? []).length;
}

function wordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

function bigrams(text: string): Set<string> {
  const words = text.toLowerCase().split(/\s+/).filter((w) => w.length > 2);
  const set = new Set<string>();
  for (let i = 0; i < words.length - 1; i++) {
    set.add(`${words[i]} ${words[i + 1]}`);
  }
  return set;
}

function jaccardSimilarity(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 && b.size === 0) return 0;
  let intersection = 0;
  for (const item of a) {
    if (b.has(item)) intersection++;
  }
  const union = a.size + b.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

async function fetchPage(path: string): Promise<PageData> {
  const url = `${BASE}${path}`;
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "AsNexa-Audit/1.0" },
    });
    const html = await res.text();
    const bodyText = stripHtml(html);
    return {
      path,
      status: res.status,
      wordCount: wordCount(bodyText),
      h2Count: countH2(html),
      bodyText,
    };
  } catch (err) {
    console.error(`Failed to fetch ${url}: ${err}`);
    return { path, status: 0, wordCount: 0, h2Count: 0, bodyText: "" };
  }
}

async function main() {
  const allPaths = [...SERVICE_PATHS, ...INDUSTRY_PATHS];

  console.error(`Auditing ${allPaths.length} pages from ${BASE}...`);

  const results: PageData[] = [];
  for (const path of allPaths) {
    const data = await fetchPage(path);
    results.push(data);
    console.error(`  ${data.status} ${path} — ${data.wordCount} words, ${data.h2Count} H2s`);
  }

  // Part 1: Page stats CSV
  console.log("type,path,status,words,h2s");
  for (const r of results) {
    const type = r.path.startsWith("/services") ? "service" : "industry";
    console.log(`${type},${r.path},${r.status},${r.wordCount},${r.h2Count}`);
  }

  // Part 2: Industry pairwise duplicate-text percentage
  const industryResults = results.filter((r) =>
    INDUSTRY_PATHS.includes(r.path),
  );
  const industryBigrams = industryResults.map((r) => ({
    path: r.path,
    bg: bigrams(r.bodyText),
  }));

  console.log("");
  console.log("# Industry duplicate-text similarity (Jaccard on bigrams)");
  console.log("page_a,page_b,similarity_pct");
  for (let i = 0; i < industryBigrams.length; i++) {
    for (let j = i + 1; j < industryBigrams.length; j++) {
      const sim = jaccardSimilarity(industryBigrams[i].bg, industryBigrams[j].bg);
      if (sim > 0.05) {
        console.log(
          `${industryBigrams[i].path},${industryBigrams[j].path},${(sim * 100).toFixed(1)}`,
        );
      }
    }
  }
}

main().catch(console.error);
