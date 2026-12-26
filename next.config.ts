import { existsSync } from "node:fs";
import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import { IMAGE_HOSTS } from "./src/pf/lib/image-hosts";
import { securityHeaders } from "./src/pf/lib/security-headers";
import { projectSlugRedirects } from "./src/pf/lib/project-redirects";
import { SERVICE_SLUG_REDIRECTS } from "./src/pf/lib/service-redirects";

// `name.<10+ hex chars>.ext` at the public/ root (path-to-regexp source).
const HASHED_PUBLIC_ASSET =
  "/:file([\\w-]+\\.[a-f0-9]{10,}\\.(?:svg|png|jpg|webp|avif|woff2))";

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
  },
  async redirects() {
    return [
      // Every config-level redirect uses statusCode: 301. `permanent: true`
      // sends 308, which no crawler needs to treat differently but which the
      // rest of this list deliberately avoids.
      {
        source: "/service/enterprise-ai",
        destination: "/services/enterprise-ai",
        statusCode: 301,
      },
      // /company/about was an earlier about page; /about is the current one.
      { source: "/company/about", destination: "/about", statusCode: 301 },
      { source: "/company/process", destination: "/#about", statusCode: 301 },
      ...Object.entries(projectSlugRedirects).map(([from, to]) => ({
        source: `/projects/${from}`,
        destination: `/projects/${to}`,
        statusCode: 301 as const,
      })),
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
