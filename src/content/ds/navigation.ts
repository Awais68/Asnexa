/**
 * Site map for the dark-theme site. One source of truth for the nav, the
 * footer, the "related pages" section and (later) the sitemap.
 *
 * `ready: false` means the route is planned but not built yet. The nav renders
 * those as labelled-but-inert items with a "Soon" badge rather than linking
 * into a 404 — so the map can be complete long before all 30+ pages are.
 */
export interface SiteLink {
  label: string;
  href: string;
  hint?: string;
  ready?: boolean;
}

export interface SiteGroup {
  heading: string;
  links: SiteLink[];
}

export interface SiteMenu {
  id: string;
  label: string;
  intro: string;
  groups: SiteGroup[];
  featured?: { eyebrow: string; title: string; text: string; href: string; cta: string };
}

export const menus: SiteMenu[] = [
  {
    id: "services",
    label: "Services",
    intro: "Applied AI and the product engineering that puts it to work.",
    groups: [
      {
        heading: "Agentic systems",
        links: [
          { label: "Enterprise AI Development", href: "/services/enterprise-ai", hint: "Governance, integration, operating model", ready: true },
          { label: "AI Voice Agents", href: "/services/ai-voice-agents", hint: "Inbound and outbound call handling", ready: true },
          { label: "AI Chatbots", href: "/services/ai-chatbots", hint: "Scoped conversational flows" },
          { label: "RAG Assistants", href: "/services/rag-chatbots", hint: "Answers from your approved sources" },
          { label: "Multi-Agent Orchestration", href: "/services/agent-orchestration", hint: "Planner, tools, handoff rules" },
        ],
      },
      {
        heading: "Platform & MLOps",
        links: [
          { label: "MLOps & Evaluation", href: "/services/mlops", hint: "Pipelines, evals, drift monitoring" },
          { label: "Data & Retrieval Engineering", href: "/services/data-engineering", hint: "Ingestion, chunking, vector stores" },
          { label: "MCP & Systems Integration", href: "/services/mcp-integrations", hint: "Tools, APIs, webhooks" },
          { label: "AI Workflow Automation", href: "/services/ai-automation", hint: "Back-office process automation" },
          { label: "Model Observability", href: "/services/observability", hint: "Traces, cost and quality telemetry" },
        ],
      },
      {
        heading: "Product & advisory",
        links: [
          { label: "Web Development", href: "/services/web-development" },
          { label: "Mobile App Development", href: "/services/mobile-app-development" },
          { label: "AI Strategy & Consulting", href: "/services/ai-consulting" },
          { label: "AI Readiness Assessment", href: "/services/ai-readiness" },
        ],
      },
    ],
    featured: {
      eyebrow: "Start here",
      title: "Enterprise AI Development",
      text: "Governance, audit trails, legacy integration and an operating model for the day after launch.",
      href: "/services/enterprise-ai",
      cta: "Explore Enterprise AI",
    },
  },
  {
    id: "industries",
    label: "Industries",
    intro: "One concrete workflow per sector, not a logo wall.",
    groups: [
      {
        heading: "Regulated",
        links: [
          { label: "Healthcare", href: "/industries/healthcare" },
          { label: "Financial Services", href: "/industries/finance" },
          { label: "Insurance", href: "/industries/insurance" },
          { label: "Legal", href: "/industries/legal" },
        ],
      },
      {
        heading: "Operations-heavy",
        links: [
          { label: "Manufacturing", href: "/industries/manufacturing" },
          { label: "Transportation & Logistics", href: "/industries/transportation" },
          { label: "Construction", href: "/industries/construction" },
          { label: "Retail & E-commerce", href: "/industries/retail" },
        ],
      },
      {
        heading: "Service-led",
        links: [
          { label: "Real Estate", href: "/industries/real-estate" },
          { label: "Hospitality", href: "/industries/hospitality" },
          { label: "Education", href: "/industries/education" },
          { label: "Professional Services", href: "/industries/professional-services" },
        ],
      },
    ],
  },
  {
    id: "platform",
    label: "Platform",
    intro: "How the systems we ship are built, run and watched.",
    groups: [
      {
        heading: "Architecture",
        links: [
          { label: "Reference Architecture", href: "/platform/architecture" },
          { label: "Security & Governance", href: "/platform/security" },
          { label: "Evaluation Framework", href: "/platform/evaluation" },
          { label: "Technology Stack", href: "/platform/stack" },
        ],
      },
      {
        heading: "Company",
        links: [
          { label: "About ASNEXA", href: "/company/about", hint: "Who we are, and what we turn down", ready: true },
          { label: "How We Work", href: "/company/process" },
          { label: "Careers", href: "/company/careers", hint: "Three open roles, two in the pipeline", ready: true },
          { label: "Contact", href: "/contact", hint: "Book a call, or build a brief", ready: true },
        ],
      },
      {
        heading: "Resources",
        links: [
          { label: "Insights", href: "/insights", hint: "Six pieces, all in draft", ready: true },
          { label: "Case Snapshots", href: "/work", hint: "Illustrative scenarios, labelled", ready: true },
          { label: "Design System", href: "/design-system", hint: "Internal component reference", ready: true },
        ],
      },
    ],
  },
];

export const footerColumns: SiteGroup[] = [
  {
    heading: "Services",
    links: [
      { label: "Enterprise AI Development", href: "/services/enterprise-ai", ready: true },
      { label: "AI Voice Agents", href: "/services/ai-voice-agents", ready: true },
      { label: "RAG Assistants", href: "/services/rag-chatbots" },
      { label: "MLOps & Evaluation", href: "/services/mlops" },
      { label: "AI Workflow Automation", href: "/services/ai-automation" },
    ],
  },
  {
    heading: "Industries",
    links: [
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Financial Services", href: "/industries/finance" },
      { label: "Manufacturing", href: "/industries/manufacturing" },
      { label: "Transportation & Logistics", href: "/industries/transportation" },
      { label: "Retail & E-commerce", href: "/industries/retail" },
    ],
  },
  {
    heading: "Platform",
    links: [
      { label: "Reference Architecture", href: "/platform/architecture" },
      { label: "Security & Governance", href: "/platform/security" },
      { label: "Evaluation Framework", href: "/platform/evaluation" },
      { label: "Technology Stack", href: "/platform/stack" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/company/about", ready: true },
      { label: "How We Work", href: "/company/process" },
      { label: "Careers", href: "/company/careers", ready: true },
      { label: "Insights", href: "/insights", ready: true },
      { label: "Case snapshots", href: "/work", ready: true },
      { label: "Contact", href: "/contact", ready: true },
    ],
  },
];

/**
 * Primary conversion target, referenced by the nav, every CTA band and the
 * footer. Points at /contact, whose brief builder keeps the `#start` id — so
 * the older `/#start` links on the phase-one pages still land on a brief form.
 */
export const primaryCta = { label: "Start a project", href: "/contact" };
