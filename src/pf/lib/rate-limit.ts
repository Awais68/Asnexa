// ─────────────────────────────────────────────────────────────
// Per-IP sliding-window rate limits for the public API routes.
//
// Two layers, checked in order; a request is refused when either says so:
//
// 1. The Cloudflare Workers rate limiting binding, when the route names one
//    (wrangler.jsonc "ratelimits"). Its counters are shared by every isolate
//    in a Cloudflare location, but its period may only be 10 or 60 seconds.
// 2. The route's own sliding window (`limit` per `windowMs`, any length):
//    Upstash Redis when it is configured, so it holds across instances;
//    otherwise, or when a Redis call fails, an in-memory window on this
//    isolate that resets on cold start. Sensitive production routes opt into
//    requireShared and fail closed when neither shared store is available.
// ─────────────────────────────────────────────────────────────

import "server-only";

import { Ratelimit } from "@upstash/ratelimit";
import { getRedis } from "@/pf/lib/redis";
import { getRateLimitBinding } from "@/pf/lib/cf-bindings";

export type RateLimitResult = {
  limited: boolean;
  unavailable?: boolean;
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
  binding,
  requireShared = false,
}: {
  name: string;
  limit: number;
  windowMs: number;
  /** Workers rate limiting binding checked first, with its configured period. */
  binding?: {
    name: "CONTACT_RATE_LIMITER" | "CHAT_RATE_LIMITER" | "ADMIN_RATE_LIMITER" | "LEAD_RATE_LIMITER";
    periodSeconds: 10 | 60;
  };
  /** Refuse requests when neither a shared binding nor Redis can enforce limits. */
  requireShared?: boolean;
}): RateLimiter {
  const memory = createMemoryLimiter(limit, windowMs);
  let upstash: Ratelimit | null | undefined;

  return async function check(ip) {
    let sharedEnforced = false;
    if (binding) {
      const limiter = getRateLimitBinding(binding.name);
      if (limiter) {
        try {
          const { success } = await limiter.limit({ key: `${name}:${ip}` });
          sharedEnforced = true;
          if (!success) return { limited: true, retryAfter: binding.periodSeconds };
        } catch {
          console.error(`[rate-limit] ${binding.name} check failed for ${name}`);
        }
      }
    }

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
    if (!upstash) {
      return requireShared && !sharedEnforced
        ? { limited: false, unavailable: true, retryAfter: 0 }
        : memory(ip);
    }

    try {
      const { success, reset } = await upstash.limit(ip);
      return success
        ? { limited: false, retryAfter: 0 }
        : { limited: true, retryAfter: Math.max(1, Math.ceil((reset - Date.now()) / 1000)) };
    } catch {
      console.error(`[rate-limit] Redis check failed for ${name}`);
      return requireShared && !sharedEnforced
        ? { limited: false, unavailable: true, retryAfter: 0 }
        : memory(ip);
    }
  };
}

/**
 * The visitor's IP. On Cloudflare, CF-Connecting-IP is set by the edge and
 * can't be forged by the client, unlike X-Forwarded-For; the other headers
 * cover `next dev` and other hosts.
 */
export function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return (
    request.headers.get("cf-connecting-ip")?.trim() ||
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
