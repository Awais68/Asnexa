import "server-only";

import { createHash } from "node:crypto";
import { env } from "@/pf/lib/env";

/**
 * Salted SHA-256 of a client IP, or null when LOG_SALT is unset or the IP is
 * unknown (so proxy-less requests don't all share one hash).
 */
export function hashIp(ip: string): string | null {
  if (!env.LOG_SALT || !ip || ip === "unknown") return null;
  return createHash("sha256").update(ip + env.LOG_SALT).digest("hex");
}
