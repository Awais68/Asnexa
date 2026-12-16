import { after } from "next/server";
import { buildSystemPrompt } from "@/pf/lib/assistant-knowledge";
import {
  createLeadTool,
  LEAD_ALREADY_CAPTURED_INSTRUCTIONS,
  type LeadArgs,
} from "@/pf/lib/chat-lead-tool";
import { ipHashField, isNoMatch, logChat } from "@/pf/lib/chat-logs";
import {
  loadConversation,
  newSessionId,
  readSessionCookie,
  readUserMessage,
  saveConversation,
  sessionCookieHeader,
} from "@/pf/lib/chat-session";
import { estimateTokens, isOverBudget, recordSpend } from "@/pf/lib/chat-budget";
import { clientIp, createRateLimiter, rateLimitResponse } from "@/pf/lib/rate-limit";
import { encodeEvent } from "@/pf/lib/chat-stream";
import { GREETINGS, readGreetingIndex } from "@/pf/lib/chat-voice";
import { env } from "@/pf/lib/env";
import { readCapped } from "@/pf/lib/csp-report";
import { recordLead } from "@/pf/lib/leads";
import {
  LlmError,
  selectProviders,
  streamWithFallback,
  type LlmMessage,
} from "@/pf/lib/llm";

/**
 * Assistant endpoint powering <AssistantWidget />.
 *
 * Streams a chat completion (DeepSeek, falling back to Groq; see
 * src/lib/llm.ts) back as plain text chunks so the widget can render tokens
 * as they arrive. The provider API keys never leave the server.
 */

function errorResponse(message: string, status: number) {
  return Response.json({ error: message }, { status });
}

function secondsUntilUtcMidnight(now = new Date()) {
  const midnight = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1);
  return Math.ceil((midnight - now.getTime()) / 1000);
}

// ── Per-IP rate limit ─────────────────────────────────────────
// The endpoint is public and spends a shared provider quota, so one visitor
// must not be able to exhaust it. The daily token budget (chat-budget.ts)
// caps everyone together. 20 per minute: the Workers binding shares the count
// across isolates; Upstash (when configured) or memory backs it up.
const isRateLimited = createRateLimiter({
  name: "chat",
  limit: 20,
  windowMs: 60_000,
  binding: { name: "CHAT_RATE_LIMITER", periodSeconds: 60 },
  requireShared: process.env.NODE_ENV === "production",
});
/**
 * Leads saved per IP. The model decides when to call capture_lead, so a
 * prompt-injected conversation could otherwise fill /admin/leads.
 */
const isLeadLimited = createRateLimiter({
  name: "lead",
  limit: 3,
  windowMs: 60 * 60_000,
  binding: { name: "LEAD_RATE_LIMITER", periodSeconds: 60 },
  requireShared: process.env.NODE_ENV === "production",
});

// ── Same-origin check ─────────────────────────────────────────
// Only the site's own widget may call this endpoint. Browsers always send
// Origin on cross-origin POSTs; same-origin fetches send Origin or Referer.
// A request with neither (curl, scripts) is rejected.
function isSameOrigin(request: Request) {
  const host =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!host) return false;

  const source =
    request.headers.get("origin") ?? request.headers.get("referer");
  if (!source) return false;

  try {
    return new URL(source).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  const startedAt = Date.now();

  if (!isSameOrigin(request)) {
    return errorResponse("Forbidden.", 403);
  }

  const providers = selectProviders(env);
  if (providers.length === 0) {
    return errorResponse(
      "The chat assistant is not configured in this environment.",
      503
    );
  }

  const rate = await isRateLimited(clientIp(request));
  if (rate.unavailable) {
    return errorResponse("The assistant is temporarily unavailable. Please retry shortly.", 503);
  }
  if (rate.limited) {
    return rateLimitResponse(
      "You're sending messages faster than the assistant can keep up. Please wait a moment.",
      rate.retryAfter
    );
  }

  if (await isOverBudget()) {
    return rateLimitResponse(
      "The assistant has answered all the questions it can for today. Please email asnexatechnologies@gmail.com and we'll reply directly.",
      secondsUntilUtcMidnight()
    );
  }

  const text = await readCapped(request, 8 * 1024);
  if (text === null) return errorResponse("Request body is too large.", 413);

  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return errorResponse("Invalid JSON body.", 400);
  }

  // Only the new question is taken from the client. Earlier turns come from
  // the server-side store, so the browser can't put words in the
  // assistant's mouth.
  const question = readUserMessage(body);
  if (!question) {
    return errorResponse("`message` must be a non-empty string.", 400);
  }

  const existingSession = readSessionCookie(request);
  const sessionId = existingSession ?? newSessionId();
  // `reset` (sent with the first question after the widget opens or "New
  // conversation") can only clear history, never add to it.
  // `leadCaptured` survives a reset so "New conversation" can't re-arm the
  // lead tool.
  const stored = existingSession
    ? await loadConversation(sessionId)
    : { turns: [], leadCaptured: false };
  // A reset also names which of the fixed greetings the widget showed, so
  // the model sees its own opening question. Only an index is accepted, so
  // the browser still can't write the assistant's words.
  const reset = (body as { reset?: unknown }).reset === true;
  const greeting = reset ? readGreetingIndex((body as { greeting?: unknown }).greeting) : null;
  const conversation = reset
    ? {
        ...stored,
        turns:
          greeting === null ? [] : [{ role: "assistant" as const, content: GREETINGS[greeting] }],
      }
    : stored;
  const history = [...conversation.turns, { role: "user" as const, content: question }];

  // Retrieve only the knowledge topics this conversation needs, the full base
  // exceeds the free tier's per-request token cap. Only the visitor's own
  // words drive retrieval.
  const { prompt: systemPrompt, sources } = buildSystemPrompt(
    history
      .filter((m) => m.role === "user")
      .map((m) => m.content)
      .join(" ")
  );

  // The lead tool is offered until one lead is captured per conversation.
  // Both providers offer it and append its prompt; a model that rejects
  // function calling is told instead that it cannot save contact details.
  let capturedLead: LeadArgs | null = null;
  const tools = conversation.leadCaptured
    ? []
    : [
        createLeadTool({
          question,
          save: async (lead) => {
            const leadRate = await isLeadLimited(clientIp(request));
            return !leadRate.limited && !leadRate.unavailable && recordLead(lead);
          },
          onCaptured: (lead) => {
            capturedLead = lead;
          },
        }),
      ];

  const messages: LlmMessage[] = [
    {
      role: "system",
      content: tools.length ? systemPrompt : systemPrompt + "\n" + LEAD_ALREADY_CAPTURED_INSTRUCTIONS,
    },
    ...history,
  ];

  let answer;
  try {
    answer = await streamWithFallback(providers, messages, { tools });
  } catch (err) {
    const status = err instanceof LlmError ? err.status : 502;
    console.error("[chat] no provider answered", {
      name: err instanceof Error ? err.name : "UnknownError",
      status,
    });
    // 429 = too many requests, 413 = over the tokens-per-minute allowance.
    // Pass the status through rather than flattening everything to 502, so the
    // browser and any monitoring can tell "slow down" apart from "broken".
    const throttled = status === 429 || status === 413;
    return errorResponse(
      throttled
        ? "The assistant is handling a lot of questions right now. Please try again in a few seconds."
        : "The assistant hit an error. Please try again, or email asnexatechnologies@gmail.com.",
      throttled ? 429 : 502
    );
  }

  const upstreamModel = answer.model;
  console.info(`[chat] answered by ${answer.provider} (${answer.model})`);

  // The full answer, collected as it streams, for the chat log.
  const answerParts: string[] = [];
  let finishedAt = 0;
  let markStreamDone: () => void = () => {};
  const streamDone = new Promise<void>((resolve) => {
    markStreamDone = resolve;
  });

  const tokens = answer.tokens;
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const encoder = new TextEncoder();
      try {
        for await (const token of tokens) {
          answerParts.push(token);
          controller.enqueue(encoder.encode(token));
        }
        // Saved before the stream closes, so a quick follow-up question
        // always sees this turn.
        const lead = capturedLead as LeadArgs | null;
        await saveConversation(sessionId, {
          leadCaptured: conversation.leadCaptured || lead !== null,
          turns: [...history, { role: "assistant", content: answerParts.join("") }],
        });
        if (lead) controller.enqueue(encoder.encode(encodeEvent({ lead: { email: lead.email } })));
        controller.close();
      } catch (err) {
        console.error("[chat] stream error", {
          name: err instanceof Error ? err.name : "UnknownError",
        });
        controller.error(err);
      } finally {
        finishedAt = Date.now();
        markStreamDone();
      }
    },
    async cancel() {
      // The visitor closed the widget mid-answer; log what was sent and
      // close the upstream connection.
      finishedAt = Date.now();
      markStreamDone();
      await tokens.return();
    },
  });

  // Fire-and-forget: runs once the stream has ended and never delays or
  // fails the response (logChat swallows its own errors).
  after(async () => {
    await streamDone;
    const answerText = answerParts.join("");
    await recordSpend(
      estimateTokens(messages.map((m) => m.content).join("")) + estimateTokens(answerText)
    );
    await logChat({
      sessionId,
      question,
      matchedSections: sources,
      matchCount: sources.length,
      noMatch: isNoMatch(sources),
      answer: answerText,
      model: upstreamModel,
      latencyMs: (finishedAt || Date.now()) - startedAt,
      ...ipHashField(clientIp(request)),
      userAgent: (request.headers.get("user-agent") ?? "").slice(0, 300),
    });
  });

  const headers = new Headers({
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "no-store, no-transform",
    "X-Accel-Buffering": "no",
    // The body is a plain token stream, so the sections the answer was
    // grounded in travel as URI-encoded JSON in a header instead.
    "X-Chat-Sources": encodeURIComponent(JSON.stringify(sources)),
  });
  if (!existingSession) {
    headers.append("Set-Cookie", sessionCookieHeader(sessionId));
  }

  return new Response(stream, { headers });
}
