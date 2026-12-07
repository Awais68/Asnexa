// ─────────────────────────────────────────────────────────────
// Admin session cookie.
//
// The Express backend signs the JWT; this app only stores it in an httpOnly
// cookie on its own domain and verifies it locally with the same JWT_SECRET
// (set identically on Vercel and Render). The token never reaches client JS.
// ─────────────────────────────────────────────────────────────

import { jwtVerify } from "jose";
import { env } from "./env";

export const ADMIN_COOKIE = "admin_session";

export type AdminSession = { name: string; exp: number };

/** The verified session, or null for a missing, forged or expired token. */
export async function verifyAdminToken(
  token: string | undefined
): Promise<AdminSession | null> {
  if (!token || !env.JWT_SECRET) return null;
  try {
    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(env.JWT_SECRET),
      { algorithms: ["HS256"] }
    );
    if (typeof payload.name !== "string" || typeof payload.exp !== "number") {
      return null;
    }
    return { name: payload.name, exp: payload.exp };
  } catch {
    return null;
  }
}

/** Cookie attributes; maxAge follows the token's own expiry. */
export function sessionCookie(token: string, exp: number) {
  return {
    name: ADMIN_COOKIE,
    value: token,
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: "strict" as const,
    path: "/",
    maxAge: Math.max(0, exp - Math.floor(Date.now() / 1000)),
  };
}

export function clearedSessionCookie() {
  return { ...sessionCookie("", 0), maxAge: 0 };
}
