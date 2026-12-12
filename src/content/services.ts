import type { Service, ServiceGroup } from "./types";

export const serviceGroups: ServiceGroup[] = [
  {
    id: "applied-ai",
    label: "Applied AI",
    blurb: "Agents and assistants that take on defined, repeatable work.",
  },
  {
    id: "integrate-advise",
    label: "Integrate & Advise",
    blurb: "Connect AI to your systems and plan what to build next.",
  },
  {
    id: "build",
    label: "Web & Mobile",
    blurb: "The product engineering that puts AI in front of your users.",
  },
];

export const services: Service[] = [
  {
    slug: "ai-voice-agents",
    top: true,
    name: "AI Voice Agents",
    group: "applied-ai",
    icon: "phone",
    summary:
      "Phone agents that answer common calls, capture requests and hand off to your team with a summary.",
    includes: ["Inbound call handling", "Scheduling requests", "Warm handoff to staff"],
    futureRoute: "/services/ai-voice-agents",
  },
  {
    slug: "ai-chatbots",
    top: true,
    name: "AI Chatbots",
    group: "applied-ai",
    icon: "message",
    summary:
      "Conversational assistants for a defined conversation: qualifying a lead, answering set FAQs or collecting a request.",
    includes: ["Website & messaging channels", "Scripted + guided flows", "Escalation to a person"],
    futureRoute: "/services/ai-chatbots",
  },
  {
    slug: "rag-chatbots",
    top: true,
    name: "RAG Chatbots",
    group: "applied-ai",
    icon: "library",
    summary:
      "Assistants that answer from your approved documents and cite their sources where available, and say so when they can't find an answer.",
    includes: ["Approved-source retrieval", "Citations to the passage", "Content update workflow"],
    futureRoute: "/services/rag-chatbots",
  },
  {
    slug: "ai-automation",
    top: true,
    name: "AI Automation",
    group: "applied-ai",
    icon: "workflow",
    summary:
      "Workflows that read, sort and route information between your tools, with a person reviewing the steps that matter.",
    includes: ["Lead & ticket routing", "Document Data Extraction", "Human Review Checkpoints"],
    futureRoute: "/services/ai-automation",
  },
  {
    slug: "mcp-integrations",
    top: true,
    name: "MCP Integrations",
    group: "integrate-advise",
    icon: "plug",
    summary:
      "Model Context Protocol servers that let AI assistants use your tools and data through scoped, auditable access.",
    includes: ["Custom MCP Servers", "Scoped Tool Permissions", "Connector Maintenance"],
    futureRoute: "/services/mcp-integrations",
  },
  {
    slug: "ai-consulting",
    name: "AI Consulting & Custom AI Solutions",
    group: "integrate-advise",
    icon: "compass",
    summary:
      "Workshops and prototypes to find where AI fits your operations, then a custom build for the use cases worth pursuing.",
    includes: ["Opportunity Mapping", "Proof-Of-Concept Builds", "Build vs. Buy Guidance"],
    futureRoute: "/services/ai-consulting",
  },
  {
    slug: "ksor",
    name: "KSOR",
    group: "integrate-advise",
    icon: "sparkle",
    summary:
      "A Knowledge System of Record that keeps company knowledge as governed markdown and serves it to AI agents over MCP, with citations.",
    includes: ["Governed Knowledge Base", "MCP Agent Gateway", "Citation-backed Answers"],
    pendingApproval: true,
    futureRoute: "/services/ksor",
  },
  {
    slug: "web-development",
    name: "Web Development",
    group: "build",
    icon: "globe",
    summary:
      "Fast, accessible marketing sites, portals and web apps built on a modern, maintainable stack.",
    includes: ["Marketing sites & portals", "Customer Dashboards", "CMS & e-commerce builds"],
    futureRoute: "/services/web-development",
  },
  {
    slug: "mobile-app-development",
    name: "Mobile App Development",
    group: "build",
    icon: "smartphone",
    summary:
      "iOS and Android apps, from first prototype to store release, sharing code where it makes sense.",
    includes: ["Cross-Platform or Native", "Offline-Friendly Flows", "Store Submission Support"],
    futureRoute: "/services/mobile-app-development",
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);

/** Plain-language distinction requested for the homepage. */
export const chatbotVsRag = {
  chatbot:
    "A conversational chatbot handles a defined conversation, such as qualifying a lead, answering a set list of FAQs or collecting a request.",
  rag: "A RAG chatbot answers from your approved sources and cites them where available. If the answer isn't in those sources, it says so instead of guessing.",
};

export const topServices = services.filter((s) => s.top);
