// ─────────────────────────────────────────────────────────────
// Server-side environment, validated once per process.
//
// Imported by next.config.ts (fails `next build` / `next start`) and by
// src/instrumentation.ts (fails a server instance on boot), so a missing
// secret never surfaces as a 503 on the first request.
//
// No "server-only" import and no `@/` aliases: next.config.ts loads this
// file outside the bundler. Never import it from a client component.
// NEXT_PUBLIC_* vars are inlined at build time and are not validated here.
// ─────────────────────────────────────────────────────────────

import { z } from "zod";

// Treat empty strings (e.g. `LOG_SALT=` in a .env file) as unset.
const optional = z.preprocess(
  (v) => (typeof v === "string" && v.trim() === "" ? undefined : v),
  z.string().optional()
);

const schema = z
  .object({
    NODE_ENV: z.string().default("development"),
    VERCEL_ENV: optional,

    // Which provider /api/chat tries first; see src/lib/llm.ts.
    CHAT_PROVIDER: z.preprocess(
      (v) => (typeof v === "string" && v.trim() === "" ? undefined : v),
      z.enum(["deepseek", "groq"]).default("deepseek")
    ),
    DEEPSEEK_API_KEY: optional,
    GROQ_API_KEY: optional,
    GROQ_MODEL: optional,

    LOG_SALT: optional,
    // Verifies the admin session cookie; must equal the backend's JWT_SECRET.
    JWT_SECRET: optional.refine(
      (v) => v === undefined || v.length >= 32,
      "must be at least 32 characters"
    ),
    // Sent with the visitor's IP on admin login so the backend can throttle by
    // it; must equal the backend's BFF_SHARED_SECRET.
    BFF_SHARED_SECRET: optional.refine(
      (v) => v === undefined || v.length >= 32,
      "must be at least 32 characters"
    ),
    // Chat logs and chat-assistant leads. Contact-form leads use D1 (LEADS_DB).
    MONGODB_URI: optional,
    ADMIN_API_KEY: optional,
    CHAT_MIN_MATCH_SCORE: optional,

    // Self-contained admin auth. See scripts/create-admin.mjs.
    ADMIN_USERNAME: optional,
    ADMIN_PASSWORD_HASH: optional,
    SESSION_SECRET: optional.refine(
      (v) => v === undefined || v.length >= 32,
      "must be at least 32 characters"
    ),

    // Contact form email via Resend. RESEND_API_KEY is a worker secret;
    // SENDER_EMAIL is a plain var in wrangler.jsonc on a domain verified in
    // the same Resend account, e.g. "AsNexa Website <noreply@mail.asnexatech.com>".
    RESEND_API_KEY: optional,
    SENDER_EMAIL: optional,
    CONTACT_TO_EMAIL: optional,
    CONTACT_MIRROR_TO_BACKEND: optional,
    CONTACT_RECOVERY_SECRET: optional.refine(
      (v) => v === undefined || v.length >= 32,
      "must be at least 32 characters"
    ),

    // Shared rate limits, chat token budget and chat history. Without them
    // each server instance falls back to its own in-memory store. The KV_*
    // names are what the Vercel Marketplace Upstash integration injects.
    UPSTASH_REDIS_REST_URL: optional,
    UPSTASH_REDIS_REST_TOKEN: optional,
    KV_REST_API_URL: optional,
    KV_REST_API_TOKEN: optional,
    // Estimated LLM tokens /api/chat may spend per UTC day across all visitors.
    CHAT_DAILY_TOKEN_BUDGET: optional,
    // Signs the chat session cookie. Falls back to JWT_SECRET, then LOG_SALT.
    CHAT_SESSION_SECRET: optional,
  })
  .superRefine((value, ctx) => {
    // Production must have both chat keys (DeepSeek primary, Groq fallback);
    // previews and local dev may run without them, in which case /api/chat
    // uses whichever is set, or answers 503 with neither.
    if (value.VERCEL_ENV === "production" && !value.DEEPSEEK_API_KEY) {
      ctx.addIssue({
        code: "custom",
        path: ["DEEPSEEK_API_KEY"],
        message: "is required when VERCEL_ENV is production",
      });
    }
    if (value.VERCEL_ENV === "production" && !value.GROQ_API_KEY) {
      ctx.addIssue({
        code: "custom",
        path: ["GROQ_API_KEY"],
        message: "is required when VERCEL_ENV is production",
      });
    }
    if (value.VERCEL_ENV === "production" && !value.SESSION_SECRET) {
      ctx.addIssue({
        code: "custom",
        path: ["SESSION_SECRET"],
        message: "SESSION_SECRET is required when VERCEL_ENV is production",
      });
    }
    if (value.VERCEL_ENV === "production" && !value.JWT_SECRET) {
      ctx.addIssue({
        code: "custom",
        path: ["JWT_SECRET"],
        message: "is required in production because the backend verifies admin BFF tokens",
      });
    }
    if (
      value.SESSION_SECRET &&
      value.JWT_SECRET &&
      value.SESSION_SECRET !== value.JWT_SECRET
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["JWT_SECRET"],
        message: "must match SESSION_SECRET so the backend can verify admin BFF tokens",
      });
    }
    if (value.VERCEL_ENV === "production" && !value.LOG_SALT) {
      ctx.addIssue({
        code: "custom",
        path: ["LOG_SALT"],
        message: "is required when VERCEL_ENV is production",
      });
    }
    if (value.VERCEL_ENV === "production" && !value.MONGODB_URI) {
      ctx.addIssue({
        code: "custom",
        path: ["MONGODB_URI"],
        message: "is required when VERCEL_ENV is production",
      });
    }
  });

const parsed = schema.safeParse(process.env);

if (!parsed.success) {
  const lines = parsed.error.issues.map(
    (issue) => `  - ${issue.path.join(".")}: ${issue.message}`
  );
  throw new Error(`Invalid environment configuration:\n${lines.join("\n")}`);
}

export const env = parsed.data;

// next.config, instrumentation and each route bundle get their own copy of
// this module, so the "warned" flag lives on globalThis to log once per process.
const globalForEnv = globalThis as unknown as {
  _logSaltWarned?: boolean;
  _mongoUriWarned?: boolean;
  _groqKeyWarned?: boolean;
  _deepseekKeyWarned?: boolean;
  _jwtSecretWarned?: boolean;
  _redisWarned?: boolean;
};

if (!env.SESSION_SECRET && !globalForEnv._jwtSecretWarned) {
  globalForEnv._jwtSecretWarned = true;
  console.warn(
    "[env] SESSION_SECRET is not set: /admin is locked and admin login returns 503. " +
      "Run `node scripts/create-admin.mjs` to generate one (required in production)."
  );
}

if (!env.DEEPSEEK_API_KEY && !globalForEnv._deepseekKeyWarned) {
  globalForEnv._deepseekKeyWarned = true;
  console.warn(
    "[env] DEEPSEEK_API_KEY is not set: /api/chat will answer with Groq only. " +
      "Set it in every environment (required in production)."
  );
}

if (!env.GROQ_API_KEY && !globalForEnv._groqKeyWarned) {
  globalForEnv._groqKeyWarned = true;
  console.warn(
    "[env] GROQ_API_KEY is not set: /api/chat has no fallback provider. " +
      "Set it in every environment (required in production)."
  );
}

if (!env.LOG_SALT && !globalForEnv._logSaltWarned) {
  globalForEnv._logSaltWarned = true;
  console.warn(
    "[env] LOG_SALT is not set: chat logs will omit the ipHash field. " +
      "Set it in every environment (required in production)."
  );
}

if (!env.MONGODB_URI && !globalForEnv._mongoUriWarned) {
  globalForEnv._mongoUriWarned = true;
  console.warn(
    "[env] MONGODB_URI is not set: contact and chat leads are not stored and " +
      "chat logs are off. Set it in every environment (required in production)."
  );
}

if (
  env.VERCEL_ENV === "production" &&
  !(env.UPSTASH_REDIS_REST_URL || env.KV_REST_API_URL) &&
  !globalForEnv._redisWarned
) {
  globalForEnv._redisWarned = true;
  console.warn(
    "[env] UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN are not set: chat token budget " +
      "and history are per-instance and reset on cold start; production-sensitive rate-limited routes " +
      "need Cloudflare shared bindings or Redis."
  );
}
