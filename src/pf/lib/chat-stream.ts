// ─────────────────────────────────────────────────────────────
// Wire format of the /api/chat response body, shared by the route and the
// widget. The body is the answer as plain text; events the widget needs
// once the answer is done (e.g. a captured lead) follow a record separator
// (U+001E) as one JSON object, which a model never emits in prose.
// ─────────────────────────────────────────────────────────────

export const EVENT_SEPARATOR = "\u001e";

export type ChatStreamEvent = { lead?: { email: string } };

export function encodeEvent(event: ChatStreamEvent) {
  return EVENT_SEPARATOR + JSON.stringify(event);
}

/** Splits what has streamed so far into the visible answer and the event. */
export function splitChatStream(raw: string): { text: string; event: ChatStreamEvent | null } {
  const at = raw.indexOf(EVENT_SEPARATOR);
  if (at === -1) return { text: raw, event: null };
  let event: ChatStreamEvent | null = null;
  try {
    const parsed: unknown = JSON.parse(raw.slice(at + 1));
    if (typeof parsed === "object" && parsed !== null) event = parsed as ChatStreamEvent;
  } catch {
    // Still arriving, or malformed; the text before the separator is final.
  }
  return { text: raw.slice(0, at), event };
}
