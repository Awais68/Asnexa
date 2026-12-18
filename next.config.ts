import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import { IMAGE_HOSTS } from "./src/pf/lib/image-hosts";
import { securityHeaders } from "./src/pf/lib/security-headers";
import { SERVICE_SLUG_REDIRECTS } from "./src/pf/lib/service-redirects";

// `name.<10+ hex chars>.ext` at the public/ root (path-to-regexp source).
const HASHED_PUBLIC_ASSET =
  "/:file([\\w-]+\\.[a-f0-9]{10,}\\.(?:svg|png|jpg|webp|avif|woff2))";

/**
 * Last-commit date of every file under src/, for the sitemap's <lastmod>.
 * Worked out here because the worker re-renders sitemap.xml per request and
 * has no git; `env` inlines the result at build time. Empty without git.
 */
function gitLastModified(): Record<string, number> {
  const dates: Record<string, number> = {};
  try {
    const log = execFileSync("git", ["log", "--format=@%ct", "--name-only", "--", "src"], {
      encoding: "utf8",
      maxBuffer: 64 * 1024 * 1024,
      stdio: ["ignore", "pipe", "ignore"],
    });
    let date = 0;
    for (const line of log.split("\n")) {
      if (line.startsWith("@")) date = Number(line.slice(1)) * 1000;
      else if (line && !dates[line]) dates[line] = date; // newest first
    }
  } catch {
    // No git (e.g. a build from a tarball): the sitemap uses the build date.
  }
  return dates;
}

const nextConfig: NextConfig = {
  cacheComponents: false,
  partialPrefetching: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: IMAGE_HOSTS.map((hostname) => ({
      protocol: "https" as const,
      hostname,
    })),
  },
  env: {
    NEXT_PUBLIC_API_URL:
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api",
    SITEMAP_GIT_DATES: JSON.stringify(gitLastModified()),
    SITEMAP_BUILD_DATE: new Date().toISOString(),
  },
  async redirects() {
    return [
      {
        source: "/service/enterprise-ai",
        destination: "/services/enterprise-ai",
        permanent: true,
      },
      // 301, not `permanent` (which Next sends as 308), as requested for SEO.
      // /company/about was an earlier about page; /about is the current one.
      { source: "/company/about", destination: "/about", statusCode: 301 },
      // Renamed project: the generic slug replaces the one that named a person.
      {
        source: "/projects/nora-fatehi-movie-booking",
        destination: "/projects/movie-ticket-booking",
        statusCode: 301,
      },
      // Merged pages: /skills into the stack page, the case-studies timeline
      // into the portfolio's "Case studies" filter, and the founder's old
      // portfolio project into /about.
      { source: "/skills", destination: "/platform/stack", statusCode: 301 },
      { source: "/case-studies", destination: "/projects?filter=case-studies", statusCode: 301 },
      { source: "/projects/personal-portfolio", destination: "/about", statusCode: 301 },
      ...Object.entries(SERVICE_SLUG_REDIRECTS).map(([from, to]) => ({
        source: `/services/${from}`,
        destination: `/services/${to}`,
        statusCode: 301 as const,
      })),
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders() },
      // public/ files get `max-age=0` by default. Files whose name carries a
      // content hash never change at a given URL, so browsers and the CDN
      // can keep them. _next/static is already immutable.
      {
        source: HASHED_PUBLIC_ASSET,
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

/**
 * Server secrets live in .dev.vars (gitignored), never in .env*: OpenNext
 * compiles every .env* file into the worker bundle. wrangler dev/preview read
 * .dev.vars themselves; `next dev` does not, so load it here, and only for
 * the dev server, so a build never sees the secrets. Production gets them from
 * `wrangler secret put`.
 */
export default function config(phase: string): NextConfig {
  if (phase === PHASE_DEVELOPMENT_SERVER && existsSync(".dev.vars")) {
    process.loadEnvFile(".dev.vars");
  }
  return nextConfig;
}
