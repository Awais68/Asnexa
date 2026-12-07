// ─────────────────────────────────────────────────────────────
// Per-IP sliding-window rate limits for the public API routes.
//
// Backed by Upstash Redis when it is configured, so the limit holds across
// serverless instances. Without Redis, or when a Redis call fails, the check
// falls back to an in-memory window on this instance: still a limit, just a
// per-instance one that resets on cold start.
// ─────────────────────────────────────────────────────────────

import "server-only";

import { Ratelimit } from "@upstash/ratelimit";
import { getRedis } from "@/pf/lib/redis";

export type RateLimitResult = {
  limited: boolean;
  /** Seconds until the next request would be allowed (0 when not limited). */
  retryAfter: number;
};

export type RateLimiter = (ip: string) => Promise<RateLimitResult>;

/** In-memory sliding window; exported for tests. */
export function createMemoryLimiter(limit: number, windowMs: number) {
  const hits = new Map<string, number[]>();

  return function check(ip: string, now = Date.now()): RateLimitResult {
    const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
    recent.push(now);
    hits.set(ip, recent);

    // Opportunistic cleanup so the map can't grow without bound.
    if (hits.size > 5000) {
      for (const [key, times] of hits) {
        if (times.every((t) => now - t >= windowMs)) hits.delete(key);
      }
    }

    if (recent.length <= limit) return { limited: false, retryAfter: 0 };
    const oldest = recent[recent.length - limit - 1];
    return {
      limited: true,
      retryAfter: Math.max(1, Math.ceil((oldest + windowMs - now) / 1000)),
    };
  };
}

/**
 * Returns an async checker that reports `limited` once an IP exceeds `limit`
 * requests per `windowMs`. `name` keeps each route's Redis keys apart.
 */
export function createRateLimiter({
  name,
  limit,
  windowMs,
}: {
  name: string;
  limit: number;
  windowMs: number;
}): RateLimiter {
  const memory = createMemoryLimiter(limit, windowMs);
  let upstash: Ratelimit | null | undefined;

  return async function check(ip) {
    if (upstash === undefined) {
      const redis = getRedis();
      upstash = redis
        ? new Ratelimit({
            redis,
            limiter: Ratelimit.slidingWindow(limit, `${windowMs} ms`),
            prefix: `rl:${name}`,
            // Ratelimit lets a request through when Redis is slower than this.
            timeout: 1500,
            analytics: false,
          })
        : null;
    }
    if (!upstash) return memory(ip);

    try {
      const { success, reset } = await upstash.limit(ip);
      return success
        ? { limited: false, retryAfter: 0 }
        : { limited: true, retryAfter: Math.max(1, Math.ceil((reset - Date.now()) / 1000)) };
    } catch (err) {
      console.error(`[rate-limit] Redis check failed for ${name}, using memory:`, err);
      return memory(ip);
    }
  };
}

export function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return (
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

/** The JSON body and headers every rate-limited route answers with. */
export function rateLimitResponse(message: string, retryAfter: number) {
  return Response.json(
    { error: message, retryAfter },
    { status: 429, headers: { "Retry-After": String(retryAfter) } }
  );
}
