// ─────────────────────────────────────────────────────────────
// Optional shared Upstash Redis client.
//
// Rate limits, the chat token budget and chat history use Redis when it is
// configured so they hold across serverless instances. Production-sensitive
// API routes also require a shared Cloudflare limiter or Redis; local and
// non-sensitive callers may use per-instance memory. The fallback is logged
// once per process.
// ─────────────────────────────────────────────────────────────

import "server-only";

import { Redis } from "@upstash/redis";
import { env } from "@/pf/lib/env";

const globalForRedis = globalThis as unknown as {
  _redis?: Redis | null;
  _redisFallbackWarned?: boolean;
};

export function getRedis(): Redis | null {
  if (globalForRedis._redis !== undefined) return globalForRedis._redis;

  const url = env.UPSTASH_REDIS_REST_URL ?? env.KV_REST_API_URL;
  const token = env.UPSTASH_REDIS_REST_TOKEN ?? env.KV_REST_API_TOKEN;
  globalForRedis._redis = url && token ? new Redis({ url, token }) : null;

  if (!globalForRedis._redis && !globalForRedis._redisFallbackWarned) {
    globalForRedis._redisFallbackWarned = true;
    console.warn(
      "[redis] Upstash is not configured; rate limits, chat budget and chat " +
        "history use in-memory stores on this instance."
    );
  }
  return globalForRedis._redis;
}
