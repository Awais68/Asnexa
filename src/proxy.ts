import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE, verifyAdminToken } from "@/pf/lib/admin-session";
import { SITE_URL } from "@/pf/lib/site-url";

const CANONICAL_HOST = new URL(SITE_URL).host;

/**
 * The scheme the visitor used. Cloudflare reports it in CF-Visitor and
 * X-Forwarded-Proto; the worker's own request URL carries it too.
 */
function isPlainHttp(request: NextRequest): boolean {
  const visitor = request.headers.get("cf-visitor");
  if (visitor) {
    try {
      const scheme = (JSON.parse(visitor) as { scheme?: string }).scheme;
      if (scheme) return scheme === "http";
    } catch {
      // Malformed header: fall through to the other signals.
    }
  }
  const forwarded = request.headers.get("x-forwarded-proto");
  if (forwarded) return forwarded.split(",")[0].trim().toLowerCase() === "http";
  return request.nextUrl.protocol === "http:";
}

/**
 * The canonical URL for a request, or null when it is already canonical.
 *
 * - *.workers.dev and www → the apex, same path and query.
 * - http:// on the apex → https://, same path and query.
 *
 * Only the production hosts are touched, so `next dev` / `next start` on
 * localhost (plain HTTP) are never redirected.
 *
 * On Cloudflare the apex http → https case is answered first by
 * cloudflare/worker.mjs, before Next runs: Next relativizes a redirect to the
 * same host, which can drop the https scheme from Location. This branch
 * covers `next start` behind any other proxy.
 */
function canonicalRedirect(request: NextRequest): URL | null {
  const host = (request.headers.get("host") ?? request.nextUrl.host).toLowerCase().split(":")[0];
  const known =
    host === CANONICAL_HOST || host === `www.${CANONICAL_HOST}` || host.endsWith(".workers.dev");
  if (!known) return null;
  if (host === CANONICAL_HOST && !isPlainHttp(request)) return null;
  const { pathname, search } = request.nextUrl;
  return new URL(`${pathname}${search}`, SITE_URL);
}

/**
 * 1. Canonicalisation, on every path: http → https, and workers.dev / www →
 *    the https apex, 301. Non-GET/HEAD requests get 308 so a POST keeps its
 *    method and body.
 *
 * 2. Server-side gate for /admin/**. A request without a valid session cookie is
 * redirected to /admin/login before any admin page renders; a signed-in admin
 * visiting the login page is sent to the dashboard instead.
 *
 * The /api/admin/* route handlers verify the cookie themselves and answer 401,
 * so they are deliberately outside this check.
 */
export async function proxy(request: NextRequest) {
  const target = canonicalRedirect(request);
  if (target) {
    const safe = request.method === "GET" || request.method === "HEAD";
    return NextResponse.redirect(target, safe ? 301 : 308);
  }

  const { pathname } = request.nextUrl;
  if (pathname !== "/admin" && !pathname.startsWith("/admin/")) {
    return NextResponse.next();
  }
  const token = request.cookies.get(ADMIN_COOKIE)?.value;
  const session = await verifyAdminToken(token);
  const isLogin = pathname === "/admin/login";

  if (isLogin) {
    return session
      ? NextResponse.redirect(new URL("/admin", request.url), 302)
      : NextResponse.next();
  }

  if (session) return NextResponse.next();

  const response = NextResponse.redirect(
    new URL("/admin/login", request.url),
    302
  );
  // Drop a forged or expired cookie so it is not re-sent on every request.
  if (token) response.cookies.delete(ADMIN_COOKIE);
  return response;
}

// Every path: the host redirect has to cover pages, APIs, robots.txt and
// sitemap.xml alike. (Static files in .open-next/assets are served by the
// assets binding before the worker runs, so they never reach here.)
export const config = {
  matcher: ["/:path*"],
};
