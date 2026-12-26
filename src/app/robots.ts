import type { MetadataRoute } from "next";
import { company } from "@/content/site";

/**
 * NEXT_PUBLIC_ALLOW_INDEXING (set in .env.production) gates everything: a
 * build without it disallows all crawlers. With it, every crawler may read
 * the whole site, and the AI crawlers are named so their access is explicit
 * rather than inherited from the wildcard.
 */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ClaudeBot",
  "PerplexityBot",
  "Google-Extended",
];

// Crawl directives are not authorization. API/admin protections remain in
// their handlers; crawlers only need the public HTML and rendering assets.
const PRIVATE_PATHS = ["/admin", "/api/"];

export default function robots(): MetadataRoute.Robots {
  if (!company.allowIndexing) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE_PATHS },
      ...AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: PRIVATE_PATHS,
      })),
    ],
    sitemap: `${company.siteUrl}/sitemap.xml`,
  };
}
