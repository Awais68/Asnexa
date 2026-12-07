import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE, verifyAdminToken } from "@/pf/lib/admin-session";

/**
 * Server-side gate for /admin/**. A request without a valid session cookie is
 * redirected to /admin/login before any admin page renders; a signed-in admin
 * visiting the login page is sent to the dashboard instead.
 *
 * The /api/admin/* route handlers verify the cookie themselves and answer 401,
 * so they are deliberately outside this matcher.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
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

export const config = {
  matcher: ["/admin/:path*"],
};
