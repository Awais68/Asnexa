// ─────────────────────────────────────────────────────────────
// Chat logging for the assistant (see src/app/api/chat/route.ts).
//
// One document per answered question in the `chat_logs` collection, so
// unanswerable questions (noMatch) show where the knowledge base has gaps.
// No name, email, or raw IP is stored: question and answer pass through
// redactPii, the IP is salted and hashed (the field is omitted, never null,
// when LOG_SALT or the IP is missing), and documents expire after 90 days
// via a TTL index.
// ─────────────────────────────────────────────────────────────

import "server-only";

import { createHash } from "node:crypto";
import type { Collection } from "mongodb";
import { getDb } from "@/pf/lib/mongo";
import type { Source } from "@/pf/lib/assistant-knowledge";
import { env } from "@/pf/lib/env";
import { redactPii } from "@/pf/lib/pii";

export type ChatLog = {
  sessionId: string;
  question: string;
  matchedSections: Source[];
  matchCount: number;
  noMatch: boolean;
  answer: string;
  model: string;
  latencyMs: number;
  ipHash?: string;
  userAgent: string;
  createdAt: Date;
};

const COLLECTION = "chat_logs";
const TTL_SECONDS = 90 * 24 * 60 * 60;
const MAX_TEXT_CHARS = 2000;

/**
 * Below this best-match score a question counts as unanswered. Scores are
 * keyword hits per section (see buildSystemPrompt), so the default of 1 only
 * flags questions that matched nothing at all.
 */
export const MIN_MATCH_SCORE = Number(env.CHAT_MIN_MATCH_SCORE) || 1;

let indexesReady: Promise<unknown> | null = null;

async function chatLogs(): Promise<Collection<ChatLog> | null> {
  const db = await getDb();
  if (!db) return null;
  const collection = db.collection<ChatLog>(COLLECTION);

  // createIndex is idempotent; run it once per instance, not per request.
  indexesReady ??= Promise.all([
    collection.createIndex(
      { createdAt: 1 },
      { expireAfterSeconds: TTL_SECONDS, name: "createdAt_ttl" }
    ),
    collection.createIndex({ noMatch: 1, createdAt: -1 }),
  ]).catch((err) => {
    indexesReady = null;
    throw err;
  });
  await indexesReady;

  return collection;
}

/**
 * Salted SHA-256 of the client IP, as a partial log entry. Empty when
 * LOG_SALT is unset or the IP is unknown, so the field is left out rather
 * than stored as null (or as the same hash for every proxy-less request).
 */
export function ipHashField(ip: string): { ipHash?: string } {
  if (!env.LOG_SALT || !ip || ip === "unknown") return {};
  return {
    ipHash: createHash("sha256").update(ip + env.LOG_SALT).digest("hex"),
  };
}

export function isNoMatch(sources: Source[]) {
  return sources.length === 0 || sources[0].score < MIN_MATCH_SCORE;
}

/**
 * Writes one log document. Never throws: a logging failure must not affect
 * the chat response.
 */
export async function logChat(
  entry: Omit<ChatLog, "createdAt" | "question" | "answer"> & {
    question: string;
    answer: string;
  }
) {
  try {
    const collection = await chatLogs();
    if (!collection) return;
    const { ipHash, ...rest } = entry;
    await collection.insertOne({
      ...rest,
      // The Mongo driver serializes `undefined` as null, so the key is only
      // present when there is a real hash.
      ...(ipHash ? { ipHash } : {}),
      question: redactPii(entry.question).slice(0, MAX_TEXT_CHARS),
      answer: redactPii(entry.answer).slice(0, MAX_TEXT_CHARS),
      createdAt: new Date(),
    });
  } catch (err) {
    console.error("[chat] failed to write chat log:", err);
  }
}

/** Latest logs, newest first, optionally filtered by noMatch. */
export async function listChatLogs({
  noMatch,
  limit,
}: {
  noMatch?: boolean;
  limit: number;
}) {
  const collection = await chatLogs();
  if (!collection) return null;
  return collection
    .find(noMatch === undefined ? {} : { noMatch })
    .sort({ createdAt: -1 })
    .limit(limit)
    .toArray();
}
