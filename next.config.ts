import type { NextConfig } from "next";
import { IMAGE_HOSTS } from "./src/pf/lib/image-hosts";
import { securityHeaders } from "./src/pf/lib/security-headers";

// `name.<10+ hex chars>.ext` at the public/ root (path-to-regexp source).
const HASHED_PUBLIC_ASSET =
  "/:file([\\w-]+\\.[a-f0-9]{10,}\\.(?:svg|png|jpg|webp|avif|woff2))";

const nextConfig: NextConfig = {
  cacheComponents: false,
  partialPrefetching: false,
  images: {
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
      {
        source: "/service/enterprise-ai",
        destination: "/services/enterprise-ai",
        permanent: true,
      },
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

export default nextConfig;
