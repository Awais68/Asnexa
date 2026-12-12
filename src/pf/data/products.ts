/**
 * Products — the things AsNexa runs as a product, as opposed to the
 * engagements in `services`.
 *
 * The distinction matters on the site: a service is scoped and quoted per
 * client, a product already exists and is configured. They get their own
 * section rather than being mixed into the services grid.
 *
 * No pricing and no metrics here. Both belong on a page that can carry the
 * caveats, and neither has been confirmed for publication.
 */
export type Product = {
  name: string;
  /** Mono label above the name. Two or three words. */
  kicker: string;
  summary: string;
  /** What the product actually does, one clause each. */
  capabilities: string[];
  image: string;
  imageAlt: string;
  /**
   * Where "learn more" goes: the product's own case study under /projects
   * when one exists, otherwise the service page that covers how it is built.
   * A case study is preferred — it shows the product running for someone.
   */
  href: string;
  /** Shown as a mono chip; keep these honest. */
  status: "Live" | "In private beta" | "In development";
};

export const products: Product[] = [
  {
    name: "Digital FTE",
    kicker: "AI employee",
    summary:
      "An autonomous operator that owns a role rather than a task: it works a queue, follows your SOPs, and escalates the calls it should not make alone.",
    capabilities: [
      "Owns a named role with written SOPs",
      "Persistent memory across shifts",
      "Human approval on anything irreversible",
      "Daily handover report",
    ],
    image: "/agentic-ai/digital-fte-service-card.jpg",
    imageAlt: "Operations console showing an autonomous AI employee working a task queue",
    href: "/projects/digital-fte-dashboard",
    status: "Live",
  },
  {
    name: "Customer Support Agent",
    kicker: "Support deflection",
    summary:
      "First-line support that answers from your own documentation and ticket history, cites what it used, and hands over to a human with the context attached.",
    capabilities: [
      "Answers cite the source document",
      "Warm handover with full transcript",
      "Knowledge-gap report on what it could not answer",
      "Tone and policy guardrails",
    ],
    image: "/agentic-ai/case-study-support-copilot.jpg",
    imageAlt: "Support copilot drafting a cited reply next to a live customer conversation",
    href: "/projects/customer-support-agent",
    status: "Live",
  },
  {
    name: "Tenancy MCP",
    kicker: "MCP server",
    summary:
      "A Model Context Protocol server for property and tenancy data, so an agent can read leases, tenants, and maintenance history through one typed interface instead of five scraped portals.",
    capabilities: [
      "Typed tools over tenancy and lease records",
      "Scoped, per-tenant access control",
      "Works with any MCP-capable client",
      "Audit log on every tool call",
    ],
    image: "/agentic-ai/agent-tool-calling.jpg",
    imageAlt: "Agent calling typed tenancy tools over the Model Context Protocol",
    href: "/services/custom-agents-automation#tenancy-mcp",
    status: "In private beta",
  },
  {
    name: "Lead Generation GTM",
    kicker: "Go-to-market",
    summary:
      "Sourcing, enrichment, and first-touch reply in one pipeline. Built around rate limits and de-duplication, so speed of follow-up never turns into spam.",
    capabilities: [
      "Enrichment before the first message",
      "Per-domain send caps and de-duplication",
      "Reply classification and routing",
      "Hands off to your CRM, not a spreadsheet",
    ],
    image: "/agentic-ai/workflow-automation.jpg",
    imageAlt: "Lead pipeline moving from sourcing through enrichment to first reply",
    href: "/projects/task-automation-engine",
    status: "Live",
  },
  {
    name: "LinkedIn Automation",
    kicker: "Social selling",
    summary:
      "Connection requests, follow-ups, and comment drafting that keep your voice and stay inside platform limits — assistive by design, with you approving what goes out.",
    capabilities: [
      "Drafts in your voice, you approve the send",
      "Daily action limits that respect the platform",
      "Thread-aware follow-ups",
      "Conversation history kept in one place",
    ],
    image: "/agentic-ai/process-automation-services.jpg",
    imageAlt: "Queue of drafted LinkedIn messages awaiting human approval",
    href: "/services/custom-agents-automation#linkedin-automation",
    status: "In development",
  },
];
