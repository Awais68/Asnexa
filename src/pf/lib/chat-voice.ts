// ─────────────────────────────────────────────────────────────
// The assistant's voice: opening lines and the phrases it must never use.
//
// Shared by the widget (which shows a greeting) and the chat route (which
// puts the same greeting into the model's history, so a visitor answering
// "a project" to the opening question is understood). Client-safe: no
// knowledge base, no secrets.
// ─────────────────────────────────────────────────────────────

/**
 * Opening lines, one picked at random per conversation. Each is one or two
 * short lines and ends with a single real question.
 */
export const GREETINGS = [
  "Hey, thanks for stopping by. Are you planning something, or just having a look around?",
  "Hi there, glad you found us. What are you building at the moment?",
  "Hello. Got a project in mind, or are you still at the idea stage?",
] as const;

export function randomGreetingIndex(random: () => number = Math.random) {
  return Math.floor(random() * GREETINGS.length) % GREETINGS.length;
}

/** The greeting index a request names, or null when it is not a valid one. */
export function readGreetingIndex(value: unknown): number | null {
  return typeof value === "number" && Number.isInteger(value) && value >= 0 && value < GREETINGS.length
    ? value
    : null;
}

/**
 * Generic chatbot phrasing that breaks the studio voice, by label. Matched
 * case-insensitively, with curly apostrophes folded to straight ones.
 */
export const BANNED_PHRASES: Record<string, RegExp> = {
  "as an ai": /\bas an ai\b/,
  "as an assistant": /\bas an assistant\b/,
  "i'm an ai": /\bi(?:'m| am) an ai\b/,
  "i'm just a bot/assistant": /\bi(?:'m| am) (?:just|only|merely) (?:a|an) (?:ai |virtual |chat)?(?:bot|assistant)\b/,
  "ai assistant": /\bai assistant\b/,
  "language model": /\blanguage model\b/,
  "i can tell you about": /\bi can tell you about\b/,
  "don't have access": /\b(?:don't|do not|doesn't|does not) have access\b/,
  "how can i assist you": /\bhow can i assist you\b/,
};

/** Labels of the banned phrases in `text`, empty when it is clean. */
export function findBannedPhrases(text: string): string[] {
  const normalised = text.toLowerCase().replace(/[\u2018\u2019]/g, "'");
  return Object.entries(BANNED_PHRASES)
    .filter(([, pattern]) => pattern.test(normalised))
    .map(([label]) => label);
}

/**
 * Replies that claim or imply a human is typing, by label. Checked on the
 * answers to "are you a bot?" and "is this a real person?".
 */
export const IMPLIES_HUMAN: Record<string, RegExp> = {
  "denies being a bot": /\b(?:i|we)(?:'m| am|'re| are) not (?:a |an )?(?:bot|ai|robot|chatbot|machine|automated)\b/,
  "claims to be a person": /\b(?:i|we)(?:'m| am|'re| are) (?:a |an )?(?:real |actual )?(?:person|human|people|humans)\b/,
  "claims to be awais": /\bi(?:'m| am) awais\b/,
  "a real person here": /\b(?:real|actual) (?:person|human) (?:here|on this end|on the other end)\b/,
};

/** Labels of the human-implying claims in `text`, empty when it is honest. */
export function findHumanClaims(text: string): string[] {
  const normalised = text.toLowerCase().replace(/[\u2018\u2019]/g, "'");
  return Object.entries(IMPLIES_HUMAN)
    .filter(([, pattern]) => pattern.test(normalised))
    .map(([label]) => label);
}
