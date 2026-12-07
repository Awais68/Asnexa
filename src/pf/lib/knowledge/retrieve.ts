// ─────────────────────────────────────────────────────────────
// Picks the knowledge sections a question needs.
//
// Plain module (no server-only, no "@/" imports) so scripts/eval-chat.ts can
// run it directly; the route reaches it through lib/assistant-knowledge.ts,
// which carries the server-only guard.
// ─────────────────────────────────────────────────────────────

import { createBm25Index } from "./bm25.ts";
import { knowledgeSections, type KnowledgeSection } from "./sections.ts";

export const TOP_SECTIONS = 6;
/**
 * Long service pages are cut into several sections that all share their
 * vocabulary; without a cap one page can take every slot and crowd out the
 * page that answers the question most directly.
 */
export const MAX_PER_PAGE = 2;

const index = createBm25Index(knowledgeSections);

/** Shown when nothing matched, e.g. "tell me about him". Not cited. */
const FALLBACK_IDS = ["site:bio", "site:faq", "site:skills"];

export type Retrieved = { section: KnowledgeSection; score: number };

/**
 * The best sections for `query` that fit in `charBudget`, at most
 * TOP_SECTIONS. `matched` is false when the fallback set was used.
 */
export function retrieveSections(
  query: string,
  charBudget: number
): { sections: Retrieved[]; matched: boolean } {
  const ranked = index.search(query);
  const pool: Retrieved[] = ranked.length
    ? ranked.map(({ doc, score }) => ({ section: doc, score }))
    : knowledgeSections
        // A long section is split into ":1", ":2"...; the first part leads.
        .filter((s) => FALLBACK_IDS.some((id) => s.id === id || s.id === `${id}:1`))
        .map((section) => ({ section, score: 0 }));

  const sections: Retrieved[] = [];
  const perPage = new Map<string, number>();
  let used = 0;
  for (const r of pool) {
    if (sections.length >= TOP_SECTIONS) break;
    if (used + r.section.body.length > charBudget) continue;
    const onPage = perPage.get(r.section.url) ?? 0;
    if (onPage >= MAX_PER_PAGE) continue;
    perPage.set(r.section.url, onPage + 1);
    sections.push(r);
    used += r.section.body.length;
  }
  return { sections, matched: ranked.length > 0 };
}

/** A page the answer was grounded in, shown as a citation. */
export type Source = { title: string; url: string; score: number };

/** Retrieved sections as citations: one per page, best first. */
export function toSources(sections: Retrieved[], max = 5): Source[] {
  const byUrl = new Map<string, Source>();
  for (const { section, score } of sections) {
    const prev = byUrl.get(section.url);
    if (!prev || score > prev.score) {
      byUrl.set(section.url, {
        title: section.pageTitle,
        url: section.url,
        score: Math.round(score * 100) / 100,
      });
    }
  }
  return [...byUrl.values()].sort((a, b) => b.score - a.score).slice(0, max);
}
