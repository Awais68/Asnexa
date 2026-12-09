import { NextResponse } from "next/server";
import { resolveApiUrl } from "@/pf/lib/backend-url";
import { sessionCookie, verifyAdminToken } from "@/pf/lib/admin-session";
import { clientIp, createRateLimiter } from "@/pf/lib/rate-limit";
import { env } from "@/pf/lib/env";

/**
 * POST /api/admin/login  { name, password }
 *
 * Exchanges credentials with the Express backend server-to-server and stores
 * the returned JWT in an httpOnly cookie. The token is never put in the
 * response body.
 */

export const dynamic = "force-dynamic";

// Express rate-limits too, but sees every login as coming from this server.
const isRateLimited = createRateLimiter({ name: "login", limit: 10, windowMs: 15 * 60_000 });

function error(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(request: Request) {
  const ip = clientIp(request);
  if ((await isRateLimited(ip)).limited) {
    return error("Too many login attempts. Try again in a few minutes.", 429);
  }
  if (!env.JWT_SECRET) {
    return error("Admin login is not configured in this environment.", 503);
  }

  let body: { name?: unknown; password?: unknown };
  try {
    body = await request.json();
  } catch {
    return error("Invalid JSON body.", 400);
  }
  const { name, password } = body;
  if (typeof name !== "string" || typeof password !== "string" || !name || !password) {
    return error("Name and password are required.", 400);
  }

  let upstream: Response;
  try {
    upstream = await fetch(`${resolveApiUrl()}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // The backend sees this server's address; tell it the visitor's,
        // with the secret that makes it believe us.
        ...(env.BFF_SHARED_SECRET && ip !== "unknown"
          ? { "x-client-ip": ip, "x-bff-secret": env.BFF_SHARED_SECRET }
          : {}),
      },
      body: JSON.stringify({ name, password }),
      cache: "no-store",
      signal: AbortSignal.timeout(25_000),
    });
  } catch {
    return error("Could not reach the backend. It may be waking up, try again.", 502);
  }

  if (upstream.status === 401) return error("Invalid credentials", 401);
  if (upstream.status === 429) {
    const res = error("Too many login attempts. Try again later.", 429);
    const retryAfter = upstream.headers.get("retry-after");
    if (retryAfter) res.headers.set("Retry-After", retryAfter);
    return res;
  }
  if (upstream.status === 503) return error("Login is temporarily unavailable. Try again shortly.", 503);
  if (!upstream.ok) return error(`Backend error (${upstream.status}).`, 502);

  const { token } = (await upstream.json().catch(() => ({}))) as { token?: unknown };
  const session = await verifyAdminToken(typeof token === "string" ? token : undefined);
  if (!session) {
    console.error("[admin/login] backend token failed verification; JWT_SECRET differs between Vercel and Render?");
    return error("Login is misconfigured on the server.", 500);
  }

  const response = NextResponse.json({ admin: { name: session.name } });
  response.cookies.set(sessionCookie(token as string, session.exp));
  return response;
}
