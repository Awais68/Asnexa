// ─────────────────────────────────────────────────────────────
// Security headers, applied to every route by next.config.ts.
//
// Loaded outside the bundler (next.config.ts), so relative imports only.
// The CSP ships as Content-Security-Policy-Report-Only until it has run in
// production without unexpected violations; flip CSP_ENFORCE to switch.
// ─────────────────────────────────────────────────────────────

import { resolveApiUrl } from "./backend-url";

// Keep report-only as the safe default. Set CSP_ENFORCE=true after reviewing
// production reports and validating all integration origins in staging.
const CSP_ENFORCE = process.env.CSP_ENFORCE === "true";

/** Violation reports are logged by src/app/api/csp-report/route.ts. */
const CSP_REPORT_PATH = "/api/csp-report";
const CSP_REPORT_GROUP = "csp-endpoint";

const isDev = process.env.NODE_ENV === "development";
const isPreview = process.env.VERCEL_ENV === "preview";

const GA = [
  "https://www.googletagmanager.com",
  "https://*.google-analytics.com",
  "https://*.analytics.google.com",
];
// Vercel injects its feedback toolbar on preview deployments only.
const VERCEL_LIVE = isPreview ? ["https://vercel.live"] : [];

export function contentSecurityPolicy(opts: { enforce: boolean }) {
  const backend = new URL(resolveApiUrl()).origin;
  const directives: Record<string, string[]> = {
    "default-src": ["'self'"],
    // Next.js inlines its bootstrap scripts; without nonces (which would make
    // every page dynamic) 'unsafe-inline' is required. React needs eval in dev.
    "script-src": [
      "'self'",
      "'unsafe-inline'",
      ...(isDev ? ["'unsafe-eval'"] : []),
      "https://www.googletagmanager.com",
      // Cloudflare Web Analytics beacon, injected by the edge.
      "https://static.cloudflareinsights.com",
      ...VERCEL_LIVE,
    ],
    "style-src": ["'self'", "'unsafe-inline'", ...VERCEL_LIVE],
    // Project images set in the admin panel may come from any HTTPS host.
    "img-src": ["'self'", "data:", "blob:", "https:"],
    "font-src": ["'self'", "data:", ...VERCEL_LIVE],
    // The browser calls the Express API for public data and GA and Cloudflare
    // Web Analytics for analytics.
    // Groq is called server-side only, so it is not listed.
    "connect-src": [
      "'self'",
      backend,
      ...GA,
      // The Web Analytics beacon reports to cloudflareinsights.com/cdn-cgi/rum.
      "https://cloudflareinsights.com",
      ...VERCEL_LIVE,
      ...(isDev ? ["ws:"] : []),
    ],
    "frame-src": ["https://maps.google.com", "https://www.google.com", ...VERCEL_LIVE],
    "worker-src": ["'self'", "blob:"],
    "object-src": ["'none'"],
    "base-uri": ["'none'"],
    "form-action": ["'self'"],
    "frame-ancestors": ["'none'"],
  };
  const policy = Object.entries(directives).map(
    ([name, values]) => `${name} ${values.join(" ")}`
  );
  // Ignored (with a console warning) in report-only mode.
  if (opts.enforce && !isDev) policy.push("upgrade-insecure-requests");
  // report-to is the Reporting API; report-uri is kept for Firefox, which
  // does not support it yet. Browsers that know report-to ignore report-uri.
  policy.push(`report-uri ${CSP_REPORT_PATH}`, `report-to ${CSP_REPORT_GROUP}`);
  return policy.join("; ");
}

export function securityHeaders() {
  return [
    {
      key: CSP_ENFORCE
        ? "Content-Security-Policy"
        : "Content-Security-Policy-Report-Only",
      value: contentSecurityPolicy({ enforce: CSP_ENFORCE }),
    },
    {
      key: "Reporting-Endpoints",
      value: `${CSP_REPORT_GROUP}="${CSP_REPORT_PATH}"`,
    },
    {
      key: "Strict-Transport-Security",
      value: "max-age=63072000; includeSubDomains",
    },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    {
      key: "Permissions-Policy",
      value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
    },
  ];
}
