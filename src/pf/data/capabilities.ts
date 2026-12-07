/**
 * What AsNexa does, in the order it should be read.
 *
 * The order is the argument. Agent work comes first because it is the core of
 * the company — everything in the `core` tier either ships an autonomous
 * system or embeds an engineer who does. Web and mobile sit in `platform`
 * below it: they are real engagements, and they are also how an agent reaches
 * a user, which is why they follow rather than lead.
 *
 * The section renders the tiers in array order and never sorts, so changing
 * priority means changing this file.
 */
export type CapabilityTier = "core" | "platform";

export type Capability = {
  name: string;
  tier: CapabilityTier;
  /** Mono label. The shape of the engagement, not a tagline. */
  mode: string;
  summary: string;
  points: string[];
  href: string;
  image: string;
  imageAlt: string;
};

export const capabilities: Capability[] = [
  /* ── Core ───────────────────────────────────────────────── */
  {
    name: "Forward Deployed Engineers",
    tier: "core",
    mode: "Embedded",
    summary:
      "An engineer inside your team, on your tools, shipping against your backlog. The fastest route from a problem nobody has specified yet to a system in production.",
    points: [
      "Works in your repo, your stack, your standups",
      "Writes the spec with you, then builds it",
      "Leaves documentation, not dependency",
    ],
    href: "/services/technical-consulting-mvp",
    image: "/agentic-ai/hero-ai-team.jpg",
    imageAlt: "Engineer working alongside a client team on a shared production system",
  },
  {
    name: "Digital FTEs",
    tier: "core",
    mode: "Autonomous",
    summary:
      "AI employees that own a role end to end. They observe, decide, act in your systems, and log every step — with scoped permissions and a human gate on anything irreversible.",
    points: [
      "Owns a named role, not a single prompt",
      "Memory that survives between shifts",
      "Full audit trail on every action taken",
    ],
    href: "/services/ai-agent-development",
    image: "/agentic-ai/digital-fte-service-card.jpg",
    imageAlt: "Dashboard showing an autonomous AI employee working through its queue",
  },
  {
    name: "Voice Agents",
    tier: "core",
    mode: "Real-time",
    summary:
      "Agents that hold a phone call: book the appointment, answer the question, take the detail down correctly, and hand over warm when the caller needs a person.",
    points: [
      "Sub-second turn-taking on live calls",
      "Writes to your calendar and CRM mid-call",
      "Warm transfer with the transcript attached",
    ],
    href: "/services/voice-ai-agents",
    image: "/agentic-ai/voice-assistant-services.jpg",
    imageAlt: "Voice agent handling a live customer call and booking an appointment",
  },
  {
    name: "RAG Systems",
    tier: "core",
    mode: "Retrieval",
    summary:
      "Answers grounded in your own documents, tickets and records, with the source cited. Retrieval is the difference between an assistant that knows your business and one that improvises.",
    points: [
      "Every answer cites the document behind it",
      "Evaluation harness, so quality is measured",
      "Knowledge-gap reports on what it could not answer",
    ],
    href: "/services/rag-chatbot-development",
    image: "/agentic-ai/rag-citation-answers.jpg",
    imageAlt: "Assistant returning an answer with citations to internal source documents",
  },

  /* ── Platform ───────────────────────────────────────────── */
  {
    name: "Web Development",
    tier: "platform",
    mode: "Product",
    summary:
      "Next.js and TypeScript products built to carry real traffic: auth, billing, dashboards, and the admin surfaces your team actually runs the business from.",
    points: [
      "Next.js, TypeScript, Postgres or Mongo",
      "Auth, billing and role-based admin",
      "Built to hand over to another engineer",
    ],
    href: "/services/nextjs-saas-development",
    image: "/agentic-ai/web-app-development-services.webp",
    imageAlt: "Production web application dashboard running on a modern stack",
  },
  {
    name: "Mobile App Development",
    tier: "platform",
    mode: "Product",
    summary:
      "Cross-platform apps for the cases where the work happens away from a desk — field teams, drivers, technicians — wired into the same backend as everything above.",
    points: [
      "One codebase, iOS and Android",
      "Offline-first where the signal is not reliable",
      "Shares the API your web product already uses",
    ],
    href: "/contact#consultation-form",
    image: "/agentic-ai/mobile-app-development-services.jpg",
    imageAlt: "Mobile application used by a field team on a job site",
  },
];

export const capabilityTiers: {
  id: CapabilityTier;
  label: string;
  heading: string;
  intro: string;
}[] = [
  {
    id: "core",
    label: "Core",
    heading: "Agents, and the people who deploy them",
    intro:
      "This is the company. Every engagement in this tier ends with a system that does work on its own, or an engineer embedded with your team building one.",
  },
  {
    id: "platform",
    label: "Platform",
    heading: "The products the agents live inside",
    intro:
      "Software that puts the above in front of a user. Taken on its own merits as well — but an agent with nowhere to run is a demo.",
  },
];
