/**
 * Service pages that were merged into another page. next.config.ts turns each
 * entry into a 301 from /services/<from> to /services/<to>; the merged route
 * skips <from> when prerendering, so it is not in the sitemap either, and
 * internal links use serviceHref() to point straight at the target.
 *
 * No `@/` aliases: next.config.ts loads this file outside the bundler.
 */
export const SERVICE_SLUG_REDIRECTS: Readonly<Record<string, string>> = {
  // Both pages targeted "AI voice agents"; /services/ai-voice-agents has ~3x the content.
  "voice-ai-agents": "ai-voice-agents",
  // Same intent as /services/rag-chatbots, the page in the main service catalogue.
  "rag-chatbot-development": "rag-chatbots",
};

/** The canonical URL path of a service page, after any merge. */
export function serviceHref(slug: string): string {
  return `/services/${SERVICE_SLUG_REDIRECTS[slug] ?? slug}`;
}
