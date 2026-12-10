/**
 * Title Case for headings whose text is assembled at render time (an industry
 * or service name dropped into a fixed phrase). Static headings are written in
 * Title Case in the source; this only covers the interpolated ones.
 *
 * Articles, short conjunctions and short prepositions stay lowercase unless
 * they open or close the heading or follow a colon, question mark or dash.
 * Words that already carry an inner capital (AsNexa, iOS) and file or domain
 * names are left as written.
 */
const MINOR = new Set(["a", "an", "the", "and", "but", "or", "nor", "for", "yet", "as", "at", "by", "in", "of", "on", "per", "to", "via", "vs", "vs."]);
const ACRONYMS: Record<string, string> = { ai: "AI", mcp: "MCP", rag: "RAG", seo: "SEO", crm: "CRM", api: "API", faq: "FAQ", llm: "LLM", saas: "SaaS" };

function capitalise(word: string): string {
  const m = /^([^A-Za-z0-9]*)([\s\S]*)$/.exec(word);
  const pre = m?.[1] ?? "";
  const core = m?.[2] ?? "";
  if (!core) return word;
  const bare = core.replace(/[,.;:!?)"'”’]+$/, "");
  const acronym = ACRONYMS[bare.toLowerCase()];
  if (acronym && bare === bare.toLowerCase()) return pre + acronym + core.slice(bare.length);
  if (/[a-z][A-Z]/.test(core) || /[./@_]/.test(bare) || /^[0-9]/.test(core)) return word;
  return pre + core.split("-").map((p) => (p ? p[0].toUpperCase() + p.slice(1) : p)).join("-");
}

/** Title-cases several pieces that read as one heading, keeping the split. */
export function titleCaseParts(parts: string[]): string[] {
  const words: { part: number; start: number; end: number; text: string }[] = [];
  parts.forEach((s, part) => {
    for (const m of s.matchAll(/\S+/g)) words.push({ part, start: m.index, end: m.index + m[0].length, text: m[0] });
  });
  const out = [...parts];
  let opensClause = true;
  const next = words.map((w, i) => {
    const edge = opensClause || i === words.length - 1;
    opensClause = /[:?!—–]$/.test(w.text) || /^[—–]$/.test(w.text);
    return !edge && MINOR.has(w.text.toLowerCase()) && w.text === w.text.toLowerCase() ? w.text : capitalise(w.text);
  });
  for (let i = words.length - 1; i >= 0; i--) {
    const w = words[i];
    out[w.part] = out[w.part].slice(0, w.start) + next[i] + out[w.part].slice(w.end);
  }
  return out;
}

export const titleCase = (text: string): string => titleCaseParts([text])[0];
