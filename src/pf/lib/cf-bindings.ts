// ─────────────────────────────────────────────────────────────
// Cloudflare bindings declared in wrangler.jsonc, read through OpenNext.
//
// Each getter returns null outside the Workers runtime (`next dev`, `next
// build`), so callers degrade instead of throwing. The types are the minimal
// shapes this app uses, not @cloudflare/workers-types.
// ─────────────────────────────────────────────────────────────

import "server-only";

import { getCloudflareContext } from "@opennextjs/cloudflare";

export type D1Result = { success: boolean; meta?: Record<string, unknown> };
export type D1PreparedStatement = {
  bind(...values: unknown[]): D1PreparedStatement;
  run(): Promise<D1Result>;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
};
export type D1Database = { prepare(sql: string): D1PreparedStatement };

/** Workers rate limiting binding (wrangler.jsonc "ratelimits"). */
export type RateLimitBinding = {
  limit(options: { key: string }): Promise<{ success: boolean }>;
};

type Bindings = {
  LEADS_DB?: D1Database;
  CONTACT_RATE_LIMITER?: RateLimitBinding;
  CHAT_RATE_LIMITER?: RateLimitBinding;
  ADMIN_RATE_LIMITER?: RateLimitBinding;
  LEAD_RATE_LIMITER?: RateLimitBinding;
};

function bindings(): Bindings | null {
  try {
    return getCloudflareContext().env as unknown as Bindings;
  } catch {
    return null;
  }
}

export function getLeadsDb(): D1Database | null {
  return bindings()?.LEADS_DB ?? null;
}

export function getRateLimitBinding(
  name: "CONTACT_RATE_LIMITER" | "CHAT_RATE_LIMITER" | "ADMIN_RATE_LIMITER" | "LEAD_RATE_LIMITER"
): RateLimitBinding | null {
  return bindings()?.[name] ?? null;
}
