/**
 * Case study content. Every entry starts as `draft: true` and `noindex: true`.
 * Drafts are excluded from the sitemap (see sitemap.ts) and carry
 * <meta name="robots" content="noindex"> on their page.
 *
 * Names and metrics are TODO until confirmed by the user — do not invent them
 * from audit data or project descriptions.
 */

export interface CaseStudy {
  slug: string;
  /** Display title. Use the client/project name once confirmed. */
  title: string;
  /** One-line summary for cards and meta description. */
  summary: string;
  /** Service area this study belongs to. */
  service: string;
  /** Industry vertical. */
  industry: string;
  draft: boolean;
  noindex: boolean;
  /** Measurable outcomes. All TODO until real numbers are available. */
  metrics: { label: string; value: string }[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "case-study-voice-agent",
    title: "TODO: Voice Agent Case Study",
    summary: "TODO: summary",
    service: "ai-voice-agents",
    industry: "healthcare",
    draft: true,
    noindex: true,
    metrics: [
      { label: "TODO: metric 1", value: "TODO" },
      { label: "TODO: metric 2", value: "TODO" },
    ],
  },
  {
    slug: "case-study-rag-chatbot",
    title: "TODO: RAG Chatbot Case Study",
    summary: "TODO: summary",
    service: "rag-chatbots",
    industry: "TODO",
    draft: true,
    noindex: true,
    metrics: [
      { label: "TODO: metric 1", value: "TODO" },
      { label: "TODO: metric 2", value: "TODO" },
    ],
  },
  {
    slug: "case-study-automation",
    title: "TODO: Automation Case Study",
    summary: "TODO: summary",
    service: "ai-automation",
    industry: "TODO",
    draft: true,
    noindex: true,
    metrics: [
      { label: "TODO: metric 1", value: "TODO" },
      { label: "TODO: metric 2", value: "TODO" },
    ],
  },
];
