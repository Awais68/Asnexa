import { MAX_BODY_BYTES, parseReports, readCapped } from "@/pf/lib/csp-report";
import { clientIp, createRateLimiter } from "@/pf/lib/rate-limit";

/**
 * Collector for Content-Security-Policy violation reports.
 *
 * The CSP ships in report-only mode (see src/lib/security-headers.ts); this
 * route makes those violations visible in the Vercel runtime logs so the
 * policy can be tightened and then enforced. It accepts both the legacy
 * `report-uri` format (application/csp-report) and the Reporting API format
 * (application/reports+json), logs one line per violation and answers 204.
 *
 * Anyone can POST here, so the body is capped while it streams and each IP is
 * rate limited. Throttled or malformed reports still get 204 so the browser
 * does not retry; only an oversized body is answered 413.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** A page can fire many reports at once, so allow bursts but cap the flood. */
// Memory-only would do here, but Redis keeps one noisy client from filling the
// logs on every instance.
const isRateLimited = createRateLimiter({ name: "csp", limit: 30, windowMs: 60_000 });

const noContent = () => new Response(null, { status: 204 });

export async function POST(request: Request) {
  if ((await isRateLimited(clientIp(request))).limited) return noContent();

  const text = await readCapped(request, MAX_BODY_BYTES);
  if (text === null) return new Response(null, { status: 413 });

  let payload: unknown;
  try {
    payload = JSON.parse(text);
  } catch {
    return noContent();
  }

  for (const violation of parseReports(payload)) {
    console.warn("[csp-violation]", JSON.stringify(violation));
  }
  return noContent();
}
