import { NextResponse } from "next/server";
import {
  createAdminToken,
  sessionCookie,
} from "@/pf/lib/admin-session";
import { verifyPassword, constantTimeEqual } from "@/pf/lib/admin-auth";
import { clientIp, createRateLimiter } from "@/pf/lib/rate-limit";
import { env } from "@/pf/lib/env";

export const dynamic = "force-dynamic";

const isRateLimited = createRateLimiter({
  name: "login",
  limit: 5,
  windowMs: 15 * 60_000,
});

function error(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(request: Request) {
  const ip = clientIp(request);
  if ((await isRateLimited(ip)).limited) {
    return error("Too many login attempts. Try again in a few minutes.", 429);
  }

  const { ADMIN_USERNAME, ADMIN_PASSWORD_HASH, SESSION_SECRET } = env;
  if (!ADMIN_USERNAME || !ADMIN_PASSWORD_HASH || !SESSION_SECRET) {
    return error("Admin login is not configured in this environment.", 503);
  }

  let body: { name?: unknown; password?: unknown };
  try {
    body = await request.json();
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
