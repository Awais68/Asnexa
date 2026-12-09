import { isIP } from "net";
import type { Request } from "express";
import { safeEqual } from "./credentials";

/**
 * The visitor's IP. Requests from the Next BFF arrive from Vercel's servers,
 * so the BFF passes the visitor's address in `x-client-ip`; that header is
 * believed only alongside the shared secret, never on its own.
 */
export function clientIp(req: Request, sharedSecret: string | undefined): string {
  const fallback = req.ip ?? "unknown";
  if (!sharedSecret) return fallback;
  if (!safeEqual(req.get("x-bff-secret"), sharedSecret)) return fallback;
  const forwarded = req.get("x-client-ip")?.trim();
  return forwarded && isIP(forwarded) ? forwarded : fallback;
}
