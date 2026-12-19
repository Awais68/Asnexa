// ─────────────────────────────────────────────────────────────
// Admin session: signed JWT in an httpOnly cookie.
//
// Tokens are created and verified locally using SESSION_SECRET —
// no external backend needed. jose uses Web Crypto under the hood,
// so this runs on Cloudflare Workers and Node alike.
// ─────────────────────────────────────────────────────────────

import { SignJWT, jwtVerify } from "jose";
import { env } from "./env";

// __Host- requires Secure, Path=/ and no Domain. Keep a plain name only for
// local HTTP development, where browsers correctly reject the __Host- form.
export const ADMIN_COOKIE =
  env.NODE_ENV === "production" ? "__Host-admin_session" : "admin_session";

/** Admin credentials are checked at the login and BFF boundaries only. */
export function areAdminSecretsConfigured() {
  return Boolean(
    env.SESSION_SECRET &&
      env.JWT_SECRET &&
      env.SESSION_SECRET === env.JWT_SECRET
  );
}

const SESSION_HOURS = 8;

export type AdminSession = { name: string; exp: number };

function getSecret() {
  const secret = env.SESSION_SECRET;
  if (!secret) return null;
  return new TextEncoder().encode(secret);
}

export async function verifyAdminToken(
  token: string | undefined
): Promise<AdminSession | null> {
  const secret = getSecret();
  if (!token || !secret) return null;
  try {
    const { payload } = await jwtVerify(token, secret, {
      algorithms: ["HS256"],
    });
    if (typeof payload.name !== "string" || typeof payload.exp !== "number") {
      return null;
    }
    return { name: payload.name, exp: payload.exp };
  } catch {
    return null;
  }
}

export async function createAdminToken(name: string): Promise<{
  token: string;
  exp: number;
} | null> {
  const secret = getSecret();
  if (!secret) return null;

  const exp = Math.floor(Date.now() / 1000) + SESSION_HOURS * 3600;
  const token = await new SignJWT({ name })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(exp)
    .sign(secret);

  return { token, exp };
}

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
