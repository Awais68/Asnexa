/**
 * Insights hub. Archetype F (pinned timeline / process hero).
 *
 * No article route exists yet, so every entry carries `status: "drafting"`
 * and the card renders as a non-link. Nothing on this page links into a 404,
 * and nothing claims to be published that is not.
 */
import type { Article, FaqEntry, Phase, Stat } from "@/content/ds/kit-types";
import type { HeroContent } from "@/components/archetypes/types";
import { pageHeroes } from "../hero";

export const insightsHero: HeroContent = {
  eyebrow: "Insights",
  titleLines: ["Notes From the", "Half of AI Work"],
  accentLine: "Nobody Demos.",
  lead:
    "We write about evaluation sets, retrieval that returns the wrong passage, integration surfaces and the governance conversation that decides whether anything ships. Long, specific, and occasionally about something that did not work.",
  primary: { label: "Talk to us instead", href: "/contact" },
  secondary: { label: "What we publish", href: "#standards" },
  image: {
    photoKey: "insights-hero",
    alt: "An open notebook and pen on a dark desk",
  },
  media: pageHeroes.insights,
};

/** The editorial process, as the pinned timeline beside the hero. */
export const editorialProcess: Phase[] = [
  {
    title: "It Starts as a Problem We Hit",
    body: "Every piece begins with something that cost us time on a real engagement — a retrieval failure we did not predict, an evaluation design that turned out to be measuring the wrong thing.",
    output: "A working note, usually written while still annoyed.",
  },
  {
    title: "We Check It Generalises",
    body: "One occurrence is an anecdote. We hold a draft until the same problem has appeared in a second context, or until we can explain mechanically why it will.",
    output: "A claim we are willing to defend in a comments thread.",
  },
  {
    title: "Client Specifics Come Out",
    body: "Anything identifying a client, their data or their systems is removed and the example rebuilt generically. If a piece cannot survive that, it does not get written.",
    output: "A draft containing no client-identifying detail.",
  },
  {
    title: "Someone Argues With It",
    body: "A second engineer reads it specifically to disagree. Pieces that only survive because nobody checked the reasoning are the ones that age worst.",
    output: "A reviewed draft, often considerably shorter.",
  },
  {
    title: "It Gets a Date and Stays Fixed",
    body: "Published with a date. Material changes are appended as updates rather than edited in silently, because quietly rewriting a bad prediction is how a blog becomes worthless.",
    output: "A dated article with a visible change history.",
  },
];

/** True when at least one article has been published. Gates nav, sitemap and indexing. */
export const INSIGHTS_ENABLED = false;

export const articles: Article[] = [
  {
    slug: "evaluation-sets-before-prompts",
    title: "Write the Evaluation Set Before You Write the Prompt",
    dek: "Labelling a hundred real cases is slow, political, and the only thing that separates a measurable improvement from a demo that happened to go well. A practical guide to building one, including what to do when your experts disagree with each other.",
    topic: "Evaluation",
    minutes: 14,
    status: "drafting",
    image: { photoKey: "insights-evals", alt: "Laboratory measurement instruments with dials and gauges" },
    author: "Awais Niaz",
    relatedService: { label: "AI Agent Development", href: "/services/ai-agent-development" },
    sections: [
      "Why evaluation comes first",
      "What goes in the set",
      "When your experts disagree",
      "Versioning and regression",
      "The minimum viable set",
    ],
    body: "TODO: article body",
  },
  {
    slug: "retrieval-returns-wrong-passage",
    title: "Your Retrieval Is Fine. Your Chunking Is the Problem.",
    dek: "Most 'the model hallucinated' reports we investigate turn out to be retrieval returning a technically relevant passage that answers a different question. How to tell the two apart, and why chunk boundaries matter more than embedding choice.",
    topic: "Retrieval",
    minutes: 11,
    status: "drafting",
    image: { photoKey: "insights-retrieval", alt: "A wooden library card catalogue with labelled drawers" },
    author: "Awais Niaz",
    relatedService: { label: "RAG Chatbots", href: "/services/rag-chatbots" },
    sections: [
      "The wrong-passage problem",
      "How chunk boundaries create false positives",
      "Diagnosing retrieval vs generation failures",
      "Practical chunking strategies",
      "Measuring retrieval quality",
    ],
    body: "TODO: article body",
  },
  {
    slug: "designing-the-refusal",
    title: "Designing the Refusal: What Your Agent Must Not Decide",
    dek: "The decision that determines whether a system is safe to deploy is usually made last, informally, by whoever is writing the prompt that week. A method for naming the refusal conditions during scoping and enforcing them in the schema rather than the instructions.",
    topic: "Governance",
    minutes: 9,
    status: "drafting",
    image: { photoKey: "insights-governance", alt: "The columned façade of a courthouse" },
    author: "Awais Niaz",
    relatedService: { label: "Enterprise AI", href: "/services/enterprise-ai" },
    sections: [
      "Why refusal design matters",
      "Naming the boundary conditions",
      "Schema-level enforcement",
      "Testing refusal paths",
      "The governance conversation",
    ],
    body: "TODO: article body",
  },
  {
    slug: "voice-agents-handoff",
    title: "The Handoff Is the Product: Voice Agents That Know When to Stop",
    dek: "Deflection rate is the metric everyone asks for and the easiest one to game. What to measure instead, how to detect distress and ambiguity cheaply, and why a rising handoff rate is often good news.",
    topic: "Voice",
    minutes: 12,
    status: "drafting",
    image: { photoKey: "insights-voice", alt: "A studio condenser microphone photographed close up" },
    author: "Awais Niaz",
    relatedService: { label: "AI Voice Agents", href: "/services/ai-voice-agents" },
    sections: [
      "Why deflection rate is the wrong metric",
      "Detecting distress and ambiguity",
      "Designing the handoff moment",
      "What to pass to the human",
      "When a rising handoff rate is good news",
    ],
    body: "TODO: article body",
  },
  {
    slug: "cost-per-resolution",
    title: "Cost per Resolution, Not Cost per Token",
    dek: "Token pricing is the least useful number in an AI budget. A model for working out what a resolved case actually costs, including the retrieval, the retries, the human review time and the cases the system got wrong.",
    topic: "Economics",
    minutes: 10,
    status: "drafting",
    image: { photoKey: "insights-cost", alt: "A desk with a calculator and printed financial charts" },
    author: "Awais Niaz",
    relatedService: { label: "AI Consulting", href: "/services/ai-consulting" },
    sections: [
      "Why cost-per-token misleads",
      "What goes into a resolved case",
      "Counting retries and fallbacks",
      "The human review factor",
      "Building a cost model",
    ],
    body: "TODO: article body",
  },
  {
    slug: "fewer-agents-than-the-diagram",
    title: "You Need Fewer Agents Than the Architecture Diagram Suggests",
    dek: "Multi-agent systems are easy to draw and hard to debug. When orchestration genuinely earns its complexity, when a single well-scoped call with three tools beats it, and how to tell which you have before you build it.",
    topic: "Architecture",
    minutes: 13,
    status: "drafting",
    image: { photoKey: "insights-featured", alt: "Fibre optic cabling running through a server room" },
    author: "Awais Niaz",
    relatedService: { label: "Custom Agents & Automation", href: "/services/custom-agents-automation" },
    sections: [
      "The allure of multi-agent diagrams",
      "When orchestration earns its complexity",
      "Single-call alternatives",
      "Debugging multi-agent systems",
      "The decision framework",
    ],
    body: "TODO: article body",
  },
];

/** Topics, with an honest count of what exists so far. */
export const topics = [
  { name: "Evaluation", body: "Building sets, scoring runs, and gating releases on them.", count: 1 },
  { name: "Retrieval", body: "Chunking, indexing, and why the right passage is the hard part.", count: 1 },
  { name: "Governance", body: "Refusals, approvals, audit trails and the review conversation.", count: 1 },
  { name: "Voice", body: "Handoff design, latency budgets and what to measure on a call.", count: 1 },
  { name: "Economics", body: "What a resolved case costs once everything is counted.", count: 1 },
  { name: "Architecture", body: "Orchestration, tools, and resisting the urge to add an agent.", count: 1 },
];

/** Editorial standards, stated as commitments. */
export const standards = [
  {
    title: "No Client Is Identifiable",
    body: "Examples are rebuilt generically. If a piece needs a specific client's circumstances to make sense, it does not get published — with or without their permission.",
    icon: "lock" as const,
  },
  {
    title: "No Ghostwritten Bylines",
    body: "Pieces are written by the people who did the work, and the model-assisted parts are drafting and editing, not the reasoning. Where a tool shaped a piece materially, the piece says so.",
    icon: "sparkles" as const,
  },
  {
    title: "Corrections Are Visible",
    body: "A material change is appended with a date, not edited in silently. The original claim stays legible, including when it was wrong.",
    icon: "activity" as const,
  },
  {
    title: "No Gated Downloads",
    body: "Nothing here sits behind an email form. If something is worth reading it is worth reading without a lead-capture step in front of it.",
    icon: "compass" as const,
  },
];

export const insightsStats: Stat[] = [
  {
    value: 6,
    label: "Pieces in draft",
    note: "Written and in review. None published yet, which is why every card on this page is marked as drafting.",
  },
  {
    value: 0,
    label: "Published so far",
    note: "The article routes do not exist yet, so no card here links anywhere. We would rather show an empty shelf than a broken link.",
  },
  {
    value: "9–14",
    label: "Minutes, typically",
    note: "Long enough to be specific. We do not publish the 500-word version.",
  },
  {
    value: 2,
    label: "Reviewers per piece",
    note: "The author, and a second engineer whose job is to disagree with it.",
  },
];

export const insightsFaqs: FaqEntry[] = [
  {
    q: "Why can I not read any of these?",
    a: "Because they are not finished, and listing them as 'coming soon' links that 404 would be worse than listing them honestly. Each card is marked as drafting and is deliberately not a link. When a piece is published, its card becomes a link and the status changes.",
  },
  {
    q: "Is there a newsletter?",
    a: "Not yet, and we will not collect addresses for one before it exists. When there is something to send, there will be a form for it on this page — with a statement of how often it goes out and how to leave.",
  },
  {
    q: "Do you write sponsored posts or accept guest articles?",
    a: "No to both. Everything here is written by people who did the work it describes. That is the only reason any of it is worth your time.",
  },
  {
    q: "Can we reproduce one of these internally?",
    a: "Yes, with attribution and a link, for internal use. Ask us before republishing anything externally, mostly so we can tell you if a piece has since been corrected.",
  },
  {
    q: "Are the articles written with AI?",
    a: "Drafting and editing, yes — we would be strange advocates otherwise. The reasoning, the examples and the conclusions are the author's, and anywhere a tool materially shaped a piece's argument we say so in the piece itself.",
  },
];

export const insightsCta = {
  title: "Would Rather Just Ask",
  accent: "Someone Directly?",
  body:
    "Most of these pieces started as an answer to a question on a call. If you have the question now, skip the queue and send it to us.",
  primary: { label: "Start a conversation", href: "/contact" },
  secondary: { label: "See case snapshots", href: "/work" },
};
