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
  /** Verified company profiles only. Add real URLs as they are confirmed. */
  sameAs: [
    "https://medium.com/@asnexatechnologies",
    // TODO: LinkedIn company page — https://www.linkedin.com/company/asnexa (confirm ownership)
    // TODO: GitHub org — https://github.com/asnexa (confirm ownership)
    // TODO: Clutch profile — https://clutch.co/profile/asnexa (create/claim)
    // TODO: GoodFirms profile — https://www.goodfirms.co/company/asnexa (create/claim)
    // TODO: X company — https://x.com/asnexa (confirm ownership)
    // TODO: YouTube channel — (create/claim)
    // TODO: Crunchbase — https://www.crunchbase.com/organization/asnexa (create/claim)
  ] as string[],
  /** No verified contact endpoint, address or phone in phase one. */
  contactEndpoint: null as string | null,
  /**
   * Public enquiry inbox. Null until an address is approved for publication —
   * the contact page renders the honest "not published yet" state rather than
   * inventing one, and starts showing a real mailto: the moment this is set.
   */
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? null,
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL ?? null,
};

export type SocialProfile = {
  id: string;
  label: string;
  href: string;
  ariaLabel: string;
};

/**
 * When true, the footer shows the founder's personal social profiles below.
 * Set to false once company-branded profiles (linkedin.com/company/asnexa, etc.)
 * are verified, then replace the URLs in `socials`.
 */
export const showPersonalSocials = true;

/**
 * Social profiles shown in the footer: the founder's own, confirmed profiles
 * (the same URLs as `profile.social` in src/pf/data/site.ts, copied rather
 * than imported so this module does not pull the project list into every
 * bundle). Unconfirmed company handles (linkedin.com/company/asnexa,
 * x.com/asnexa, github.com/asnexa, …) stay out: they may belong to someone
 * else or 404.
 */
export const socials: SocialProfile[] = [
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/awaisniaz-dev/", ariaLabel: "AsNexa on LinkedIn" },
  { id: "github", label: "GitHub", href: "https://github.com/Awais68", ariaLabel: "AsNexa on GitHub" },
  { id: "x", label: "X", href: "https://x.com/AwaisNiaz1709", ariaLabel: "AsNexa on X" },
  { id: "medium", label: "Medium", href: "https://medium.com/@asnexatechnologies", ariaLabel: "AsNexa on Medium" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/awaisshaikh0002/", ariaLabel: "AsNexa on Instagram" },
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/awais.shaikh.662440/", ariaLabel: "AsNexa on Facebook" },
  { id: "upwork", label: "Upwork", href: "https://www.upwork.com/freelancers/~01d046da6d1f21cfd6", ariaLabel: "AsNexa on Upwork" },
  { id: "fiverr", label: "Fiverr", href: "https://www.fiverr.com/funterboy809", ariaLabel: "AsNexa on Fiverr" },
];

/**
 * One hero slide: a local image set in public/images/hero/ and the copy that
 * belongs with it. Headline and subhead change with the picture, so each slide
 * makes one point rather than the photo changing under a fixed sentence.
 *
 * Each image ships three files: `<image>-960.webp` and `<image>-1600.webp`
 * (landscape, for tablets and desktops) and `<image>-m.webp`, a portrait crop
 * centred on the subject so phones get the people and robots, not a sliver of
 * wall.
 */
export type HeroSlide = {
  /** Base name of the image set in public/images/hero/. */
  image: string;
  /** Real pixel width of the `-1600` file (some sources are narrower). */
  width: number;
  /** Describes the picture for anyone who cannot see it. */
  alt: string;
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
 * search engines read — and the slides after it stay inside the agent work
 * (teammates, voice, front desk, retrieval, automation). Web and mobile
 * engineering comes last and is framed as what the agents run inside.
 */
export const hero = {
  eyebrow: "Agentic AI Studio",
  /** Short proof points shown beside the eyebrow. */
  eyebrowTags: ["Autonomous agents", "Voice & chat", "Web & mobile"],
  primaryCta: { label: "Request a Consultancy Session", href: "/contact" },
  secondaryCta: { label: "See it working", href: "#demo" },
  slides: [
    {
      image: "agentic-ai",
      width: 1600,
      alt: "Humanoid AI agents working with holographic documents in a bright office",
      caption: "Agentic AI",
      lineOne: "AI Agents That Own",
      lineTwo: "The Work, End To End.",
      subhead:
        "AsNexa builds AI agents that carry real work for you, along with the web and mobile products they run inside.",
    },
    {
      image: "ai-teammates",
      width: 1344,
      alt: "A professional and a humanoid robot working side by side at a desk",
      caption: "Digital teammates",
      lineOne: "Digital Teammates",
      lineTwo: "Beside Your People.",
      subhead:
        "Agents take on the repeatable parts of a role, like triage, data entry and follow-ups, so your team spends its time on work that needs a person.",
    },
    {
      image: "voice-agents",
      width: 1344,
      alt: "A support agent with a headset beside a holographic AI voice assistant",
      caption: "Voice agents",
      lineOne: "Voice Agents That",
      lineTwo: "Answer Every Call.",
      subhead:
        "Inbound and outbound calls handled start to finish, with clear rules that pass a caller to your team along with a short summary.",
    },
    {
      image: "front-desk",
      width: 1600,
      alt: "A friendly robot receptionist greeting visitors at an office front desk",
      caption: "Front desk",
      lineOne: "Agents That Greet",
      lineTwo: "Every Customer.",
      subhead:
        "Chat and front-desk agents that welcome, qualify and book on your site, on WhatsApp and at the counter, day and night.",
    },
    {
      image: "rag-assistants",
      width: 1344,
      alt: "A woman at her desk consulting a glowing AI knowledge assistant",
      caption: "RAG assistants",
      lineOne: "Assistants That Answer",
      lineTwo: "From Your Own Sources.",
      subhead:
        "Retrieval systems that answer from your approved documents, cite them where available, and say when the answer is not in there.",
    },
    {
      image: "automation",
      width: 1600,
      alt: "Robots moving tasks along an automated workflow while a person approves on a tablet",
      caption: "Automation",
      lineOne: "Automations That Run",
      lineTwo: "The Work That Repeats.",
      subhead:
        "Workflows wired into the tools you already use through APIs, webhooks and MCP servers, with a person in the loop wherever that matters.",
    },
    {
      image: "web-mobile",
      width: 1600,
      alt: "A team and a robot reviewing a product workflow on a large screen",
      caption: "Web & mobile",
      lineOne: "And The Product",
      lineTwo: "The Agent Lives In.",
      subhead:
        "Web and mobile engineering behind the agents: the dashboards, apps and portals your team and your customers actually use.",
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
