import type { FaqItem } from "./types";
import { SITE_URL } from "@/pf/lib/site-url";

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
  /**
   * The <meta name="description"> / og / twitter default (153 chars, inside
   * the ~155–160 Google shows). `description` above is the footer's visible
   * copy and is longer than a snippet can hold, so the two are kept apart.
   */
  metaDescription:
    "AsNexa is an applied AI studio building voice agents, chatbots, RAG assistants and automations, plus the web and mobile products they run in. Let\u2019s talk.",
  /** Canonical origin (https://asnexatech.com). One source: pf/lib/site-url. */
  siteUrl: SITE_URL,
  /** Indexing stays off unless explicitly enabled for production. */
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
  /** Approved privacy policy URL. Null means the link is shown as planned. */
  privacyPolicyUrl: process.env.NEXT_PUBLIC_PRIVACY_URL ?? null,
  /** Verified public profiles only (LinkedIn etc.). */
  sameAs: ["https://medium.com/@asnexatechnologies"] as string[],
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
 * Social profiles shown in the footer. Only profiles the owner has confirmed
 * belong here: an unverified handle may belong to someone else or 404.
 * Removed until confirmed: linkedin.com/company/asnexa, x.com/asnexa,
 * github.com/asnexa, instagram.com/asnexa, facebook.com/asnexa,
 * youtube.com/@asnexa, dribbble.com/asnexa, behance.net (no profile path).
 */
export const socials = [
  { id: "medium", label: "Medium", href: "https://medium.com/@asnexatechnologies" },
] as const;

/**
 * One hero slide: a photo key from the manifest, and the copy that belongs
 * with it. Headline and subhead change with the picture, so each slide makes
 * one point rather than the photo changing under a fixed sentence.
 */
export type HeroSlide = {
  /** Key in content/photos.json. A missing key drops the slide, not the page. */
  key: string;
  /** Short label under the progress bars. */
  caption: string;
  lineOne: string;
  lineTwo: string;
  subhead: string;
};

/**
 * The hero.
 *
 * Positioning, in order: agentic AI is the company. The first slide is the
 * one that server-renders — so it carries the core claim and the <h1> that
 * search engines read — and the next three stay inside the agent work (voice,
 * retrieval, automation). Web and mobile engineering comes last and is framed
 * as what the agents run inside, which is the role it plays here: supporting,
 * not the headline.
 */
export const hero = {
  eyebrow: "Agentic AI studio · Web & mobile in support",
  primaryCta: { label: "Start a Project", href: "#start" },
  secondaryCta: { label: "See it working", href: "#demo" },
  slides: [
    {
      key: "hero-code",
      caption: "Agentic AI",
      lineOne: "AI agents that own",
      lineTwo: "the work, end to end.",
      subhead:
        "AsNexa is an agentic AI studio. We design, build and run autonomous agents that carry real work on your behalf — and the web and mobile products they run inside.",
    },
    {
      key: "hero-voice",
      caption: "Voice agents",
      lineOne: "Voice agents that",
      lineTwo: "answer every call.",
      subhead:
        "Inbound and outbound calls handled end to end, with handoff rules that pass a caller to your team — and a short summary with them.",
    },
    {
      key: "service-rag-chatbots",
      caption: "RAG assistants",
      lineOne: "Assistants that answer",
      lineTwo: "from your own sources.",
      subhead:
        "Retrieval systems that answer from your approved documents, cite them where available, and say when the answer is not in there.",
    },
    {
      key: "service-ai-automation",
      caption: "Automation",
      lineOne: "Automations that run",
      lineTwo: "the work that repeats.",
      subhead:
        "Agentic workflows wired into the tools you already use through APIs, webhooks and MCP servers, with a person in the loop wherever that matters.",
    },
    {
      key: "service-web-development",
      caption: "Web & mobile",
      lineOne: "And the product",
      lineTwo: "the agent lives in.",
      subhead:
        "Web and mobile engineering in support of the agents: the dashboards, apps and portals your team and your customers actually touch.",
    },
  ] satisfies HeroSlide[],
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
