/**
 * Insights hub. Archetype F (pinned timeline / process hero).
 *
 * An entry carries `status: "drafting"` until its article route exists; only
 * then does its card render as a link. Nothing on this page links into a 404,
 * and nothing claims to be published that is not — the counts below are
 * derived from `articles`, not typed in.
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

export const articles: Article[] = [
  // ── Voice agents ──────────────────────────────────────────
  {
    slug: "dental-front-desk-phone-line",
    title: "Your Dental Front Desk Isn't Losing Patients. Your Phone Line Is.",
    dek: "TODO: article body",
    topic: "Voice",
    minutes: 10,
    status: "drafting",
    answerFirst: { question: "TODO", answer: "TODO" },
  },
  {
    slug: "after-hours-clinic-calls",
    title: "After-Hours Calls at a Clinic: Voicemail vs Answering Service vs AI Voice Agent",
    dek: "TODO: article body",
    topic: "Voice",
    minutes: 12,
    status: "drafting",
    answerFirst: { question: "TODO", answer: "TODO" },
  },
  {
    slug: "how-we-built-zara",
    title: "How We Built Zara: An AI Receptionist That Books Into Google Calendar",
    dek: "TODO: article body",
    topic: "Voice",
    minutes: 14,
    status: "drafting",
    answerFirst: { question: "TODO", answer: "TODO" },
  },
  {
    slug: "ai-phone-consent-recording-handoff",
    title: "Should Your Phone Agent Say It's an AI? Consent, Recording and Handoff Rules",
    dek: "TODO: article body",
    topic: "Voice",
    minutes: 9,
    status: "drafting",
    answerFirst: { question: "TODO", answer: "TODO" },
  },
  {
    slug: "restaurant-phone-orders-reservations",
    title: "Restaurant Phone Orders and Reservations: What to Automate and What to Keep Human",
    dek: "TODO: article body",
    topic: "Voice",
    minutes: 11,
    status: "drafting",
    answerFirst: { question: "TODO", answer: "TODO" },
  },
  // ── RAG / chatbots ────────────────────────────────────────
  {
    slug: "chatbot-vs-rag-chatbot",
    title: "Chatbot or RAG Chatbot? How to Pick the Right One for Your Support Desk",
    dek: "TODO: article body",
    topic: "Retrieval",
    minutes: 10,
    status: "drafting",
    answerFirst: { question: "TODO", answer: "TODO" },
  },
  {
    slug: "why-your-support-bot-makes-things-up",
    title: "Why Your Support Bot Makes Things Up, and How Cited Answers Fix It",
    dek: "TODO: article body",
    topic: "Retrieval",
    minutes: 11,
    status: "drafting",
    answerFirst: { question: "TODO", answer: "TODO" },
  },
  {
    slug: "rag-chatbot-cost",
    title: "What Drives the Cost of a RAG Chatbot and How to Keep It Down",
    dek: "TODO: article body",
    topic: "Economics",
    minutes: 12,
    status: "drafting",
    answerFirst: { question: "TODO", answer: "TODO" },
  },
  // ── Automation ─────────────────────────────────────────────
  {
    slug: "n8n-lead-follow-up",
    title: "Reply to Every New Lead in Minutes With n8n, Without Spamming Anyone",
    dek: "TODO: article body",
    topic: "Automation",
    minutes: 10,
    status: "drafting",
    answerFirst: { question: "TODO", answer: "TODO" },
  },
  {
    slug: "n8n-vs-make-vs-custom-code",
    title: "n8n vs Make.com vs Custom Code: Which One Fits a Small Business?",
    dek: "TODO: article body",
    topic: "Automation",
    minutes: 13,
    status: "drafting",
    answerFirst: { question: "TODO", answer: "TODO" },
  },
  {
    slug: "five-back-office-tasks-to-automate",
    title: "Five Back-Office Tasks a Clinic or Agency Can Automate This Month",
    dek: "TODO: article body",
    topic: "Automation",
    minutes: 9,
    status: "drafting",
    answerFirst: { question: "TODO", answer: "TODO" },
  },
  // ── Agents / AI employees ─────────────────────────────────
  {
    slug: "what-is-a-digital-fte",
    title: "What Is a Digital FTE? The Roles an AI Employee Can Actually Hold",
    dek: "TODO: article body",
    topic: "Architecture",
    minutes: 11,
    status: "drafting",
    answerFirst: { question: "TODO", answer: "TODO" },
  },
  {
    slug: "mcp-for-business-owners",
    title: "MCP for Business Owners: Letting AI Use Your Tools Without Handing Over the Keys",
    dek: "TODO: article body",
    topic: "Architecture",
    minutes: 12,
    status: "drafting",
    answerFirst: { question: "TODO", answer: "TODO" },
  },
  // ── Industry-specific ─────────────────────────────────────
  {
    slug: "real-estate-leads-at-11pm",
    title: "Real Estate Leads at 11 PM: Answer, Qualify and Book Viewings Automatically",
    dek: "TODO: article body",
    topic: "Voice",
    minutes: 10,
    status: "drafting",
    answerFirst: { question: "TODO", answer: "TODO" },
  },
  // ── Consulting / discovery ────────────────────────────────
  {
    slug: "where-does-ai-fit-two-week-discovery",
    title: "Where Does AI Fit in Your Business? What a Two-Week Discovery Looks Like",
    dek: "TODO: article body",
    topic: "Consulting",
    minutes: 11,
    status: "drafting",
    answerFirst: { question: "TODO", answer: "TODO" },
  },
  {
    slug: "enterprise-rag-implementation-guide",
    title: "Enterprise RAG: Ingestion, Retrieval, Evaluation, and Access Control",
    dek: "A practical guide to building enterprise RAG systems, from source inventory and permission-aware retrieval to evaluation, citations, freshness, and monitoring.",
    topic: "Retrieval",
    minutes: 10,
    status: "published",
  },
  {
    slug: "enterprise-voice-ai-deployment-guide",
    title: "Voice AI Deployment: Telephony, Turn-Taking, Transfer, and QA",
    dek: "Plan a voice AI deployment around bounded call tasks, telephony integration, speech quality, human handoff, monitoring, and jurisdiction-specific review.",
    topic: "Voice AI",
    minutes: 10,
    status: "published",
  },
];

/**
 * Publishing counts, derived from `articles` so the shelf, the stats, the FAQ
 * and the nav hint can never claim a different state from the cards below.
 */
export const draftingCount = articles.filter((article) => article.status === "drafting").length;
export const publishedCount = articles.filter((article) => article.status === "published").length;

/** A topic's count includes its sub-topics (the Voice AI guide counts as Voice). */
const countTopic = (name: string) =>
  articles.filter((article) => article.topic === name || article.topic.startsWith(`${name} `)).length;

/** Topics, with an honest count of what exists so far. */
export const topics = [
  { name: "Voice", body: "Phone agents, handoff design, consent, and what to measure on a call.", count: countTopic("Voice") },
  { name: "Retrieval", body: "RAG vs plain chatbot, hallucination, and cost drivers.", count: countTopic("Retrieval") },
  { name: "Automation", body: "n8n, Make.com, back-office tasks worth automating.", count: countTopic("Automation") },
  { name: "Architecture", body: "Digital FTEs, MCP, and when AI fits a workflow.", count: countTopic("Architecture") },
  { name: "Economics", body: "What a RAG chatbot actually costs and how to keep it down.", count: countTopic("Economics") },
  { name: "Consulting", body: "What a two-week AI discovery looks like.", count: countTopic("Consulting") },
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
    value: draftingCount,
    label: "Pieces in draft",
    note: "Planned and in various stages of drafting. Those cards carry a drafting chip and are not links.",
  },
  {
    value: publishedCount,
    label: "Published so far",
    note: "Each published piece has an article route, and its card on this page links to it.",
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
    q: "Why can I not read most of these?",
    a: `${draftingCount} of them are not finished, and listing unfinished work as 'coming soon' links that 404 would be worse than listing it honestly. Those cards are marked as drafting and are deliberately not a link. The ${publishedCount} that are finished have an article page, and their cards link to it. When a piece is published, its card becomes a link and the status changes.`,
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
