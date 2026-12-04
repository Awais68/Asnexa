import type { FaqItem } from "./types";

/**
 * Copyright year. A literal, not `new Date()`: this version of Next.js treats
 * the current time as an unstable value during prerendering and will fail the
 * build rather than bake a stale year into static HTML.
 */
export const copyrightYear = 2026;

/**
 * Company-level facts. Only verified details belong here. Unknown values stay
 * null so nothing invented reaches metadata or structured data.
 */
export const company = {
  name: "AsNexa Technologies",
  shortName: "AsNexa",
  description:
    "AsNexa Technologies is an applied AI studio. We build voice agents, chatbots, RAG assistants and workflow automations, plus the web and mobile products that put them to work, for teams around the world.",
  /** Approved production origin, e.g. https://asnexa.com. Set via env. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? null,
  /** Indexing stays off unless explicitly enabled for production. */
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
  /** Approved privacy policy URL. Null means the link is shown as planned. */
  privacyPolicyUrl: process.env.NEXT_PUBLIC_PRIVACY_URL ?? null,
  /** Verified public profiles only (LinkedIn etc.). */
  sameAs: [] as string[],
  /** No verified contact endpoint, address or phone in phase one. */
  contactEndpoint: null as string | null,
  /**
   * Public enquiry inbox. Null until an address is approved for publication —
   * the contact page renders the honest "not published yet" state rather than
   * inventing one, and starts showing a real mailto: the moment this is set.
   */
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? null,
};

/**
 * Social profiles shown in the footer. CONFIRM EACH URL before launch, then
 * copy the confirmed ones into `company.sameAs` for structured data.
 */
export const socials = [
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/asnexa" },
  { id: "x", label: "X", href: "https://x.com/asnexa" },
  { id: "github", label: "GitHub", href: "https://github.com/asnexa" },
  { id: "medium", label: "Medium", href: "https://medium.com/@asnexa" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/asnexa" },
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/asnexa" },
  { id: "youtube", label: "YouTube", href: "https://www.youtube.com/@asnexa" },
  { id: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@asnexa" },
  { id: "dribbble", label: "Dribbble", href: "https://dribbble.com/asnexa" },
  { id: "behance", label: "Behance", href: "https://www.behance.net/asnexa" },
] as const;

export const hero = {
  eyebrow: "Applied AI studio · Web & mobile engineering",
  lineOne: "AI agents for the work",
  lineTwo: "that never stops.",
  subhead:
    "We design and ship voice agents, chatbots, RAG assistants and automations, then build the web and mobile products around them. For teams anywhere in the world.",
  primaryCta: { label: "Start a Project", href: "#start" },
  secondaryCta: { label: "See it working", href: "#demo" },
};

export const processSteps = [
  {
    id: "discover",
    name: "Discover",
    text: "We map the workflow, the people involved and the systems it touches, and agree what success looks like.",
  },
  {
    id: "prototype",
    name: "Prototype",
    text: "A clickable prototype or narrow proof of concept, tested with real scenarios before larger investment.",
  },
  {
    id: "build",
    name: "Build",
    text: "Iterative delivery in short cycles with review checkpoints, test coverage and documented decisions.",
  },
  {
    id: "launch",
    name: "Launch",
    text: "Staged rollout, monitoring and a handover so your team can operate, tune and extend what we built.",
  },
];

/** Short, visible answers to high-intent questions (people first). */
export const faqs: FaqItem[] = [
  {
    q: "What does AsNexa Technologies build?",
    a: "Websites, web apps and mobile apps, plus applied AI: voice agents, chatbots, RAG assistants that answer from your documents, workflow automations and MCP integrations that connect AI to your tools.",
  },
  {
    q: "What is the difference between an AI chatbot and a RAG chatbot?",
    a: "A conversational chatbot handles a defined conversation, like qualifying a lead or collecting a request. A RAG chatbot answers questions from your approved sources and cites them where available, and says when the answer isn't in those sources.",
  },
  {
    q: "Can an AI voice agent hand a call to a person?",
    a: "Yes. We design voice agents with handoff rules, so calls outside the agent's scope, or callers who ask for a person, go to your team along with a short summary.",
  },
  {
    q: "How does a project start?",
    a: "With a short discovery conversation about the workflow and goals. We then propose a prototype or first phase with a scope and timeline agreed before build work begins.",
  },
  {
    q: "How long does implementation take?",
    a: "It depends on scope and the systems involved. We agree a timeline after discovery rather than quoting one up front.",
  },
  {
    q: "Which countries do you work with?",
    a: "Clients anywhere. We collaborate remotely with teams in North America, the UK and Europe, the Middle East, Asia-Pacific and beyond, with meeting times agreed for your time zone.",
  },
  {
    q: "Do you only build AI?",
    a: "AI is our focus, but most AI projects need a product around them. We also build the websites, web apps and mobile apps where your agents and assistants live.",
  },
  {
    q: "Can it connect to the tools we already use?",
    a: "Usually, yes. We integrate through APIs, webhooks and Model Context Protocol servers, and we confirm what your CRM, calendar or help desk allows during discovery.",
  },
];
