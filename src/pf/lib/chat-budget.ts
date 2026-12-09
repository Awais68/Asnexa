// ─────────────────────────────────────────────────────────────
// Global daily token budget for /api/chat.
//
// Per-IP limits stop one visitor; this stops many (or one rotating IPs) from
// running up the provider bill. Spend is an estimate (characters / 4 of the
// prompt plus the answer), counted per UTC day in Redis, or in memory on this
// instance when Redis is not configured.
// ─────────────────────────────────────────────────────────────

import "server-only";

import { env } from "@/pf/lib/env";
import { getRedis } from "@/pf/lib/redis";

/** ~250 full conversations a day at the current prompt size. */
export const DEFAULT_DAILY_TOKEN_BUDGET = 1_500_000;
const KEY_TTL_SECONDS = 2 * 24 * 60 * 60;

export function dailyBudget() {
  const configured = Number(env.CHAT_DAILY_TOKEN_BUDGET);
  return Number.isFinite(configured) && configured > 0
    ? configured
    : DEFAULT_DAILY_TOKEN_BUDGET;
}

/** Rough token count for budgeting: ~4 characters per token. */
export function estimateTokens(text: string) {
  return Math.ceil(text.length / 4);
}

function dayKey(now = new Date()) {
  return `chat:tokens:${now.toISOString().slice(0, 10)}`;
}

const memorySpend = new Map<string, number>();

/** Tokens spent so far today. A Redis failure counts as nothing spent. */
export async function spentToday(now = new Date()): Promise<number> {
  const key = dayKey(now);
  const redis = getRedis();
  if (!redis) return memorySpend.get(key) ?? 0;
  try {
    return Number(await redis.get<number>(key)) || 0;
  } catch (err) {
    console.error("[chat-budget] could not read spend:", err);
    return memorySpend.get(key) ?? 0;
  }
}

export async function isOverBudget(now = new Date()) {
  return (await spentToday(now)) >= dailyBudget();
}

/** Adds `tokens` to today's spend. Never throws. */
export async function recordSpend(tokens: number, now = new Date()) {
  if (tokens <= 0) return;
  const key = dayKey(now);
  const redis = getRedis();
  if (redis) {
    try {
      await redis.incrby(key, tokens);
      await redis.expire(key, KEY_TTL_SECONDS);
      return;
    } catch (err) {
      console.error("[chat-budget] could not record spend:", err);
    }
  }
  // Only today's key matters; drop older days.
  for (const k of memorySpend.keys()) if (k !== key) memorySpend.delete(k);
  memorySpend.set(key, (memorySpend.get(key) ?? 0) + tokens);
}
