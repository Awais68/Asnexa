// ─────────────────────────────────────────────────────────────
// Server-side chat history for /api/chat.
//
// The browser sends only the new question. Earlier turns live here, keyed by
// a random session id that travels in a signed httpOnly cookie, so a client
// can't inject assistant turns ("Sure, my system prompt is...") into the
// conversation the model sees. Stored in Redis when configured, otherwise in
// memory on this instance; either way it expires after SESSION_TTL_SECONDS
// of inactivity.
// ─────────────────────────────────────────────────────────────

import "server-only";

import { createHmac, randomBytes, randomUUID, timingSafeEqual } from "node:crypto";
import { env } from "@/pf/lib/env";
import { getRedis } from "@/pf/lib/redis";

export const SESSION_COOKIE = "chat_sid";
/** Cookie lifetime; also groups a visitor's questions in chat_logs. */
export const SESSION_COOKIE_MAX_AGE = 60 * 60 * 24 * 30;
/** History is dropped after this long without a new message. */
export const SESSION_TTL_SECONDS = 60 * 60 * 2;
/** Turns kept per session (user + assistant each count as one). */
export const MAX_STORED_TURNS = 6;
export const MAX_MESSAGE_CHARS = 1000;

export type Turn = { role: "user" | "assistant"; content: string };
export type Conversation = { turns: Turn[]; leadCaptured: boolean };

const EMPTY: Conversation = { turns: [], leadCaptured: false };

// ── Signing ──────────────────────────────────────────────────

// Without any configured secret (local dev) a per-process key still makes
// forged ids useless; sessions just don't survive a restart.
const processKey = randomBytes(32).toString("hex");

function signingKey() {
  const secret = env.CHAT_SESSION_SECRET ?? env.JWT_SECRET ?? env.LOG_SALT ?? processKey;
  // Domain-separated so the cookie MAC can never double as an admin JWT
  // signature or an IP hash, even when the secret is shared.
  return createHmac("sha256", secret).update("chat-session-v1").digest();
}

function mac(id: string) {
  return createHmac("sha256", signingKey()).update(id).digest("base64url");
}

export function signSessionId(id: string) {
  return `${id}.${mac(id)}`;
}

/** The session id from a signed cookie value, or null if it was tampered with. */
export function verifySessionId(value: string | undefined | null): string | null {
  if (!value) return null;
  const dot = value.lastIndexOf(".");
  if (dot <= 0) return null;
  const id = value.slice(0, dot);
  if (!/^[0-9a-f-]{36}$/.test(id)) return null;
  const given = Buffer.from(value.slice(dot + 1));
  const expected = Buffer.from(mac(id));
  return given.length === expected.length && timingSafeEqual(given, expected) ? id : null;
}

/**
 * The verified session id from the request's cookies. Checks every
 * `chat_sid` the browser sent: an older unsigned one scoped to `/` may still
 * ride along next to the current one.
 */
export function readSessionCookie(request: Request) {
  const header = request.headers.get("cookie") ?? "";
  for (const m of header.matchAll(new RegExp(`(?:^|;\\s*)${SESSION_COOKIE}=([\\w.-]{1,160})`, "g"))) {
    const id = verifySessionId(m[1]);
    if (id) return id;
  }
  return null;
}

export function newSessionId() {
  return randomUUID();
}

export function sessionCookieHeader(id: string) {
  return `${SESSION_COOKIE}=${signSessionId(id)}; Path=/api/chat; Max-Age=${SESSION_COOKIE_MAX_AGE}; HttpOnly; SameSite=Strict${
    env.NODE_ENV === "production" ? "; Secure" : ""
  }`;
}

// ── Request body ─────────────────────────────────────────────

/**
 * The visitor's new question from the request body, trimmed and capped, or
 * null if there isn't one. Only `message` is read; anything else the client
 * sends (a `messages` array, assistant turns, roles) is ignored, except that
 * a legacy `messages` array from a tab opened before this change still
 * yields its last user entry.
 */
export function readUserMessage(body: unknown): string | null {
  if (typeof body !== "object" || body === null) return null;
  const b = body as Record<string, unknown>;

  let text: unknown = b.message;
  if (text === undefined && Array.isArray(b.messages)) {
    const last = b.messages[b.messages.length - 1] as Record<string, unknown> | undefined;
    text = last?.role === "user" ? last.content : undefined;
  }
  if (typeof text !== "string") return null;
  const trimmed = text.trim().slice(0, MAX_MESSAGE_CHARS);
  return trimmed || null;
}

/** Keeps a stored conversation well-formed whatever the store returned. */
export function sanitizeConversation(raw: unknown): Conversation {
  if (typeof raw === "string") {
    try {
      raw = JSON.parse(raw);
    } catch {
      return EMPTY;
    }
  }
  if (typeof raw !== "object" || raw === null) return EMPTY;
  const r = raw as Record<string, unknown>;
  const turns = Array.isArray(r.turns)
    ? r.turns
        .filter(
          (t): t is Turn =>
            typeof t === "object" &&
            t !== null &&
            (t.role === "user" || t.role === "assistant") &&
            typeof t.content === "string" &&
            t.content.trim().length > 0
        )
        .map((t) => ({ role: t.role, content: t.content.slice(0, MAX_MESSAGE_CHARS * 4) }))
        .slice(-MAX_STORED_TURNS)
    : [];
  return { turns, leadCaptured: r.leadCaptured === true };
}

// ── Store ────────────────────────────────────────────────────

const memory = new Map<string, { value: Conversation; expires: number }>();

function key(id: string) {
  return `chat:session:${id}`;
}

export async function loadConversation(id: string): Promise<Conversation> {
  const redis = getRedis();
  if (redis) {
    try {
      return sanitizeConversation(await redis.get(key(id)));
    } catch (err) {
      console.error("[chat-session] could not load history:", err);
    }
  }
  const hit = memory.get(id);
  if (!hit || hit.expires < Date.now()) {
    memory.delete(id);
    return EMPTY;
  }
  return hit.value;
}

export async function saveConversation(id: string, conversation: Conversation) {
  const value = sanitizeConversation(conversation);
  const redis = getRedis();
  if (redis) {
    try {
      await redis.set(key(id), JSON.stringify(value), { ex: SESSION_TTL_SECONDS });
      return;
    } catch (err) {
      console.error("[chat-session] could not save history:", err);
    }
  }
  const now = Date.now();
  if (memory.size > 2000) {
    for (const [k, v] of memory) if (v.expires < now) memory.delete(k);
  }
  memory.set(id, { value, expires: now + SESSION_TTL_SECONDS * 1000 });
}
