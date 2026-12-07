// ─────────────────────────────────────────────────────────────
// Chat completion providers for /api/chat.
//
// DeepSeek is the primary provider and Groq the automatic fallback. Both
// speak the OpenAI streaming format, so each provider only differs in URL,
// key, models and request extras. A provider counts as having answered once
// it emits its first content token; until then, an error or a slow start
// moves the request on to the next provider.
// ─────────────────────────────────────────────────────────────

export type ProviderName = "deepseek" | "groq";

export type LlmMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

export type LlmStream = {
  model: string;
  /** Plain content tokens, already unwrapped from the SSE envelope. */
  tokens: AsyncGenerator<string, void, undefined>;
};

/**
 * A function the model may call mid-answer. `execute` gets the raw JSON
 * argument string and returns the text sent back to the model as the tool
 * result; it should not throw.
 */
export type ChatTool = {
  name: string;
  description: string;
  /** JSON Schema for the arguments object. */
  parameters: Record<string, unknown>;
  execute(rawArguments: string): Promise<string>;
  /** Appended to the system prompt when the tool is offered to the model. */
  instructions?: string;
  /**
   * Appended instead when the model answers without the tool (a fallback
   * model that rejects function calling), so it doesn't pretend to use it.
   */
  unavailableInstructions?: string;
};

export type StreamOptions = {
  /** Offered to the model; both providers support function calling. */
  tools?: ChatTool[];
};

export interface LlmProvider {
  name: ProviderName;
  /**
   * Resolves once the upstream accepted the request and its body is
   * streaming; rejects with an LlmError otherwise.
   */
  stream(
    messages: LlmMessage[],
    signal?: AbortSignal,
    options?: StreamOptions
  ): Promise<LlmStream>;
}

/** An upstream failure, carrying the HTTP status to report to the browser. */
export class LlmError extends Error {
  constructor(
    message: string,
    readonly status: number
  ) {
    super(message);
    this.name = "LlmError";
  }
}

const MAX_REPLY_TOKENS = 700;
const REQUEST_TIMEOUT_MS = 45_000;
export const FIRST_TOKEN_TIMEOUT_MS = 15_000;

export type ToolCall = { id: string; name: string; arguments: string };

export type SseEvent =
  | { type: "token"; text: string }
  | { type: "tool_calls"; calls: ToolCall[] };

/** Unwraps an OpenAI-style SSE body into content tokens. */
export async function* readSseTokens(
  body: ReadableStream<Uint8Array>
): AsyncGenerator<string, void, undefined> {
  for await (const event of readSseEvents(body)) {
    if (event.type === "token") yield event.text;
  }
}

/**
 * Unwraps an OpenAI-style SSE body into content tokens and, once the stream
 * ends, the tool calls the model made. Tool call arguments arrive as JSON
 * fragments spread over many chunks, keyed by `index`, and are joined here.
 */
export async function* readSseEvents(
  body: ReadableStream<Uint8Array>
): AsyncGenerator<SseEvent, void, undefined> {
  const calls: ToolCall[] = [];
  for await (const delta of readSseDeltas(body)) {
    if (typeof delta.content === "string" && delta.content.length > 0) {
      yield { type: "token", text: delta.content };
    }
    if (!Array.isArray(delta.tool_calls)) continue;
    for (const part of delta.tool_calls as Record<string, unknown>[]) {
      const index = typeof part.index === "number" ? part.index : calls.length;
      const fn = (part.function ?? {}) as Record<string, unknown>;
      const call = (calls[index] ??= { id: "", name: "", arguments: "" });
      if (typeof part.id === "string") call.id = part.id;
      if (typeof fn.name === "string") call.name += fn.name;
      if (typeof fn.arguments === "string") call.arguments += fn.arguments;
    }
  }
  const complete = calls.filter((c) => c && c.name);
  if (complete.length) yield { type: "tool_calls", calls: complete };
}

async function* readSseDeltas(
  body: ReadableStream<Uint8Array>
): AsyncGenerator<Record<string, unknown>, void, undefined> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) return;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      // The final element may be a partial line, keep it for the next chunk.
      buffer = lines.pop() ?? "";

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith("data:")) continue;

        const data = trimmed.slice(5).trim();
        if (data === "[DONE]") return;

        let delta: unknown;
        try {
          delta = JSON.parse(data)?.choices?.[0]?.delta;
        } catch {
          // Skip malformed keep-alive or partial payloads.
          continue;
        }
        if (typeof delta === "object" && delta !== null) {
          yield delta as Record<string, unknown>;
        }
      }
    }
  } finally {
    // Also runs when the consumer stops early, e.g. the visitor closed the
    // widget, so the upstream connection is not left open.
    await reader.cancel().catch(() => {});
  }
}

function requestSignal(signal?: AbortSignal) {
  const timeout = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
  return signal ? AbortSignal.any([signal, timeout]) : timeout;
}

function toolDefinitions(tools: ChatTool[]) {
  return tools.map(({ name, description, parameters }) => ({
    type: "function",
    function: { name, description, parameters },
  }));
}

/** Appends text to the system message, or adds one when there is none. */
export function withSystemText(messages: LlmMessage[], text: string): LlmMessage[] {
  if (!text) return messages;
  const index = messages.findIndex((m) => m.role === "system");
  if (index === -1) return [{ role: "system", content: text }, ...messages];
  return messages.map((m, i) =>
    i === index ? { ...m, content: `${m.content}\n${text}` } : m
  );
}

/** System prompt additions for a request that offers `tools`, or answers without them. */
function toolPrompt(tools: ChatTool[], offered: boolean) {
  return tools
    .map((t) => (offered ? t.instructions : t.unavailableInstructions) ?? "")
    .filter(Boolean)
    .join("\n");
}

/**
 * Streams the first answer; if it ends in tool calls, runs them and
 * streams the follow-up answer that sees their results. One round only:
 * `followUp` must request the answer with `tool_choice: "none"`.
 */
async function* withTools(
  messages: LlmMessage[],
  first: ReadableStream<Uint8Array>,
  tools: ChatTool[],
  followUp: (messages: Record<string, unknown>[]) => Promise<ReadableStream<Uint8Array>>
): AsyncGenerator<string, void, undefined> {
  const said: string[] = [];
  let calls: ToolCall[] = [];
  for await (const event of readSseEvents(first)) {
    if (event.type === "token") {
      said.push(event.text);
      yield event.text;
    } else {
      calls = event.calls;
    }
  }
  if (!calls.length) return;

  // Each tool runs at most once per request: a prompt-injected reply
  // asking for fifteen capture_lead calls gets one.
  const ran = new Set<string>();
  const results = await Promise.all(
    calls.map(async (call) => {
      const tool = tools.find((t) => t.name === call.name);
      if (!tool) return `error: unknown tool ${call.name}`;
      if (ran.has(tool.name)) return `error: ${tool.name} can only be called once per message`;
      ran.add(tool.name);
      return tool.execute(call.arguments).catch(() => "error: the tool failed");
    })
  );

  const body = await followUp([
    ...messages,
    {
      role: "assistant",
      content: said.join(""),
      tool_calls: calls.map((c) => ({
        id: c.id,
        type: "function",
        function: { name: c.name, arguments: c.arguments },
      })),
    },
    ...calls.map((c, i) => ({ role: "tool", tool_call_id: c.id, content: results[i] })),
  ]);
  yield* readSseTokens(body);
}

// ── DeepSeek ──────────────────────────────────────────────────

const DEEPSEEK_URL = "https://api.deepseek.com/chat/completions";
const DEEPSEEK_MODEL = "deepseek-chat";

export function createDeepSeekProvider(apiKey: string): LlmProvider {
  async function post(
    payload: Record<string, unknown>,
    signal: AbortSignal | undefined
  ): Promise<ReadableStream<Uint8Array>> {
    let res: Response;
    try {
      res = await fetch(DEEPSEEK_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: DEEPSEEK_MODEL,
          temperature: 0.4,
          max_tokens: MAX_REPLY_TOKENS,
          stream: true,
          ...payload,
        }),
        signal: requestSignal(signal),
      });
    } catch (err) {
      throw new LlmError(`DeepSeek request failed: ${String(err)}`, 502);
    }

    if (!res.ok || !res.body) {
      const detail = await res.text().catch(() => "");
      throw new LlmError(
        `DeepSeek responded ${res.status}: ${detail.slice(0, 500)}`,
        res.status
      );
    }
    return res.body;
  }

  return {
    name: "deepseek",
    async stream(messages, signal, options) {
      const tools = options?.tools ?? [];
      if (!tools.length) {
        return { model: DEEPSEEK_MODEL, tokens: readSseTokens(await post({ messages }, signal)) };
      }
      const prompted = withSystemText(messages, toolPrompt(tools, true));
      const body = await post({ messages: prompted, tools: toolDefinitions(tools) }, signal);
      return {
        model: DEEPSEEK_MODEL,
        tokens: withTools(prompted, body, tools, (followUp) =>
          post({ messages: followUp, tools: toolDefinitions(tools), tool_choice: "none" }, signal)
        ),
      };
    },
  };
}

// ── Groq ──────────────────────────────────────────────────────

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

/**
 * Models are tried in order. Groq retires models on a rolling basis (this
 * endpoint was dead for a while because `llama-3.3-70b-versatile` was
 * decommissioned and every request 404'd), so a single hardcoded id is a
 * single point of failure. GROQ_MODEL, when set, is tried first.
 */
const GROQ_MODELS = [
  "openai/gpt-oss-120b",
  "openai/gpt-oss-20b",
  "qwen/qwen3.8-27b",
];

/** Reasoning models accept `reasoning_effort`; sending it elsewhere 400s. */
const REASONING_MODELS = /^(openai\/gpt-oss|qwen\/qwen3)/;

export function createGroqProvider(
  apiKey: string,
  preferredModel?: string
): LlmProvider {
  const models = [preferredModel, ...GROQ_MODELS].filter(
    (m): m is string => Boolean(m)
  );

  async function post(
    model: string,
    payload: Record<string, unknown>,
    signal: AbortSignal | undefined
  ): Promise<Response> {
    return fetch(GROQ_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        temperature: 0.4,
        max_tokens: MAX_REPLY_TOKENS,
        stream: true,
        // Keeps the silent "thinking" phase short on reasoning models,
        // which otherwise emit hundreds of `delta.reasoning` chunks the
        // widget discards, leaving the visitor staring at the typing dots.
        ...(REASONING_MODELS.test(model) ? { reasoning_effort: "low" } : {}),
        ...payload,
      }),
      signal: requestSignal(signal),
    });
  }

  return {
    name: "groq",
    async stream(messages, signal, options) {
      const tools = options?.tools ?? [];
      const prompted = withSystemText(messages, toolPrompt(tools, true));
      // Without the tool, the model is told it cannot save anything, so a
      // fallback answer never claims a lead was recorded.
      const unprompted = withSystemText(messages, toolPrompt(tools, false));
      let lastStatus = 502;

      for (const model of models) {
        let res: Response;
        let usedTools = tools.length > 0;
        try {
          res = await post(
            model,
            usedTools
              ? { messages: prompted, tools: toolDefinitions(tools) }
              : { messages: unprompted },
            signal
          );
          // A model without function calling rejects `tools` with a 400;
          // answer without them rather than giving up on the model.
          if (usedTools && res.status === 400) {
            const detail = await res.text().catch(() => "");
            console.warn(`[chat] Groq ${model} rejected tools: ${detail.slice(0, 300)}`);
            usedTools = false;
            res = await post(model, { messages: unprompted }, signal);
          }
        } catch (err) {
          // The caller gave up on this request, do not burn the other models.
          if (signal?.aborted) throw err;
          console.error(`[chat] Groq request failed for ${model}:`, err);
          lastStatus = 502;
          continue;
        }

        if (res.ok && res.body) {
          if (!usedTools) return { model, tokens: readSseTokens(res.body) };
          return {
            model,
            tokens: withTools(prompted, res.body, tools, async (followUp) => {
              const next = await post(
                model,
                { messages: followUp, tools: toolDefinitions(tools), tool_choice: "none" },
                signal
              );
              if (!next.ok || !next.body) {
                throw new LlmError(`Groq follow-up responded ${next.status}`, next.status);
              }
              return next.body;
            }),
          };
        }

        lastStatus = res.status;
        const detail = await res.text().catch(() => "");
        console.error(
          `[chat] Groq responded ${res.status} for ${model}: ${detail.slice(0, 500)}`
        );

        // 404/400 means the model is gone or renamed, the next one may still
        // work. Rate limits apply to the whole account, so retrying another
        // model just burns the remaining quota.
        if (res.status === 429 || res.status === 413) break;
      }

      throw new LlmError(`Groq failed with ${lastStatus}`, lastStatus);
    },
  };
}

// ── Selection and fallback ────────────────────────────────────

export type ProviderConfig = {
  CHAT_PROVIDER?: ProviderName;
  DEEPSEEK_API_KEY?: string;
  GROQ_API_KEY?: string;
  GROQ_MODEL?: string;
};

/**
 * The providers to try, in order. CHAT_PROVIDER=deepseek (the default) tries
 * DeepSeek and falls back to Groq; CHAT_PROVIDER=groq uses Groq alone.
 * Providers without a key are skipped.
 */
export function selectProviders(config: ProviderConfig): LlmProvider[] {
  const deepseek = config.DEEPSEEK_API_KEY
    ? createDeepSeekProvider(config.DEEPSEEK_API_KEY)
    : null;
  const groq = config.GROQ_API_KEY
    ? createGroqProvider(config.GROQ_API_KEY, config.GROQ_MODEL)
    : null;

  const order =
    (config.CHAT_PROVIDER ?? "deepseek") === "groq" ? [groq] : [deepseek, groq];
  return order.filter((p): p is LlmProvider => p !== null);
}

export type ChatAnswer = {
  provider: ProviderName;
  model: string;
  tokens: AsyncGenerator<string, void, undefined>;
};

async function* prepend(
  first: string,
  rest: AsyncGenerator<string, void, undefined>
): AsyncGenerator<string, void, undefined> {
  try {
    yield first;
    yield* rest;
  } finally {
    // Closing this generator before it reaches `yield* rest` would otherwise
    // leave the upstream reader open.
    await rest.return();
  }
}

/**
 * Streams from the first provider that produces a content token. A provider
 * that errors, or (when another provider is left to try) stays silent for
 * `firstTokenTimeoutMs`, is abandoned for the next one. Rejects with the last
 * provider's LlmError when none answers.
 */
export async function streamWithFallback(
  providers: LlmProvider[],
  messages: LlmMessage[],
  {
    firstTokenTimeoutMs = FIRST_TOKEN_TIMEOUT_MS,
    tools,
  }: { firstTokenTimeoutMs?: number; tools?: ChatTool[] } = {}
): Promise<ChatAnswer> {
  let lastError = new LlmError("No chat provider is configured.", 503);

  for (const [index, provider] of providers.entries()) {
    const isLast = index === providers.length - 1;
    const controller = new AbortController();
    const timer = isLast
      ? undefined
      : setTimeout(() => controller.abort(), firstTokenTimeoutMs);

    try {
      const { model, tokens } = await provider.stream(
        messages,
        controller.signal,
        { tools }
      );
      const first = await tokens.next();
      clearTimeout(timer);

      if (first.done) {
        throw new LlmError(`${provider.name} returned an empty answer`, 502);
      }
      return { provider: provider.name, model, tokens: prepend(first.value, tokens) };
    } catch (err) {
      clearTimeout(timer);
      const timedOut = controller.signal.aborted;
      // Free the socket if the provider was still connecting or streaming.
      controller.abort();

      if (timedOut) {
        lastError = new LlmError(
          `${provider.name} sent no token within ${firstTokenTimeoutMs}ms`,
          504
        );
      } else if (err instanceof LlmError) {
        lastError = err;
      } else {
        lastError = new LlmError(`${provider.name} failed: ${String(err)}`, 502);
      }

      if (!isLast) {
        console.warn(
          `[chat] ${provider.name} failed, falling back: ${lastError.message}`
        );
      }
    }
  }

  throw lastError;
}
