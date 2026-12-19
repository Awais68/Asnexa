import { NextResponse } from "next/server";
import {
  createAdminToken,
  sessionCookie,
  areAdminSecretsConfigured,
} from "@/pf/lib/admin-session";
import { verifyPassword, constantTimeEqual } from "@/pf/lib/admin-auth";
import { clientIp, createRateLimiter } from "@/pf/lib/rate-limit";
import { env } from "@/pf/lib/env";
import { readCapped } from "@/pf/lib/csp-report";

export const dynamic = "force-dynamic";

const isRateLimited = createRateLimiter({
  name: "login",
  limit: 5,
  windowMs: 15 * 60_000,
  binding: { name: "ADMIN_RATE_LIMITER", periodSeconds: 60 },
  requireShared: process.env.NODE_ENV === "production",
});

function error(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(request: Request) {
  if (!areAdminSecretsConfigured()) {
    return error("Admin login is not configured in this environment.", 503);
  }

  const ip = clientIp(request);
  const rate = await isRateLimited(ip);
  if (rate.unavailable) {
    return error("Login is temporarily unavailable. Try again shortly.", 503);
  }
  if (rate.limited) {
    return error("Too many login attempts. Try again in a few minutes.", 429);
  }

  const { ADMIN_USERNAME, ADMIN_PASSWORD_HASH, SESSION_SECRET } = env;
  if (!ADMIN_USERNAME || !ADMIN_PASSWORD_HASH || !SESSION_SECRET) {
    return error("Admin login is not configured in this environment.", 503);
  }

  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get("content-type") ?? "")) {
    return error("Expected a JSON request body.", 415);
  }
  const text = await readCapped(request, 8 * 1024);
  if (text === null) return error("Request body is too large.", 413);

  let body: { name?: unknown; password?: unknown };
  try {
    const parsed: unknown = JSON.parse(text);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return error("Invalid JSON body.", 400);
    }
    body = parsed as { name?: unknown; password?: unknown };
  } catch {
    return error("Invalid JSON body.", 400);
  }
  const { name, password } = body;
  if (
    typeof name !== "string" ||
    typeof password !== "string" ||
    !name ||
    !password
  ) {
    return error("Name and password are required.", 400);
  }

  const usernameMatch = constantTimeEqual(name, ADMIN_USERNAME);
  const passwordMatch = await verifyPassword(password, ADMIN_PASSWORD_HASH);

  if (!usernameMatch || !passwordMatch) {
    return error("Invalid credentials", 401);
  }

  const session = await createAdminToken(name);
  if (!session) {
    return error("Login is misconfigured on the server.", 500);
  }

  const response = NextResponse.json({ admin: { name } });
  response.cookies.set(sessionCookie(session.token, session.exp));
  return response;
}
