/**
 * Site map for the dark-theme site. One source of truth for the nav, the
 * footer, the "related pages" section and (later) the sitemap.
 *
 * `ready: false` means the route is planned but not built yet. The nav renders
 * those as labelled-but-inert items with a "Soon" badge rather than linking
 * into a 404 — so the map can be complete long before all 30+ pages are.
 */
import { industries } from "@/content/industries";
import { articles, publishedCount } from "@/content/pages/insights";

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
  featured?: {
    eyebrow: string;
    title: string;
    text: string;
    href: string;
    cta: string;
    /** Thumbnail shown at the top of the featured card in the mega menu. */
    image?: { src: string; alt: string };
  };
}

export const menus: SiteMenu[] = [
  {
    id: "services",
    label: "Services",
    intro: "Applied AI and the product engineering that puts it to work.",
    groups: [
      {
        // Order is deliberate: the agent work leads, because it is the core
        // of the company. See src/pf/data/capabilities.ts, which the About
        // page renders from the same priority.
        heading: "Agentic Systems",
        links: [
          { label: "Digital FTE (AI Employee)", href: "/services/ai-agent-development", hint: "An AI employee that owns a role", ready: true },
          { label: "Enterprise AI Development", href: "/services/enterprise-ai", hint: "Governance, integration, operating model", ready: true },
          { label: "AI Voice Agents", href: "/services/ai-voice-agents", hint: "Inbound and outbound call handling", ready: true },
          { label: "RAG Chatbots", href: "/services/rag-chatbots", hint: "Answers from your approved sources", ready: true },
          { label: "Generative AI Development", href: "/services/generative-ai-development", hint: "Custom LLM applications", ready: true },
          { label: "Custom Agents & Automation", href: "/services/custom-agents-automation", hint: "Planner, tools, handoff rules", ready: true },
        ],
      },
      {
        heading: "Platform & MLOps",
        links: [
          { label: "MLOps & Evaluation", href: "/services/mlops", hint: "Pipelines, evals, drift monitoring" },
          { label: "Data & Retrieval Engineering", href: "/services/data-engineering", hint: "Ingestion, chunking, vector stores" },
          { label: "API Development & Integration", href: "/services/api-development-integration", hint: "Tools, APIs, webhooks", ready: true },
          { label: "AI Workflow Automation", href: "/services/custom-agents-automation", hint: "Back-office process automation", ready: true },
          { label: "Model Observability", href: "/services/observability", hint: "Traces, cost and quality telemetry" },
        ],
      },
      {
        heading: "Product & advisory",
        links: [
          { label: "Web Development", href: "/services/nextjs-saas-development", hint: "Next.js products built to carry traffic", ready: true },
          { label: "CMS & E-commerce", href: "/services/cms-ecommerce", hint: "Storefronts and editorial platforms", ready: true },
          { label: "Technical Consulting & MVP", href: "/services/technical-consulting-mvp", hint: "Spec, architecture, first build", ready: true },
          // No page yet; the nav says so rather than linking into a 404.
          { label: "Mobile App Development", href: "/services/mobile-app-development" },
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
      image: { src: "/images/hero/agentic-ai-960.webp", alt: "Enterprise AI systems in operation" },
    },
  },
  {
    id: "industries",
    label: "Industries",
    intro: "One concrete workflow per sector, not a logo wall. Every vertical below is a live page.",
    groups: [
      {
        heading: "Regulated",
        links: [
          { label: "Healthcare", href: "/industries/healthcare", hint: "Appointment routing", ready: true },
          { label: "Financial Services", href: "/industries/finance", hint: "Onboarding & document intelligence", ready: true },
          { label: "Insurance", href: "/industries/insurance", hint: "Claims intake & policy support", ready: true },
          { label: "Legal", href: "/industries/legal", hint: "Inbound matter triage", ready: true },
        ],
      },
      {
        heading: "Operations-heavy",
        links: [
          { label: "Manufacturing", href: "/industries/manufacturing", hint: "Maintenance request intake", ready: true },
          { label: "Transportation & Logistics", href: "/industries/transportation", hint: "Shipment updates & dispatch", ready: true },
          { label: "Supply Chain", href: "/industries/supply-chain", hint: "Exception triage & ETAs", ready: true },
          { label: "Construction", href: "/industries/construction", hint: "Daily site reports", ready: true },
          { label: "Retail & E-commerce", href: "/industries/retail", hint: "Order support & shopping help", ready: true },
          { label: "Fashion", href: "/industries/fashion", hint: "Styling & size guidance", ready: true },
        ],
      },
      {
        heading: "Service-led",
        links: [
          { label: "Real Estate", href: "/industries/real-estate", hint: "Lead follow-up", ready: true },
          { label: "Hospitality", href: "/industries/hospitality", hint: "Guest request handling", ready: true },
          { label: "Education", href: "/industries/education", hint: "Enrollment answers", ready: true },
          { label: "Professional Services", href: "/industries/professional-services", hint: "Client onboarding", ready: true },
          { label: "Marketing & Advertising", href: "/industries/marketing", hint: "Campaign & content ops", ready: true },
          { label: "Sports", href: "/industries/sports", hint: "Event-day fan support", ready: true },
          { label: "Travel & Tourism", href: "/industries/travel-tourism", hint: "Booking request capture", ready: true },
        ],
      },
    ],
    featured: {
      eyebrow: "Featured",
      title: "AI that routes patients, not paperwork",
      text: "See how an appointment-routing assistant books, reschedules and hands every clinical question to your staff.",
      href: "/industries/healthcare",
      cta: "Explore Healthcare",
      image: { src: "/industries/healthcare/neural-care.webp", alt: "AI assistant routing patient appointments" },
    },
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
          { label: "Technology Stack", href: "/platform/stack", hint: "What we build with, and why", ready: true },
        ],
      },
      {
        heading: "Products",
        links: [
          { label: "Digital FTE", href: "/services/ai-agent-development", hint: "AI employee that owns a role", ready: true },
          { label: "Customer Support Agent", href: "/projects/customer-support-agent", hint: "Cited first-line support", ready: true },
          { label: "Tenancy MCP", href: "/services/custom-agents-automation#tenancy-mcp", hint: "MCP server for tenancy data", ready: true },
          { label: "Lead Generation GTM", href: "/projects/task-automation-engine", hint: "Source, enrich, first reply", ready: true },
          { label: "LinkedIn Automation", href: "/services/custom-agents-automation#linkedin-automation", hint: "Drafted, you approve the send", ready: true },
        ],
      },
      {
        heading: "Company",
        links: [
          { label: "About AsNexa", href: "/about", hint: "The company, and what we turn down", ready: true },
          { label: "How We Work", href: "/#about", ready: true },
          { label: "Careers", href: "/company/careers", hint: "Three open roles, two in the pipeline", ready: true },
          { label: "Contact", href: "/contact", hint: "Book a call, or build a brief", ready: true },
        ],
      },
      {
        heading: "Resources",
        links: [
          { label: "Blog", href: "/blog", hint: "Write-ups, published on Medium", ready: true },
          { label: "Portfolio", href: "/projects", hint: "Shipped work, with the problem stated", ready: true },
          { label: "Case Studies", href: "/projects?filter=case-studies", hint: "Longer form, one system each", ready: true },
          { label: "Tech Stack", href: "/platform/stack", hint: "What we build with, grouped by job", ready: true },
          { label: "Insights", href: "/insights", hint: `${articles.length} pieces, ${publishedCount} published`, ready: true },
          { label: "Case Snapshots", href: "/work", hint: "Illustrative scenarios, labelled", ready: true },
          { label: "Design System", href: "/design-system", hint: "Internal component reference", ready: true },
        ],
      },
    ],
  },
];

/**
 * Top-level links that sit beside the mega menus in the bar: the pages a
 * visitor most often wants without opening a panel.
 */
export const directLinks: SiteLink[] = [
  { label: "Portfolio", href: "/projects", ready: true },
  { label: "Case Studies", href: "/projects?filter=case-studies", ready: true },
  { label: "Blog", href: "/blog", ready: true },
  { label: "Digital FTE (AI Employee)", href: "/services/ai-agent-development", ready: true },
];

export const footerColumns: SiteGroup[] = [
  {
    heading: "Services",
    links: [
      { label: "Digital FTE (AI Employee)", href: "/services/ai-agent-development", ready: true },
      { label: "Enterprise AI Development", href: "/services/enterprise-ai", ready: true },
      { label: "AI Voice Agents", href: "/services/ai-voice-agents", ready: true },
      { label: "RAG Chatbots", href: "/services/rag-chatbots", ready: true },
      { label: "Web Development", href: "/services/nextjs-saas-development", ready: true },
      { label: "Generative AI Development", href: "/services/generative-ai-development", ready: true },
      { label: "CMS & E-commerce", href: "/services/cms-ecommerce", ready: true },
      { label: "API Development & Integration", href: "/services/api-development-integration", ready: true },
      { label: "All services", href: "/services", ready: true },
    ],
  },
  {
    heading: "Products",
    links: [
      { label: "Digital FTE", href: "/services/ai-agent-development", ready: true },
      { label: "Customer Support Agent", href: "/projects/customer-support-agent", ready: true },
      { label: "Tenancy MCP", href: "/services/custom-agents-automation#tenancy-mcp", ready: true },
      { label: "Lead Generation GTM", href: "/projects/task-automation-engine", ready: true },
      { label: "LinkedIn Automation", href: "/services/custom-agents-automation#linkedin-automation", ready: true },
    ],
  },
  {
    // Every industry page, so each one is linked from every page of the site.
    heading: "Industries",
    links: [
      ...industries.map((i) => ({ label: i.name, href: `/industries/${i.slug}`, ready: true })),
      { label: "Marketing & Advertising", href: "/industries/marketing", ready: true },
      { label: "Supply Chain", href: "/industries/supply-chain", ready: true },
    ],
  },
  {
    heading: "Work & writing",
    links: [
      { label: "Portfolio", href: "/projects", ready: true },
      { label: "Case Studies", href: "/projects?filter=case-studies", ready: true },
      { label: "Blog", href: "/blog", ready: true },
      { label: "Platform stack", href: "/platform/stack", ready: true },
      { label: "Case snapshots", href: "/work", ready: true },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about", ready: true },
      { label: "How We Work", href: "/#about", ready: true },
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
export const primaryCta = { label: "Request a Consultancy Session", href: "/contact" };
