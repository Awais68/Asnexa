// ─────────────────────────────────────────────────────────────
// EDIT ME: every section on the site pulls from this one file.
// Replace the placeholder values with your real details.
// ─────────────────────────────────────────────────────────────

import { projectCount } from "./projects.ts";

export const profile = {
  name: "Awais Niaz",
  role: "Full-Stack Developer & AI Agent Engineer",
  // Static second line of the home H1 (the LCP element), never animated.
  headline: "Full-Stack & Agentic AI Engineer",
  tagline:
    `Full-Stack & Agentic AI Engineer serving clients worldwide, building autonomous AI agents, Digital FTEs, and production SaaS with Next.js, TypeScript, and the OpenAI Agents SDK. 5+ years, ${projectCount} projects shipped.`,
  bioLong:
    `Awais Niaz is a Full-Stack & Agentic AI Engineer working with teams worldwide. Over 5+ years, he has delivered ${projectCount} projects spanning autonomous AI agents, Digital FTEs (AI Employees), and SaaS applications built with Next.js, TypeScript, Python, and the OpenAI Agents SDK. He currently architects production-grade autonomous agents at Botsfy, specializing in persistent memory management, multi-tool orchestration, and human-in-the-loop guardrails. His earlier work includes full-stack applications for UK-based clients at 3ACE, ERP frontends at SuperNova Solutions, and web products at SaylaniTech. He founded ASNEXA Technologies, an agency focused on AI-powered products and automation systems. He works with founders and operations teams to turn manual, repetitive workflows into self-running systems that keep working after everyone logs off.`,
  // NAP: consistent Name, Address, Phone across the whole site.
  location: "Pakistan",
  // EDIT ME: city + country drive NAP consistency, local SEO, and the Google Maps embed.
  city: "Pakistan",
  country: "Pakistan",
  // EDIT ME: what the Google Maps embed centres on, and how far it zooms out.
  // Zoom 4 frames the continental US; raise it to focus a single state or city.
  mapQuery: "Pakistan",
  mapZoom: 2,
  timezone: "Asia/Karachi",
  tzAbbr: "PKT",
  email: "asnexatechnologies@gmail.com",
  phone: "+92 335 2204606",
  availability: "Available for AI Agent & SaaS projects",
  founderLine: "Building AI-powered products & automation systems.",
  // EDIT ME: words that cycle in the hero typewriter line "a [X] Specialist".
  // typewriterRoles: ["TypeScript", "Full-Stack", "AI Agent", "Next.js"],
  typewriterRoles: [
    "Full Stack Digital FTE",
    "Python AI Developer",
    "AI-Driven Engineer",
    "Spec-Driven Developer",
    "Next.js SaaS Architect",
    "TypeScript Specialist",
    "Full-Stack",
    "AI Agent Developer",
    "Next.js",
    "OpenClaw Personal Agent Builder",
  ],
  social: {
    linkedin: "https://www.linkedin.com/in/awaisniaz-dev/",
    github: "https://github.com/Awais68",
    twitter: "https://x.com/AwaisNiaz1709",
    instagram: "https://www.instagram.com/awaisshaikh0002/",
    facebook: "https://www.facebook.com/awais.shaikh.662440/",
    medium: "https://medium.com/@asnexatechnologies",
    upwork: "https://www.upwork.com/freelancers/~01d046da6d1f21cfd6",
    // Public profile, not the /sellers/<name>/edit dashboard URL.
    fiverr: "https://www.fiverr.com/funterboy809",
  },
  stats: [
    { value: "5+", label: "Years in tech" },
    { value: String(projectCount), label: "Projects shipped" },
    { value: "1", label: "SaaS product founded" },
    { value: "2", label: "Concurrent senior roles" },
  ],
};

export type SocialLink = {
  label: string;
  handle: string;
  href: string;
};

export const socialLinks: SocialLink[] = [
  {
    label: "LinkedIn",
    handle: "in/awaisniaz-dev",
    href: profile.social.linkedin,
  },
  { label: "GitHub", handle: "@Awais68", href: profile.social.github },
  {
    label: "X (Twitter)",
    handle: "@AwaisNiaz1709",
    href: profile.social.twitter,
  },
  {
    label: "Instagram",
    handle: "@awaisshaikh0002",
    href: profile.social.instagram,
  },
  {
    label: "Facebook",
    handle: "Awais Shaikh",
    href: profile.social.facebook,
  },
  {
    label: "Medium",
    handle: "@asnexatechnologies",
    href: profile.social.medium,
  },
];

export const comparisonRows = [
  { label: "Hours", human: "9–5, weekends off", agent: "24 / 7" },
  {
    label: "Ramp-up",
    human: "Weeks of onboarding",
    agent: "Deployed with your SOPs",
  },
  {
    label: "Cost",
    human: "Salary + benefits + overhead",
    agent: "Fixed subscription, no overhead",
  },
  { label: "Scaling", human: "Hire again", agent: "Clone the agent" },
  {
    label: "Consistency",
    human: "Varies by day",
    agent: "Same output, every run",
  },
  {
    label: "Supervision",
    human: "Needs active management",
    agent: "Self-operating, exception-only",
  },
];

// EDIT ME: the 6 service cards. `slug` maps to /services/[slug], `icon` is a
// lucide-react icon name (see iconMap in src/lib/icons.ts), `accent` picks the
// per-service accent color used for that detail page's glow + step badges.
export type ServiceIcon =
  | "bot"
  | "workflow"
  | "layout"
  | "shopping-cart"
  | "compass"
  | "plug"
  | "sparkles"
  | "messages-square"
  | "mic";
export type ServiceAccent =
  | "violet"
  | "blue"
  | "amber"
  | "teal"
  | "rose"
  | "indigo"
  | "emerald"
  | "cyan"
  | "orange";

export type Service = {
  slug: string;
  title: string;
  description: string;
  bullets: string[];
  href: string;
  icon: ServiceIcon;
  accent: ServiceAccent;
  /** Card artwork, served from /public/agentic-ai. */
  image: string;
  imageAlt: string;
};

export const services: Service[] = [
  {
    slug: "ai-agent-development",
    title: "Digital FTE (AI Employee) Development",
    description: "Autonomous AI agents that handle business operations 24/7.",
    bullets: [
      "Autonomous AI Employees that work 24/7",
      "Monday Morning CEO Briefing with financial audits",
      "Email management and automated responses",
    ],
    href: "/services/ai-agent-development",
    icon: "bot",
    accent: "violet",
    image: "/agentic-ai/digital-fte-service-card.jpg",
    imageAlt:
      "A Digital FTE working a 24/7 shift across Gmail, LinkedIn, Facebook, and Instagram from one console",
  },
  {
    slug: "custom-agents-automation",
    title: "Custom Agents & Automation",
    description:
      "Agents powered by modern agent frameworks, wired into your real tools and workflows.",
    bullets: [
      "OpenAI Agents SDK development",
      "n8n / workflow automation",
      "Custom task-specific agents",
    ],
    href: "/services/custom-agents-automation",
    icon: "workflow",
    accent: "blue",
    image: "/agentic-ai/workflow-automation.jpg",
    imageAlt:
      "Automation workflow being wired together across business tools",
  },
  {
    slug: "nextjs-saas-development",
    title: "Next.js SaaS Development",
    description:
      "Full-stack SaaS products built with a spec-driven process, from MVP to production scale.",
    bullets: [
      "Next.js 16 with the App Router",
      "TypeScript for type safety",
      "Spec-driven development process",
    ],
    href: "/services/nextjs-saas-development",
    icon: "layout",
    accent: "amber",
    image: "/agentic-ai/custom-software-development-services.jpg",
    imageAlt:
      "Developer building a multi-screen SaaS product interface",
  },
  {
    slug: "cms-ecommerce",
    title: "CMS & E-commerce",
    description:
      "Custom storefronts and content platforms tailored to how your business actually runs.",
    bullets: [
      "Headless CMS integrations",
      "Custom theme development",
      "Storefront performance tuning",
    ],
    href: "/services/cms-ecommerce",
    icon: "shopping-cart",
    accent: "teal",
    image: "/agentic-ai/service-cms-ecommerce-card.jpg",
    imageAlt:
      "CMS entry editor beside a live storefront preview of the same page",
  },
  {
    slug: "technical-consulting-mvp",
    title: "Technical Consulting & MVP",
    description:
      "Spec-first consulting, rapid MVP builds, and architecture reviews for early-stage products.",
    bullets: [
      "Spec-driven consulting",
      "AI implementation strategy",
      "Architecture design reviews",
    ],
    href: "/services/technical-consulting-mvp",
    icon: "compass",
    accent: "rose",
    image: "/agentic-ai/agent-strategy-consulting.jpg",
    imageAlt:
      "Consultant reviewing product metrics before scoping an MVP build",
  },
  {
    slug: "api-development-integration",
    title: "API Development & Integration",
    description:
      "APIs and integrations that connect your product to the tools your users already rely on.",
    bullets: [
      "RESTful & GraphQL API design",
      "Third-party integrations & webhooks",
      "OpenAPI / Swagger documentation",
    ],
    href: "/services/api-development-integration",
    icon: "plug",
    accent: "indigo",
    image: "/agentic-ai/ai-integration.jpg",
    imageAlt:
      "APIs and services being integrated into a connected platform",
  },
  {
    slug: "generative-ai-development",
    title: "Generative AI Development",
    description:
      "Custom LLM applications, RAG systems, and AI-powered products built for production.",
    bullets: [
      "LLM fine-tuning & custom models",
      "RAG & vector search systems",
      "AI agents & multi-step workflows",
      "Production MLOps & evaluation",
    ],
    href: "/services/generative-ai-development",
    icon: "sparkles",
    accent: "emerald",
    image: "/agentic-ai/custom-llm-development.jpg",
    imageAlt:
      "Generative AI capabilities fanning out from a single model layer",
  },
  {
    slug: "rag-chatbot-development",
    title: "RAG Chatbot Development",
    description:
      "Chatbots that answer from your own documents and cite the passage they used, instead of guessing.",
    bullets: [
      "Retrieval over your docs, tickets, and policies",
      "Citations on every answer",
      "Escalation when confidence is low",
    ],
    href: "/services/rag-chatbots",
    icon: "messages-square",
    accent: "cyan",
    image: "/agentic-ai/rag-development.jpg",
    imageAlt:
      "A retrieval-augmented chatbot answering questions from a company knowledge base",
  },
  {
    slug: "voice-ai-agents",
    title: "Voice AI Agents",
    description:
      "Phone and in-app voice agents that hold a real conversation, take the action, and hand off cleanly.",
    bullets: [
      "Low-latency speech-to-speech pipelines",
      "Tool calling into your CRM and booking systems",
      "Warm transfer to a human with full context",
    ],
    href: "/services/ai-voice-agents",
    icon: "mic",
    accent: "orange",
    image: "/agentic-ai/genai-voice-assistant.jpg",
    imageAlt:
      "A voice AI agent handling a live call and acting on the caller's request",
  },
];

// EDIT ME: "What's Different" 2x2 grid on the /services overview page.
export const whatsDifferent = [
  {
    title: "Spec-Driven Approach",
    description:
      "Clear specifications before coding means fewer surprises, less rework, and a product that matches your brief.",
  },
  {
    title: "AI-First Development",
    description:
      "The OpenAI Agents SDK and modern automation tooling, applied where they actually save your team time.",
  },
  {
    title: "Modern Tech Stack",
    description:
      "Next.js 15, TypeScript, and Tailwind CSS, built for performance and easy to hand off to another engineer.",
  },
  {
    title: "Full-Stack Expertise",
    description:
      "Frontend, backend, APIs, and deployment. One person who understands the whole system, not just their slice.",
  },
];

// ─────────────────────────────────────────────────────────────
// Full detail pages at /services/[slug]. One entry per service
// (slug must match `services` above). Review pricing numbers and included
// items before publishing changes to an offer.
// ─────────────────────────────────────────────────────────────
export type PricingTier = {
  name: string;
  price: string;
  unit: string;
  features: string[];
  popular?: boolean;
};

export type ServiceDetail = {
  slug: string;
  title: string;
  /** Page-specific <title> part when `title` is too long or short for 30–60 chars with the brand. */
  metaTitle?: string;
  subtitle: string;
  description: string;
  /** Meta description, 120–160 chars. Falls back to `description`. */
  seoDescription?: string;
  icon: ServiceIcon;
  accent: ServiceAccent;
  included: string[];
  tech: string[];
  howItWorks: { title: string; description: string }[];
  pricing: PricingTier[];
  faqs: { q: string; a: string }[];
};

export const serviceDetails: ServiceDetail[] = [
  {
    slug: "ai-agent-development",
    seoDescription:
      "Digital FTEs are AI employees that own a role end to end. We build them on OpenAI Agents SDK, LangGraph and n8n, scoped, permissioned and supervised.",
    title: "Digital FTE (AI Employee) Development",
    subtitle: "Transform How You Work with AI Employees That Never Sleep",
    description:
      "Autonomous AI Employees that work 24/7, handling business operations, financial audits, email management, customer support, and more. Built spec-first so you know exactly what your Digital FTE will and won't do.",
    icon: "bot",
    accent: "violet",
    included: [
      "Autonomous AI Employees that work 24/7",
      "Monday Morning CEO Briefing with financial audits",
      "Email management and automated responses",
      "Customer support automation",
      "Task and project management oversight",
      "Local-first, privacy-focused architecture",
      "General Agents framework implementation",
      "Multi-channel monitoring (Gmail, WhatsApp, etc.)",
    ],
    tech: [
      "OpenAI Agents SDK",
      "TypeScript",
      "Python",
      "n8n",
      "General Agents",
    ],
    howItWorks: [
      {
        title: "Discovery & spec",
        description:
          "We document the exact workflow, inputs, outputs, and guardrails the agent must follow.",
      },
      {
        title: "Prototype",
        description:
          "A working agent runs against real sample data so you can see behavior early.",
      },
      {
        title: "Integrate",
        description:
          "The agent is wired into your tools, inboxes, and data sources.",
      },
      {
        title: "Deploy",
        description:
          "Production deployment with monitoring, logging, and alerting in place.",
      },
      {
        title: "Operate & tune",
        description:
          "We refine prompts and rules over a tuning window until output is reliable.",
      },
    ],
    pricing: [
      {
        name: "Starter Agent",
        price: "$2,500",
        unit: "/project",
        features: [
          "Single workflow",
          "Up to 2 integrations",
          "Basic monitoring",
          "2-week delivery",
        ],
      },
      {
        name: "Production Agent",
        price: "$6,000",
        unit: "/project",
        popular: true,
        features: [
          "Multi-step workflows",
          "Up to 5 integrations",
          "Full monitoring & alerts",
          "Human-in-the-loop approvals",
          "4-week delivery",
        ],
      },
      {
        name: "Agent Retainer",
        price: "$1,500",
        unit: "/month",
        features: [
          "Ongoing operation",
          "Continuous tuning",
          "Priority support",
          "Monthly reporting",
        ],
      },
    ],
    faqs: [
      {
        q: "What can an agent actually do on its own?",
        a: "Well-defined, repeatable work: triage, cross-system reconciliation, data entry and validation, reporting, drafting, routing, and status chasing. Judgement-heavy or reputationally sensitive decisions stay behind a human approval gate by design.",
      },
      {
        q: "How do you stop it going off the rails?",
        a: "Four layers: an approved written spec with explicit boundaries, scoped credentials so it can only touch what its role needs, approval gates on high-stakes actions, and a fallback path that escalates with the full trace when it hits a case it was not designed for.",
      },
      {
        q: "Do I own the agent?",
        a: "Yes. You own the full codebase, prompts, and infrastructure access on delivery.",
      },
    ],
  },
  {
    slug: "custom-agents-automation",
    seoDescription:
      "Task-specific AI agents and automations wired into the tools you already use, from n8n workflows to bespoke agents, so routine work runs on its own.",
    title: "Custom Agents & Automation",
    subtitle: "Your Workflows, Running Themselves",
    description:
      "Task-specific agents and automations wired into the tools you already use. From n8n workflows to bespoke agents, we connect the moving parts of your business so routine work happens without anyone touching it.",
    icon: "workflow",
    accent: "blue",
    included: [
      "Workflow mapping & spec",
      "n8n / workflow automation",
      "Custom task-specific agents",
      "CRM & spreadsheet syncing",
      "Webhook & API plumbing",
      "Retry & error handling",
      "Notification routing",
      "Documentation & handover",
    ],
    tech: ["n8n", "TypeScript", "Python", "REST/Webhooks", "Zapier"],
    howItWorks: [
      {
        title: "Map the workflow",
        description:
          "We chart every manual step and decide what to automate first.",
      },
      {
        title: "Design",
        description:
          "A spec defines triggers, actions, and fallbacks for each automation.",
      },
      {
        title: "Build",
        description:
          "Workflows and agents are built and tested against real data.",
      },
      {
        title: "Connect",
        description:
          "Everything is wired into your existing tools and accounts.",
      },
      {
        title: "Monitor",
        description:
          "Live monitoring with alerts so failures never pass silently.",
      },
    ],
    pricing: [
      {
        name: "Single Automation",
        price: "$1,200",
        unit: "/project",
        features: [
          "One workflow",
          "Up to 3 steps",
          "Basic error handling",
          "1-week delivery",
        ],
      },
      {
        name: "Automation Suite",
        price: "$4,000",
        unit: "/project",
        popular: true,
        features: [
          "Multiple workflows",
          "Custom agent logic",
          "Full error handling",
          "Monitoring dashboard",
          "3-week delivery",
        ],
      },
      {
        name: "Ops Retainer",
        price: "$1,000",
        unit: "/month",
        features: [
          "Ongoing maintenance",
          "New automations",
          "Priority fixes",
          "Monthly review",
        ],
      },
    ],
    faqs: [
      {
        q: "Which tools can you connect?",
        a: "Anything with an API or a webhook: CRMs, spreadsheets, email, chat, payment providers, and internal tools.",
      },
      {
        q: "What if a workflow breaks?",
        a: "Every automation ships with retries and alerting, so a failure reaches us before it reaches your customer. Retainer clients get priority on fixes.",
      },
      {
        q: "Can you work with my existing n8n setup?",
        a: "Yes. We can extend your existing instance or stand up a new one, whichever is cleaner for your setup.",
      },
    ],
  },
  {
    slug: "nextjs-saas-development",
    seoDescription:
      "Full-stack SaaS built with Next.js and TypeScript, from MVP to production. You approve a written spec before any code, then we ship on maintainable infra.",
    title: "Next.js SaaS Development",
    subtitle: "Production SaaS, Spec-First",
    description:
      "Full-stack SaaS products built with Next.js and TypeScript, from MVP to production scale. A spec-driven process means you approve exactly what gets built before code exists, and then it ships on modern, maintainable infrastructure.",
    icon: "layout",
    accent: "amber",
    included: [
      "Product spec & architecture",
      "Next.js 16 App Router build",
      "TypeScript end to end",
      "Auth & billing integration",
      "Database design & ORM setup",
      "Responsive, accessible UI",
      "CI/CD & deployment",
      "Performance & SEO tuning",
      "Handover docs",
    ],
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma ORM", "Vercel"],
    howItWorks: [
      {
        title: "Spec",
        description:
          "We write the product spec: features, data model, and success criteria.",
      },
      {
        title: "Design",
        description:
          "Architecture and UI are designed against the spec before building.",
      },
      {
        title: "Build",
        description:
          "The app is built in typed, reviewable slices you can follow along.",
      },
      {
        title: "Deploy",
        description:
          "CI/CD, environments, and production deployment are set up.",
      },
      {
        title: "Scale",
        description:
          "Performance, monitoring, and iteration once real users arrive.",
      },
    ],
    pricing: [
      {
        name: "MVP",
        price: "$5,000",
        unit: "/starting at",
        features: [
          "Core feature set",
          "Auth included",
          "Single environment",
          "4–6 week delivery",
        ],
      },
      {
        name: "Full SaaS",
        price: "$12,000",
        unit: "/starting at",
        popular: true,
        features: [
          "Full feature set",
          "Auth + billing",
          "Multi-environment CI/CD",
          "Admin tooling",
          "8–12 week delivery",
        ],
      },
      {
        name: "Growth Retainer",
        price: "$3,000",
        unit: "/month",
        features: [
          "Ongoing development",
          "New features",
          "Monitoring & support",
          "Roadmap planning",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you take over an existing codebase?",
        a: "Yes, after a short architecture review to map what is already there.",
      },
      {
        q: "Do you handle billing and auth?",
        a: "Yes, wired in through well-supported providers rather than a custom implementation.",
      },
      {
        q: "How do you keep scope from ballooning?",
        a: "The approved spec is the contract. Anything new is handled as an explicit addition, priced and scheduled before it is built.",
      },
    ],
  },
  {
    slug: "cms-ecommerce",
    seoDescription:
      "Custom storefronts and headless CMS builds shaped around how your business runs: fast, performance-tuned commerce your team can edit without code.",
    title: "CMS & E-commerce",
    subtitle: "Storefronts Built Around Your Business",
    description:
      "Custom storefronts and content platforms tailored to how your business actually runs. Headless CMS, custom themes, and performance-tuned commerce that your team can edit without touching code.",
    icon: "shopping-cart",
    accent: "teal",
    included: [
      "Headless CMS integration",
      "Custom theme development",
      "Product & catalog modeling",
      "Checkout & payments",
      "Content editing workflows",
      "Storefront performance tuning",
      "SEO & metadata",
      "Analytics setup",
    ],
    tech: ["Next.js", "Sanity CMS", "Stripe", "Tailwind CSS", "Vercel"],
    howItWorks: [
      {
        title: "Scope",
        description: "We map your catalog, content model, and editing needs.",
      },
      {
        title: "Model",
        description: "The CMS schema and commerce data model are designed.",
      },
      {
        title: "Build",
        description: "A custom theme and storefront are built on the model.",
      },
      {
        title: "Launch",
        description: "Payments, SEO, and analytics go live with the store.",
      },
      {
        title: "Handover",
        description:
          "Your team is trained to edit content without developer help.",
      },
    ],
    pricing: [
      {
        name: "Content Site",
        price: "$3,000",
        unit: "/project",
        features: [
          "Headless CMS",
          "Custom theme",
          "Up to 10 templates",
          "3-week delivery",
        ],
      },
      {
        name: "Full Storefront",
        price: "$7,500",
        unit: "/project",
        popular: true,
        features: [
          "CMS + commerce",
          "Custom checkout",
          "Payments & tax",
          "Analytics",
          "5–6 week delivery",
        ],
      },
      {
        name: "Care Plan",
        price: "$800",
        unit: "/month",
        features: [
          "Content support",
          "Performance monitoring",
          "Small changes",
          "Monthly report",
        ],
      },
    ],
    faqs: [
      {
        q: "Which CMS do you use?",
        a: "Usually Sanity, though we can work with whichever headless CMS your team already knows.",
      },
      {
        q: "Can my team edit content themselves?",
        a: "Yes. That is the point of a headless CMS, and we set up editing workflows your non-technical team can use without a developer.",
      },
      {
        q: "Do you migrate from an existing store?",
        a: "Yes, content and catalog migration can be scoped into the build.",
      },
    ],
  },
  {
    slug: "technical-consulting-mvp",
    seoDescription:
      "Spec-first technical consulting, architecture reviews and rapid MVP builds for early-stage products: a clear plan and a working MVP before a full build.",
    title: "Technical Consulting & MVP",
    subtitle: "From Idea to Validated Build",
    description:
      "Spec-first consulting, rapid MVP builds, and architecture reviews for early-stage products. Get a clear technical plan and a working MVP without committing to a full build before you've validated the idea.",
    icon: "compass",
    accent: "rose",
    included: [
      "Spec-driven consulting",
      "AI implementation strategy",
      "Architecture design reviews",
      "Tech stack recommendations",
      "Rapid MVP scoping",
      "Build vs. buy guidance",
      "Roadmap planning",
      "Founder-friendly documentation",
    ],
    tech: ["Next.js", "TypeScript", "OpenAI Agents SDK", "Figma", "Notion"],
    howItWorks: [
      {
        title: "Intro call",
        description: "We talk through the idea, constraints, and goals.",
      },
      {
        title: "Review",
        description:
          "We assess the current state, market, and technical options.",
      },
      {
        title: "Spec",
        description: "You get a written spec and architecture recommendation.",
      },
      {
        title: "MVP",
        description: "An optional rapid MVP validates the core assumption.",
      },
      {
        title: "Roadmap",
        description: "A prioritized plan for what to build next, and why.",
      },
    ],
    pricing: [
      {
        name: "Advisory Call",
        price: "$300",
        unit: "/session",
        features: [
          "90-minute deep dive",
          "Written summary",
          "Stack recommendation",
        ],
      },
      {
        name: "MVP Sprint",
        price: "$4,500",
        unit: "/project",
        popular: true,
        features: [
          "Full spec",
          "Working MVP",
          "Architecture doc",
          "2–3 week delivery",
        ],
      },
      {
        name: "Fractional CTO",
        price: "$2,500",
        unit: "/month",
        features: [
          "Ongoing advisory",
          "Architecture reviews",
          "Hiring support",
          "Roadmap ownership",
        ],
      },
    ],
    faqs: [
      {
        q: "Is a call enough to get value?",
        a: "Often yes for a single specific decision. Bigger questions are better handled as a spec engagement.",
      },
      {
        q: "Do you build the MVP yourself?",
        a: "Yes. MVP sprints are built by our engineers directly against the approved spec.",
      },
      {
        q: "Can this roll into a full build?",
        a: "Yes, consulting fees can carry over as credit into a follow-on SaaS build.",
      },
    ],
  },
  {
    slug: "api-development-integration",
    seoDescription:
      "REST and GraphQL APIs, third-party integrations and webhooks that connect your product to the tools your users rely on, documented and built to last.",
    title: "API Development & Integration",
    subtitle: "Connect Everything, Cleanly",
    description:
      "APIs and integrations that connect your product to the tools your users already rely on. Well-documented REST and GraphQL APIs, third-party integrations, and webhooks built to be maintained, not just shipped.",
    icon: "plug",
    accent: "indigo",
    included: [
      "RESTful & GraphQL API design",
      "Third-party integrations",
      "Webhook handling",
      "Authentication & rate limiting",
      "OpenAPI / Swagger docs",
      "Versioning strategy",
      "Automated tests",
      "Monitoring & logging",
    ],
    tech: ["Node.js", "TypeScript", "GraphQL", "PostgreSQL", "OpenAPI"],
    howItWorks: [
      {
        title: "Contract",
        description: "We define the API contract and data shapes up front.",
      },
      {
        title: "Design",
        description:
          "Endpoints, auth, and versioning are designed against the contract.",
      },
      {
        title: "Build",
        description: "The API is built with automated tests from day one.",
      },
      {
        title: "Document",
        description: "OpenAPI/Swagger docs are generated for consumers.",
      },
      {
        title: "Integrate",
        description:
          "Third-party services and webhooks are wired in and monitored.",
      },
    ],
    pricing: [
      {
        name: "Single Integration",
        price: "$1,500",
        unit: "/project",
        features: [
          "One integration",
          "Webhook handling",
          "Basic docs",
          "1–2 week delivery",
        ],
      },
      {
        name: "API Build",
        price: "$5,500",
        unit: "/project",
        popular: true,
        features: [
          "Full REST or GraphQL API",
          "Auth & rate limiting",
          "OpenAPI docs",
          "Test suite",
          "4-week delivery",
        ],
      },
      {
        name: "Integration Retainer",
        price: "$1,200",
        unit: "/month",
        features: [
          "New integrations",
          "Maintenance",
          "Monitoring",
          "Priority support",
        ],
      },
    ],
    faqs: [
      {
        q: "REST or GraphQL?",
        a: "It depends on who consumes it. We recommend one or the other after looking at how the API will actually be used.",
      },
      {
        q: "Do you document the API?",
        a: "Yes. OpenAPI/Swagger documentation is part of every API build.",
      },
{
    q: "Can you integrate a service I don't see listed?",
    a: "Almost certainly. If the service has an API, it can be integrated.",
  },
],
},
{
  slug: "generative-ai-development",
  seoDescription:
    "Custom LLM applications, RAG systems and multi-agent workflows built for production, each starting from a written spec of what it will and won't do.",
  title: "Generative AI Development",
  subtitle: "Custom LLM Applications & RAG Systems for Production",
  description:
    "Custom LLM applications, RAG systems, and AI-powered products built for production. From fine-tuned models to multi-agent workflows, we build generative AI systems that solve real business problems, not demos. Every engagement starts with a written spec so you know exactly what the system will and won't do before a line of code exists.",
  icon: "sparkles",
  accent: "emerald",
  included: [
    "LLM fine-tuning & custom model training",
    "RAG & vector search systems (Qdrant, Pinecone, Weaviate)",
    "AI agents & multi-step workflows (OpenAI Agents SDK, LangGraph)",
    "Prompt engineering & evaluation frameworks",
    "Production MLOps: monitoring, guardrails, observability",
    "Multi-modal: text, image, audio, video generation",
    "Private deployment: on-prem, VPC, or edge",
    "Cost optimization & token efficiency",
  ],
  tech: [
    "OpenAI / Anthropic / Google Gemini",
    "LangChain / LangGraph / OpenAI Agents SDK",
    "Qdrant / Pinecone / Weaviate",
    "Python / TypeScript",
    "Docker / Kubernetes",
    "Vercel / AWS / GCP",
  ],
  howItWorks: [
    {
      title: "Discovery & Use Case Definition",
      description:
        "We identify the highest-impact generative AI use case, define success criteria, and map data sources.",
    },
    {
      title: "Prototype & Evaluation",
      description:
        "A working prototype runs against your real data with automated evals so you can measure quality before committing.",
    },
    {
      title: "Architecture & Guardrails",
      description:
        "We design the production architecture: model selection, RAG pipeline, guardrails, monitoring, and deployment strategy.",
    },
    {
      title: "Build & Integrate",
      description:
        "The system is built end-to-end and wired into your products, APIs, and user-facing interfaces.",
    },
    {
      title: "Deploy & Optimize",
      description:
        "Production deployment with observability, cost tracking, and continuous evaluation. We tune prompts, retrieval, and models post-launch.",
    },
  ],
  pricing: [
    {
      name: "RAG Prototype",
      price: "$3,500",
      unit: "/project",
      features: [
        "Custom RAG pipeline",
        "Your data sources",
        "Automated eval framework",
        "2-week delivery",
      ],
    },
    {
      name: "Production GenAI System",
      price: "$10,000",
      unit: "/starting at",
      popular: true,
      features: [
        "Multi-agent workflows",
        "Fine-tuned / custom models",
        "Full MLOps & monitoring",
        "Guardrails & safety",
        "6–8 week delivery",
      ],
    },
    {
      name: "GenAI Retainer",
      price: "$2,500",
      unit: "/month",
      features: [
        "Ongoing model tuning",
        "New use cases",
        "Eval & monitoring",
        "Priority support",
      ],
    },
  ],
  faqs: [
    {
      q: "Do you fine-tune models or just use APIs?",
      a: "Both. For most use cases, RAG with strong prompts and evals outperforms fine-tuning at lower cost. We'll recommend the right approach after discovery.",
    },
    {
      q: "How do you handle hallucinations and accuracy?",
      a: "RAG with citation-backed responses, automated evaluation frameworks, confidence scoring, and human-in-the-loop guardrails for sensitive outputs.",
    },
    {
      q: "Can you work with my private/on-prem data?",
      a: "Yes. We architect for private deployment (VPC, on-prem, or edge) using open-source models (Llama, Mistral) or private endpoints for proprietary models.",
    },
    {
      q: "What's the difference between this and the AI Agent service?",
      a: "Digital FTEs are autonomous employees for operations. Generative AI Development builds custom LLM-powered products, RAG systems, and multi-modal applications: the underlying AI capability layer.",
    },
  ],
},
  {
    slug: "rag-chatbot-development",
    title: "RAG Chatbot Development",
    subtitle: "A Chatbot That Answers From Your Documents, With Receipts",
    description:
      "Retrieval-augmented chatbots grounded in your own help centre, policies, product docs, and ticket history. Every answer carries the passage it came from, low-confidence questions escalate instead of guessing, and quality is scored against a real question set before launch.",
    icon: "messages-square",
    accent: "cyan",
    included: [
      "Document ingestion and chunking tuned per source type",
      "Hybrid keyword + vector retrieval with re-ranking",
      "Inline citations back to the exact source passage",
      "A scored evaluation set built from your real questions",
      "Confidence thresholds with escalation to a human",
      "Streaming answers with conversation memory",
      "Embeddable web widget, or an API for your own UI",
      "Knowledge-gap reporting on questions it could not answer",
    ],
    tech: [
      "OpenAI",
      "Anthropic Claude",
      "Qdrant",
      "pgvector",
      "LangGraph",
      "TypeScript",
      "Python",
      "Next.js",
    ],
    howItWorks: [
      {
        title: "Corpus review",
        description:
          "We look at what content actually exists, what state it is in, and which questions it can honestly answer.",
      },
      {
        title: "Evaluation set first",
        description:
          "Real questions with expected answers are written before the bot is built. That set defines what working means.",
      },
      {
        title: "Retrieval build",
        description:
          "Ingestion, chunking, embeddings, hybrid search, and re-ranking, tuned against the scored question set.",
      },
      {
        title: "Answer layer",
        description:
          "Grounded generation with citations, refusal on low confidence, and escalation with the transcript attached.",
      },
      {
        title: "Ship & tune",
        description:
          "Deployed with tracing and a knowledge-gap report, then tuned against real traffic for a fixed window.",
      },
    ],
    pricing: [
      {
        name: "Starter Bot",
        price: "$2,000",
        unit: "/project",
        features: [
          "One content source",
          "Citation-backed answers",
          "Embeddable widget",
          "2-week delivery",
        ],
      },
      {
        name: "Production RAG",
        price: "$5,500",
        unit: "/project",
        popular: true,
        features: [
          "Multiple content sources",
          "Hybrid retrieval + re-ranking",
          "Scored evaluation set",
          "Escalation + handoff flow",
          "4-week delivery",
        ],
      },
      {
        name: "RAG Retainer",
        price: "$1,200",
        unit: "/month",
        features: [
          "Content re-indexing",
          "Eval regression runs",
          "Knowledge-gap reporting",
          "Priority support",
        ],
      },
    ],
    faqs: [
      {
        q: "How is this different from pasting my docs into ChatGPT?",
        a: "Context windows do not scale to a real corpus and give you no way to measure quality. A RAG system retrieves only the relevant passages per question, cites them, is scored against a fixed question set, and refuses rather than inventing when retrieval comes back weak.",
      },
      {
        q: "What stops it from making things up?",
        a: "Three things: answers are generated only from retrieved passages, every claim carries a citation a reader can open, and a confidence threshold routes weak retrievals to a human instead of to a guess.",
      },
      {
        q: "What content can it read?",
        a: "PDFs, web pages, help-centre exports, Notion or Confluence spaces, spreadsheets, and past ticket history. Parsing is set up per source type, because a policy PDF and a ticket thread do not chunk the same way.",
      },
      {
        q: "How do you know it actually works?",
        a: "A scored evaluation set built from your real questions exists before the bot does. You see baseline scores at prototype, and every prompt or model change is re-scored against the same set.",
      },
    ],
  },
  {
    slug: "voice-ai-agents",
    title: "Voice AI Agents",
    subtitle: "Agents That Take the Call and Finish the Job",
    description:
      "Phone and in-app voice agents built on low-latency speech pipelines. They hold a natural conversation, call your real systems to book, update, or check something, and transfer to a human with the full context when the call goes outside their scope.",
    icon: "mic",
    accent: "orange",
    included: [
      "Low-latency speech-to-speech pipeline with barge-in",
      "Telephony integration (inbound and outbound)",
      "Tool calling into CRM, calendar, and booking systems",
      "Warm transfer to a human with the transcript attached",
      "Scoped permissions on anything that writes or charges",
      "Call transcripts, recordings, and per-call tracing",
      "Multilingual handling, including Urdu and English",
      "After-call summaries written into your system of record",
    ],
    tech: [
      "OpenAI Realtime",
      "Deepgram",
      "ElevenLabs",
      "Twilio",
      "LiveKit",
      "TypeScript",
      "Python",
      "Postgres",
    ],
    howItWorks: [
      {
        title: "Call-flow spec",
        description:
          "We write down what the agent may say, what it may do, and the exact point where a human takes over.",
      },
      {
        title: "Voice prototype",
        description:
          "A callable prototype on a test number so you hear the latency, the interruptions, and the tone early.",
      },
      {
        title: "Tool wiring",
        description:
          "The agent is connected to the systems that make the call useful: calendar, CRM, order, or ticket APIs.",
      },
      {
        title: "Handoff & guardrails",
        description:
          "Escalation triggers, warm transfer, refusal paths, and permission scoping on anything irreversible.",
      },
      {
        title: "Launch & tune",
        description:
          "Production numbers, call tracing, and a tuning window against real calls before scaling volume.",
      },
    ],
    pricing: [
      {
        name: "Single Call Flow",
        price: "$3,000",
        unit: "/project",
        features: [
          "One inbound or outbound flow",
          "Up to 2 system integrations",
          "Transcripts and call logs",
          "3-week delivery",
        ],
      },
      {
        name: "Production Voice Agent",
        price: "$7,500",
        unit: "/project",
        popular: true,
        features: [
          "Multiple call flows",
          "Up to 5 system integrations",
          "Warm human transfer",
          "After-call summaries written back",
          "5-week delivery",
        ],
      },
      {
        name: "Voice Retainer",
        price: "$1,800",
        unit: "/month",
        features: [
          "Ongoing call-quality tuning",
          "Prompt and flow updates",
          "Monthly call review",
          "Priority support",
        ],
      },
    ],
    faqs: [
      {
        q: "Will it sound like a robot reading a script?",
        a: "No, and the reason is engineering rather than voice choice: streaming speech-to-speech with barge-in support, so the caller can interrupt and be heard mid-sentence. Latency is the thing that makes a voice agent feel artificial, and it is budgeted for from the first prototype.",
      },
      {
        q: "What happens when it cannot handle the call?",
        a: "It transfers warm. The human picks up with the transcript, the caller's intent, and whatever the agent already retrieved, instead of asking the caller to start again.",
      },
      {
        q: "Can it actually do things, or only talk?",
        a: "It calls your real APIs: book the slot, check the order, update the record, raise the ticket. Anything irreversible or financial sits behind a scoped permission or a confirmation step defined in the spec.",
      },
      {
        q: "Which languages does it handle?",
        a: "English out of the box, plus other languages the chosen speech and model providers support. We have specifically worked on Urdu and Roman Urdu handling, which most default configurations get wrong.",
      },
      {
        q: "Do I need a new phone number?",
        a: "Not necessarily. The agent can sit on a new number, or on your existing one through your telephony provider with a routing rule that hands specific call types to the agent.",
      },
    ],
  },
];

export const process = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We discuss your project, goals, and constraints. You get honest technical options, not a sales pitch.",
  },
  {
    step: "02",
    title: "Specification",
    description:
      "A written spec for your project. You review and approve it before any code exists.",
  },
  {
    step: "03",
    title: "Development",
    description:
      "Built against that spec, with regular check-ins so nothing drifts silently.",
  },
  {
    step: "04",
    title: "Delivery",
    description:
      "Deployed, tested, and handed off with documentation, so your team isn't locked to us.",
  },
];

export const industries = [
  "E-commerce",
  "Education & E-learning",
  "Restaurants",
  "Travel",
  "HR & Recruitment",
  "Marketing Agencies",
  "Retail",
  "Freelance & Services",
];

export const threeActs = [
  {
    act: "Act I",
    title: "Inbox fills",
    description:
      "Client webhooks trigger. Emails, form submissions, and messages queue up overnight.",
  },
  {
    act: "Act II",
    title: "Agent fans out",
    description:
      "The agent parses each trigger, maps it against your SOPs, and executes the right workflow.",
  },
  {
    act: "Act III",
    title: "Reports stack",
    description:
      "Completed tasks are logged, sheets update, and a summary lands before you sit down.",
  },
];

export interface TechItem {
  name: string;
  icon: string;
  color: string;
}

export const techStack: TechItem[] = [
  { name: "Next.js", icon: "layout", color: "#ffffff" },
  { name: "TypeScript", icon: "file-code", color: "#3178C6" },
  { name: "React", icon: "atom", color: "#61DAFB" },
  { name: "Tailwind CSS", icon: "wind", color: "#06B6D4" },
  { name: "Node.js", icon: "hexagon", color: "#339933" },
  { name: "Express.js", icon: "server", color: "#ffffff" },
  { name: "Python", icon: "code-2", color: "#3776AB" },
  { name: "OpenAI Agents SDK", icon: "bot", color: "#A259FF" },
  { name: "PostgreSQL", icon: "database", color: "#4169E1" },
  { name: "MongoDB", icon: "database", color: "#47A248" },
  { name: "Prisma ORM", icon: "database", color: "#2D3748" },
  { name: "Redis", icon: "database", color: "#DC382D" },
  { name: "Docker", icon: "container", color: "#2496ED" },
  { name: "Kubernetes", icon: "container", color: "#326CE5" },
  { name: "AWS", icon: "cloud", color: "#FF9900" },
  { name: "Oracle", icon: "cloud", color: "#F80000" },
  { name: "Azure", icon: "cloud", color: "#0078D4" },
  { name: "Render", icon: "cloud", color: "#46E3B7" },
  { name: "Railway", icon: "cloud", color: "#ffffff" },
  { name: "Vercel", icon: "zap", color: "#ffffff" },
  { name: "Git", icon: "git-branch", color: "#F05032" },
  { name: "GitHub", icon: "git-pull-request", color: "#ffffff" },
  { name: "Figma", icon: "figma", color: "#F24E1E" },
  { name: "JavaScript", icon: "braces", color: "#F7DF1E" },
  { name: "GraphQL", icon: "network", color: "#E10098" },
  { name: "Firebase", icon: "flame", color: "#FFCA28" },
  { name: "Supabase", icon: "database-zap", color: "#3ECF8E" },
  { name: "Stripe", icon: "credit-card", color: "#635BFF" },
  { name: "Socket.io", icon: "radio", color: "#ffffff" },
  { name: "Nginx", icon: "server-cog", color: "#009639" },
  { name: "Linux", icon: "terminal", color: "#FCC624" },
  { name: "Jest", icon: "test-tube-2", color: "#C21325" },
  { name: "Webpack", icon: "package", color: "#8DD6F9" },
  { name: "LangChain", icon: "workflow", color: "#1C3C3C" },
  { name: "Anthropic Claude", icon: "sparkles", color: "#D97757" },
  { name: "Pinecone", icon: "layers", color: "#000000" },
  { name: "Framer Motion", icon: "wand-2", color: "#0055FF" },
  { name: "Redux", icon: "boxes", color: "#764ABC" },
  { name: "Zustand", icon: "component", color: "#443E38" },
  { name: "Playwright", icon: "test-tube", color: "#2EAD33" },
  { name: "GitHub Actions", icon: "workflow", color: "#2088FF" },
  { name: "Cloudflare", icon: "cloud-lightning", color: "#F38020" },
  { name: "WebSockets", icon: "webhook", color: "#ffffff" },
  { name: "Sass", icon: "palette", color: "#CC6699" },
  { name: "HTML5", icon: "globe", color: "#E34F26" },
  { name: "n8n", icon: "workflow", color: "#EA4B71" },
];

export {
  getProjectBySlug,
  projectCategories,
  projectCount,
  projects,
  type Project,
} from "./projects.ts";

// ─────────────────────────────────────────────────────────────
// Case Studies: the alternating timeline on /case-studies.
// Every entry mirrors one project above (same slug + screenshots)
// plus the extra fields the timeline needs: highlights and a
// "how I solved it" conclusion.
// ─────────────────────────────────────────────────────────────
export type CaseStudy = {
  /** Must match a `Project.slug` above so the full case study stays reachable. */
  slug: string;
  title: string;
  category: string;
  year?: string;
  /** First screenshot, used as the timeline thumbnail. */
  image: string;
  stack: string[];
  /** Short teaser shown on the collapsed side of the timeline. */
  description: string;
  problem: string;
  solution: string;
  results: string;
  /** What I owned on the build. Mirrors the project's `role`. */
  role: string;
  /** Spec-sheet facts shown on the collapsed timeline row. Keep them factual. */
  facts: { label: string; value: string }[];
  /** Bullet highlights shown at the end of the expanded detail. */
  highlights: string[];
  /** Closing note: how the problem was solved. */
  conclusion: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "digital-fte-dashboard",
    title: "Digital FTE Dashboard",
    category: "Dashboard",
    year: "2025–2026",
    image: "FTE Dashboard.png",
    stack: ["Next.js", "TypeScript", "Oracle", "Odoo", "REST APIs"],
    description:
      "A real-time analytics dashboard that consolidates Digital FTE performance, agent activity, and approvals across multiple clients, with Oracle and Odoo data in one place.",
    problem:
      "Operations teams managing Digital FTEs across multiple clients had no single view of agent activity, approvals, or system health. Performance data lived in separate tools, Oracle for ERP records and Odoo for invoicing, so reviewing and approving agent work meant switching between several dashboards.",
    solution:
      "Built a real-time analytics dashboard that consolidates FTE performance, agent activity, and operational metrics in one interface. Integrated Oracle and Odoo data sources so ERP and invoicing records flow in automatically, and added an approval workflow that lets managers review and approve agent actions without leaving the platform.",
    results:
      "Gave operations leadership a single pane of glass for Digital FTE oversight, removing the need to cross-reference multiple tools for day-to-day approvals and monitoring.",
    role: "Architected the data layer and dashboard, wiring the Oracle and Odoo integrations and the approval workflow end-to-end.",
    facts: [
      { label: "Client", value: "Enterprise Digital FTE program" },
      { label: "Scope", value: "Data layer + dashboard + approvals" },
      { label: "Integrations", value: "Oracle ERP, Odoo invoicing" },
    ],
    highlights: [
      "Oracle + Odoo data consolidated into one real-time view",
      "Approval workflow for agent actions inside the platform",
      "Interactive charts for FTE performance and agent activity",
    ],
    conclusion:
      "I mapped every manual cross-tool check into a single data contract, then built one dashboard that reads from both Oracle and Odoo and layered an approval workflow on top, so managers review agent work in place instead of switching tools.",
  },
  {
    slug: "al-quran-learning-platform",
    title: "Al-Quran Learning Platform",
    category: "Platform",
    year: "2025",
    image: "al-quranStudent Dashboard.png",
    stack: ["Next.js", "TypeScript", "AI", "Tailwind CSS", "Payments"],
    description:
      "An interactive Quran learning platform with AI-powered progress tracking, personalized learning paths, teacher dashboards, and online payment processing for enrollment.",
    problem:
      "An Islamic education provider needed a digital learning platform where students could track progress, teachers could manage classes, and course enrollment could be paid for online.",
    solution:
      "Built an interactive Quran learning platform with AI-powered student progress tracking and personalized learning paths, plus teacher dashboards for class management and integrated payment processing for course enrollment.",
    results:
      "Closed the loop from enrollment to learning: students get progress tracking and tailored paths, teachers get dashboards, and the provider gets online payments.",
    role: "Full-stack: student and teacher dashboards, learning paths, and payments.",
    facts: [
      { label: "Client", value: "Islamic education provider" },
      { label: "Scope", value: "Learning platform + payments" },
      { label: "Surfaces", value: "Students, teachers, provider" },
    ],
    highlights: [
      "AI-powered progress tracking and personalized learning paths",
      "Teacher dashboards for class management",
      "Integrated online payment processing for enrollment",
    ],
    conclusion:
      "I designed the platform around three actors (student, teacher, and provider) and built each a focused surface, connecting progress data to learning paths and wiring enrollment through online payments so the whole journey stayed in one product.",
  },
  {
    slug: "ronin-e-warranty-management-dashboard",
    title: "Ronin E-Warranty & Management Dashboard",
    category: "Platform",
    year: "2025",
    image: "Ronin Management Dashoard.png",
    stack: ["Next.js", "TypeScript", "AI", "Tailwind CSS", "REST APIs"],
    description:
      "A unified warranty platform that automates claims processing and verification, monitors agent performance in real time, and gives customers a self-service portal to track requests.",
    problem:
      "A warranty provider handled claims and verification manually, with no way to monitor agent performance or let customers track their own warranty requests once submitted.",
    solution:
      "Built a unified Ronin platform combining digital warranty management with a comprehensive operations dashboard. Automated claims processing and verification workflows cut manual review, while real-time monitoring and agent performance tracking gave the operations team oversight, and a customer self-service portal let customers follow their claims.",
    results:
      "Turned a manual warranty workflow into an automated, monitored platform with self-service for customers and full visibility for operations.",
    role: "Full-stack: platform architecture, claims and verification workflows, and the monitoring dashboards.",
    facts: [
      { label: "Client", value: "Warranty operations team" },
      { label: "Scope", value: "Claims automation + ops dashboard + portal" },
      { label: "Surfaces", value: "Operations, agents, customers" },
    ],
    highlights: [
      "Automated claims processing and verification workflows",
      "Real-time agent performance monitoring",
      "Customer self-service portal for warranty tracking",
    ],
    conclusion:
      "I treated the warranty flow as a pipeline of capture, verify, process, and notify, automated the verification steps, then exposed the same pipeline to customers through a self-service portal while giving operations a live monitoring view.",
  },
  {
    slug: "odoo-integration-hub",
    title: "Odoo Integration Hub",
    category: "Platform",
    year: "2025–2026",
    image: "odoo invoice.png",
    stack: ["Odoo", "ERP", "Next.js", "REST APIs", "Bi-directional Sync"],
    description:
      "A custom integration hub that connects Odoo ERP to external services with automated invoicing, catalog and recipe management, and two-way data sync.",
    problem:
      "An ERP team ran Odoo in isolation. Invoicing, product catalogs, and recipes were managed by hand and didn't sync with the external services the business actually worked in.",
    solution:
      "Built a custom Odoo integration hub connecting ERP systems to external services. Automated invoicing, product catalog management, and recipe management, with bi-directional data sync so changes in Odoo propagate to connected platforms and vice versa.",
    results:
      "Replaced manual data entry with automated, two-way sync between Odoo and the external platforms the team used daily.",
    role: "Designed and built the integration layer and the sync workflows.",
    facts: [
      { label: "Client", value: "Digital FTE operations team" },
      { label: "Scope", value: "Integration layer + sync workflows" },
      { label: "Sync", value: "Bi-directional, Odoo ↔ external" },
    ],
    highlights: [
      "Automated invoicing and product catalog management",
      "Bi-directional sync with external platforms",
      "Recipe management in a single integration layer",
    ],
    conclusion:
      "Instead of patching Odoo with scripts, I built a dedicated integration hub with bi-directional sync so data written in Odoo propagates to external platforms and back, replacing manual re-entry with a single source of truth.",
  },
  {
    slug: "physical-ai-robotics-book",
    title: "Physical AI Robotics Book",
    category: "Platform",
    year: "2025",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80",
    stack: ["Docusaurus", "React", "Markdown", "GitHub Pages"],
    description:
      "Educational documentation platform for AI and humanoid robotics with 8 comprehensive learning modules.",
    problem:
      "AI and robotics learners lacked a structured, accessible documentation platform covering humanoid robotics fundamentals through advanced concepts in a cohesive learning path.",
    solution:
      "Built a comprehensive educational platform using Docusaurus with 8 structured modules covering AI fundamentals, robotics kinematics, sensor integration, control systems, and humanoid robot architecture. Deployed on GitHub Pages for free, universal access.",
    results:
      "Delivered 8 comprehensive learning modules providing a complete educational pathway from AI basics to humanoid robotics implementation.",
    role: "Designed curriculum structure, built the documentation platform, and authored technical content.",
    facts: [
      { label: "Platform", value: "Docusaurus on GitHub Pages" },
      { label: "Modules", value: "8 comprehensive learning modules" },
      { label: "Audience", value: "AI & robotics learners" },
    ],
    highlights: [
      "8 structured modules from AI fundamentals to humanoid robotics",
      "Free deployment on GitHub Pages for universal access",
      "Comprehensive curriculum covering kinematics, sensors, control systems",
    ],
    conclusion:
      "I structured the learning path as a progressive curriculum where each module builds on the previous one, and chose Docusaurus for its excellent documentation features and free GitHub Pages hosting, making the content accessible to learners worldwide.",
  },
  {
    slug: "task-automation-engine",
    title: "Task Automation Engine",
    category: "AI Tool",
    year: "2025",
    image: "TODOList.png",
    stack: ["Python", "AI", "Redpanda", "Event Streaming", "OpenAI"],
    description:
      "An AI task engine that ingests, validates, and routes incoming work items automatically, using Redpanda event streaming with auto-generated workflows.",
    problem:
      "Incoming work items arrived unstructured, requiring manual triage, validation, and routing before anyone could act on them, a bottleneck that grew with volume.",
    solution:
      "Built an AI task automation engine that processes, validates, and routes incoming work items automatically. Redpanda provides event streaming for the intake pipeline, with smart task lists and auto-generated workflows carrying each item from arrival to assignment.",
    results:
      "Automated the intake-to-routing pipeline, removing the manual triage step between incoming work and an actionable queue.",
    role: "AI and backend engineering: event pipeline, routing logic, and workflow generation. Private client work.",
    facts: [
      { label: "Client", value: "Private client work" },
      { label: "Scope", value: "Event pipeline + routing + workflows" },
      { label: "Transport", value: "Redpanda event streaming" },
    ],
    highlights: [
      "AI-driven intake, validation, and routing of work items",
      "Redpanda event streaming for the intake pipeline",
      "Auto-generated workflows and smart task lists",
    ],
    conclusion:
      "I designed the intake as an event stream: work items land on Redpanda, get processed and validated by AI, and flow into smart task lists with generated workflows, removing the manual triage bottleneck that slowed the team as volume grew.",
  },
  {
    slug: "customer-support-agent",
    title: "Customer Support Agent",
    category: "AI Tool",
    year: "2025–2026",
    image: "/agentic-ai/case-study-support.jpg",
    stack: ["Next.js", "TypeScript", "RAG", "Qdrant", "OpenAI"],
    description:
      "A support agent grounded in the client's own help centre and ticket history. It resolves the routine request end to end through scoped permissions, and escalates the rest with the context already attached.",
    problem:
      "A support team answered the same routine requests by hand, re-reading the help centre and past tickets for every one. Anything that needed an actual change, such as a record updated or a status corrected, meant leaving the ticket and doing it in another system, and escalations reached the next tier as a raw transcript with no context attached.",
    solution:
      "Built a support agent with retrieval over the real help centre and ticket history, so every answer is grounded in the client's own material and carries its source. Routine requests are resolved end to end through a scoped, permissioned tool layer that performs the change instead of describing it, with anything outside the written boundary stopped at an escalation gate.",
    results:
      "Took the repeatable part of the support queue off the team: routine tickets are resolved in place, and the ones that still need a person arrive with the reasoning and sources already assembled.",
    role: "Designed the retrieval pipeline, the permissioned tool layer, and the escalation boundary. Private client work.",
    facts: [
      { label: "Client", value: "Private client work" },
      { label: "Scope", value: "Retrieval + tool layer + escalation gate" },
      { label: "Grounding", value: "Help centre + ticket history" },
    ],
    highlights: [
      "Answers grounded in the client's own help centre and tickets, with sources",
      "Resolves routine requests through scoped API permissions, not just replies",
      "Escalations carry reasoning and records instead of a raw transcript",
    ],
    conclusion:
      "I split the queue into what an agent can own and what it must hand back, then wrote that boundary down before building. Retrieval keeps every answer tied to the client's real material, a permissioned tool layer executes the routine change in place, and anything past the boundary stops at an escalation gate that arrives already explained.",
  },
];

export const experience = [
  {
    period: "Current",
    role: "Agentic AI Engineer",
    company: "Freelance",
    description:
      "Architecting and deploying production-grade autonomous AI agents for enterprise business workflows. Specializing in OpenAI Agents SDK, persistent memory management, multi-tool orchestration, and human-in-the-loop guardrails. Responsible for the end-to-end agent lifecycle, from spec design and prototype iteration to monitored production deployment.",
  },
  {
    period: "Apr 2025 – May 2026",
    role: "SAP B1 Frontend Developer",
    company: "SuperNova Solutions",
    description:
      "Engineered responsive frontend interfaces for SAP Business One ERP integrations. Built real-time dashboards, interactive data visualizations, and reporting tools that streamlined enterprise resource planning workflows. Collaborated with cross-functional teams to deliver feature-ready modules on tight business timelines.",
  },
  {
    period: "Jan 2025 – May 2025",
    role: "Full Stack Developer",
    company: "SaylaniTech",
    description:
      "Delivered full-stack web applications using modern JavaScript ecosystems, including Next.js and Node.js. Owned the complete feature lifecycle: database schema design, API development, frontend implementation, and production deployment, all with type-safe, maintainable code.",
  },
  {
    period: "Jun 2024 – Dec 2024",
    role: "Full Stack Engineer",
    company: "3ACE (UK Based)",
    description:
      "Developed and maintained production web applications for UK-based clients in a fully remote, cross-functional environment. Contributed across the entire stack: frontend interfaces, backend services, API integrations, and cloud infrastructure on AWS, delivering reliable features through agile sprints.",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  source: "Fiverr" | "Upwork";
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Highly satisfied with the N8N automation project. The workflows are clean, reliable, and easy to manage. Communication was consistent, and delivery was on time.",
    name: "Joseph",
    role: "Client, Fiverr",
    source: "Fiverr",
    rating: 5,
  },
  {
    quote:
      "Excellent developer! He seamlessly added warranty claim forms and made key changes to my existing Next.js project. Delivered fast, clean code, and perfect results. Highly recommended!",
    name: "Matthew",
    role: "Client, Fiverr",
    source: "Fiverr",
    rating: 5,
  },
  {
    quote:
      "Amazing experience with Awais Niaz! He is a very professional, respectful, and cooperative. Clear communication, quick replies, and easy to understand requirements made the project smooth from start to finish.",
    name: "Sufyan",
    role: "Client, Fiverr",
    source: "Fiverr",
    rating: 5,
  },
  {
    quote:
      "Awais Niaz's professionalism of work, documentation, high understanding, and language fluency are superior, which elevates him to the highest level. His deep expertise in coding makes him an integral part of my team.",
    name: "Meg",
    role: "Client, Fiverr",
    source: "Fiverr",
    rating: 5,
  },
  {
    quote: "Knowledgeable and easy to work with. Highly dependable. Thanks!",
    name: "Upwork Client",
    role: "Client, Upwork",
    source: "Upwork",
    rating: 5,
  },
  {
    quote:
      "Awais did an excellent job with AI integration and RAG-based chatbot development. He was highly skilled, professional, and delivered quality work on time. Communication was smooth. Highly recommended!",
    name: "Upwork Client",
    role: "Client, Upwork",
    source: "Upwork",
    rating: 5,
  },
];

export const faqs = [
  {
    q: "What services do you offer?",
    a: "AsNexa Technologies is an applied AI studio, and our work splits into two lanes: AI systems and web products. We build Digital FTEs (autonomous AI employees), custom agents and workflow automation, Next.js SaaS applications, CMS and e-commerce storefronts, and APIs and integrations, plus technical consulting and MVP builds. Every engagement starts with a written spec you approve before any code is written.",
  },
  {
    q: "What is your tech stack?",
    a: "We build end to end with Next.js, React, and TypeScript, using Tailwind CSS for interfaces, Node.js and Python for backend and AI work, and PostgreSQL or MongoDB for data. For AI agents we work with the OpenAI Agents SDK, RAG and vector search, and we deploy on Docker, AWS, Vercel, and similar infrastructure.",
  },
  {
    q: "Do you work with international clients?",
    a: "Yes. We work remotely with clients worldwide. We have shipped production applications for UK-based clients in fully remote, cross-functional teams, and we build AI agents for international teams today. We handle time-zone differences with a few overlapping hours and clear async updates.",
  },
  {
    q: "What is your typical project process?",
    a: "Every engagement follows the same four steps: Discovery, Specification, Development, and Delivery. We start with a call to understand your goals and constraints, then we write a detailed spec covering features, data model, edge cases, and success criteria, which you approve before any code exists. Development runs against that approved spec with regular check-ins, and delivery includes deployed, tested code and documentation.",
  },
  {
    q: "How long does a project usually take?",
    a: "It depends on scope, but typical timelines are 1–3 weeks for an automation or integration, 2–6 weeks for an AI agent, 4–6 weeks for a SaaS MVP, and 8–12 weeks for a full production SaaS. The spec stage is what keeps timelines honest. Once we agree on scope, we commit to a firm delivery date.",
  },
  {
    q: "Do you provide ongoing support and maintenance?",
    a: "Yes. Most projects ship with a support window, and we offer retainer plans for ongoing development, maintenance, monitoring, and new features. For AI agents specifically, a retainer is usually the right fit, because agents are live systems that need continuous tuning and oversight rather than a one-time handoff.",
  },
  {
    q: "Do you take on fixed-scope projects and retainers?",
    a: "Both. We take on fixed-scope builds against an approved spec, and monthly retainers for systems that need ongoing tuning, monitoring and new features. AsNexa Technologies is an applied AI studio founded by Awais Niaz, who leads the engineering on every engagement.",
  },
  {
    q: "How do we start a project with you?",
    a: "The fastest way is to send us a message through the contact page; we reply within 1 business day. From there we book a short discovery call, we write a spec, and you approve it before any code is written. You can also email us at asnexatechnologies@gmail.com.",
  },
];

export type BlogPost = {
  title: string;
  date: string;
  excerpt: string;
  href: string;
  categories: string[];
  author: string;
  image?: string;
  content?: string;
};

export const blogPosts: BlogPost[] = [
  {
    title: "Shipping AI Agents to Production",
    date: "Jan 2026",
    excerpt:
      "A walkthrough of taking an autonomous agent from spec to a monitored deployment, with memory, tool access, and human-in-the-loop guardrails.",
    href: "/blog/shipping-ai-agents-to-production",
    categories: ["AI", "AI Agents"],
    author: "Awais Niaz",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=450&fit=crop",
    content: `Shipping an AI agent to production is different from shipping a traditional web app. An agent is not a request-response system. It's a loop. It perceives, decides, and acts, often over minutes or hours.

## The Gap Between Prototype and Production

Every demo works. The agent calls a tool, returns a result, and everyone claps. The hard part starts when you need it to run unattended: no reset button, no manual oversight, no "let me fix that prompt" intervention.

Production means the agent must handle ambiguity without human escalation on every turn.

## Three Layers of Guardrails

**1. Tool-level guards.** Every API call the agent makes needs idempotency keys, rate-limit awareness, and timeout handling. An agent that retries a payment endpoint because it got a 429 is a liability.

**2. Memory boundaries.** Give the agent a short-term context window and a long-term store (vector or key-value). Without boundaries, the agent either forgets mid-task or drowns in irrelevant history.

**3. Human-in-the-loop checkpoints.** Not every action needs approval, but destructive ones do. Define which tools require confirmation and which can run autonomously. The agent should pause, summarize what it's about to do, and wait.

## Observability Is Not Optional

Agents are stochastic. You can't debug them by replaying a log file in your head. You need traces of every tool call, every LLM completion, and every decision branch.

Tools like LangFuse, Weights & Biases Prompts, or a custom trace table in your database let you inspect what the agent saw and why it chose what it did.

## The Deployment Contract

An agent in production needs:

- A **health check** endpoint that reports whether the agent loop is running
- A **circuit breaker** that stops the agent if error rates exceed a threshold
- A **pause/resume** mechanism for maintenance
- **Slack or email notifications** when the agent gets stuck

Without these, you're not deploying. You're hoping.

## Summary

Start with a narrow scope, strict guardrails, and thorough observability. Expand the agent's autonomy only after you trust the monitoring. The goal is not to remove humans from the loop. It's to make the loop efficient enough that humans only step in when it matters.`,
  },
  {
    title: "A Spec-Driven Next.js Setup",
    date: "Jan 2026",
    excerpt:
      "How to structure a Next.js SaaS project so the spec, types, data layer, and routes stay in sync from day one.",
    href: "/blog/spec-driven-nextjs-setup",
    categories: ["Web", "Technology"],
    author: "Awais Niaz",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=450&fit=crop",
    content: `The gap between a written spec and working code is where most projects derail. A spec-driven setup closes that gap by making the spec executable: types, data layer, and routes all derive from a single source of truth.

## Start with a Schema

Before writing a single component, define your data models. In a Next.js project this means:

1. **Zod schemas** for runtime validation
2. **TypeScript types** inferred from those schemas
3. **Prisma or Drizzle models** that mirror the same shape

When all three come from one definition, a change to the spec propagates everywhere. The compiler catches drift before it reaches production.

## Route Design from the Spec

Your routes are your API contract. Define them upfront as a typed map:

\`\`\`ts
export const routes = {
  blog: {
    list:    "/api/blog" as const,
    bySlug:  (slug: string) => \`/api/blog/\${slug}\` as const,
  },
} as const;
\`\`\`

Every page and API handler references this map. No magic strings. No guessing what a route returns.

## The Data Layer

Use server components for data fetching. Next.js App Router makes this natural. The component asks for data, the server delivers it, and the types match because they share the same schema.

Keep data fetching in dedicated files, not scattered across components. A \`src/lib/queries.ts\` file that exports typed fetchers means any page can get its data in one line.

## Keeping Routes and Types in Sync

The biggest maintenance win is automated type generation. When your Prisma schema changes, regenerate the types. When your Zod schemas update, the API response types update. CI should fail if a route returns data that doesn't match its declared shape.

## Summary

A spec-driven setup is not slower. It's faster over the life of a project. The upfront investment in types and schemas pays back the first time you refactor without breaking anything.`,
  },
  {
    title: "Automations That Pay for Themselves",
    date: "Dec 2025",
    excerpt:
      "A framework for picking which manual workflows are worth automating first, and how to calculate ROI before writing a single line of code.",
    href: "/blog/automations-that-pay-for-themselves",
    categories: ["Automations", "AI"],
    author: "Awais Niaz",
    image:
      "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=800&h=450&fit=crop",
    content: `Not every manual process deserves automation. The key is knowing which ones pay back faster than the cost to build them.

## The ROI Formula for Automation

\`\`\`
Value = (Hours saved per week × hourly rate × 52) - (development cost + ongoing maintenance)
\`\`\`

If the math doesn't work in 6 months, it's a hobby project, not an automation.

## Three Questions Before You Build

**1. How often does this task run?** Daily tasks compound. Monthly tasks rarely justify automation unless they save multiple hours per run.

**2. How stable is the process?** If the workflow changes every quarter, you'll spend more time updating the automation than doing the work manually.

**3. What's the cost of failure?** An automation that sends the wrong email is cheap to fix. One that deletes customer data is not. Price the risk into your ROI calculation.

## The Automation Pyramid

Start with the highest-leverage automations:

- **Tier 1: Data movement**: CSV exports, report generation, file transfers
- **Tier 2: Communication**: Follow-up emails, status updates, meeting summaries
- **Tier 3: Decision support**: Approval routing, exception handling
- **Tier 4: Autonomous execution**: End-to-end process ownership

Most teams should stop at Tier 2. Full autonomy is expensive to build and maintain.

## Start Small, Measure Everything

Pick one workflow. Automate it. Measure the time saved. Then decide whether to expand. A single successful automation funds the next one.`,
  },
  {
    title: "Choosing Tools for an AI-First Stack",
    date: "Dec 2025",
    excerpt:
      "A practical comparison of the tooling that goes into an AI-first product build, from vector stores to agent frameworks to observability.",
    href: "/blog/choosing-tools-for-ai-first-stack",
    categories: ["Tool", "Technology"],
    author: "Awais Niaz",
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&h=450&fit=crop",
    content: `Building an AI-first product means making choices across a rapidly evolving landscape. Here is a practical breakdown of the major categories and how to evaluate them.

## Agent Frameworks

The three main contenders:

- **OpenAI Agents SDK**: Best for simple, single-agent workflows. Tight integration with OpenAI models. Limited if you need multi-agent orchestration.
- **LangChain / LangGraph**: Most flexible. Supports any model provider. Steeper learning curve, but necessary for complex agent graphs.
- **Crew AI**: Purpose-built for multi-agent teams. Great for role-based workflows. Less control over individual agent internals.

Start with the simplest framework that handles your use case. Add complexity only when your agent topology demands it.

## Vector Stores

Your choice depends on scale:

| Store | Best for | Hosting |
|---|---|---|
| Pinecone | Production at scale | Managed |
| Qdrant | Self-hosted or cloud | Open source + cloud |
| pgvector | Already on PostgreSQL | Co-located with data |
| Chroma | Prototyping | Embedded |

If you already use PostgreSQL, start with pgvector. It removes one network hop and one vendor from your stack.

## Observability

You cannot debug what you cannot see. Every agent call, every tool execution, every token spent needs to be logged.

- **LangFuse**: Open source, self-hostable, LLM-focused traces
- **LangSmith**: Deep LangChain integration, commercial
- **Custom**: Sometimes a Postgres table with structured logs is enough

## Model Selection

Don't default to the biggest model. For structured data extraction, a fine-tuned smaller model often outperforms GPT-4 at a fraction of the cost. For creative tasks, larger models justify their price.

Test three models on your actual data before committing to one. The best model on benchmarks is rarely the best model for your specific task.`,
  },
  {
    title: "From MVP to SaaS",
    date: "Nov 2025",
    excerpt:
      "The critical decisions that make or break a product when evolving a rough MVP into a maintainable SaaS: architecture, pricing, and scaling.",
    href: "/blog/from-mvp-to-saas",
    categories: ["SaaS", "Web"],
    author: "Awais Niaz",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=450&fit=crop",
    content: `The jump from MVP to SaaS is where most products die. Not because the idea was wrong, but because the architecture couldn't carry the weight.

## The MVP Trap

An MVP is built to validate demand. It cuts corners: hardcoded configs, manual database edits, no auth beyond a shared password. That's fine for validation. It's deadly when paying customers expect reliability.

The trap is thinking you can incrementally fix the shortcuts. You can't. At some point you need to rewrite, and the rewrite is painful because you're doing it under live traffic.

## The Three Pillars of SaaS Architecture

**1. Multi-tenant from day one.** Even if you only have one customer, design the data model with a tenant_id. Adding tenancy later means migrating every table. It's the most expensive refactor in SaaS.

**2. Billing as infrastructure.** Stripe or Paddle integration should not be an afterthought. Plan the metering model (per-seat, usage-based, or tiered) before you write a line of business logic.

**3. Idempotent operations.** Every mutation should be safe to retry. Webhooks, API calls, background jobs: if something fails halfway, the system should recover without manual cleanup.

## When to Stop Adding Features

The hardest decision in SaaS is saying no. Every feature request from a paying customer feels urgent. Most are noise.

A simple heuristic: if less than 20% of your users will use a feature, don't build it. Let them request it again in six months. If they're still asking, it might matter.

## Pricing Evolution

Your MVP pricing is wrong. Accept it. Plan to revise prices every 6-12 months as you discover what customers actually value. Communicate changes early and grandfather early adopters.`,
  },
  {
    title: "Wiring an Agent into Real Tools",
    date: "Nov 2025",
    excerpt:
      "Connecting an AI agent to the APIs, spreadsheets, and inboxes it actually needs: authentication, rate limiting, and error recovery patterns.",
    href: "/blog/wiring-agent-into-real-tools",
    categories: ["AI Agents", "Automations"],
    author: "Awais Niaz",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=450&fit=crop",
    content: `An agent without tool access is a chatbot. The real power comes from connecting it to the systems your business already uses: email, spreadsheets, CRMs, and APIs.

## The Tool Interface

Every tool an agent calls should have a consistent interface:

\`\`\`ts
type Tool = {
  name: string;
  description: string;
  parameters: Record<string, unknown>;
  execute: (args: Record<string, unknown>) => Promise<ToolResult>;
};
\`\`\`

The LLM doesn't care what the tool does internally. It only needs the name, description, and parameter schema to decide when to call it.

## Authentication Patterns

Tools need credentials. Never hardcode them.

- **OAuth** for user-facing tools (Gmail, Slack, Google Sheets)
- **API keys** for internal services
- **Service accounts** for admin-level operations

Store tokens in a secure vault or encrypted database. The agent should never see raw credentials, only a token reference that the tool resolver swaps at runtime.

## Error Recovery

Tools fail. APIs return 429s. Rate limits hit. Services go down. The agent needs to handle all of these gracefully.

Implement a retry policy with exponential backoff. After three failures, surface the error and let the agent decide whether to try a different approach or escalate to a human.

## Real-World Example

Consider an agent that processes support tickets:

1. Reads the ticket from Zendesk API
2. Searches the knowledge base for relevant articles
3. Drafts a response using the LLM
4. Writes the draft to Google Docs for review
5. Emails the customer when approved

Each step is a separate tool with its own auth, rate limits, and error handling. The agent orchestrates the sequence, retrying failed steps and escalating when necessary.`,
  },
  {
    title: "Type Safety End to End",
    date: "Oct 2025",
    excerpt:
      "Carrying types from the database through the API to the UI, and how tRPC, Prisma, and TypeScript eliminate entire categories of bugs.",
    href: "/blog/type-safety-end-to-end",
    categories: ["Technology", "Web"],
    author: "Awais Niaz",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=450&fit=crop",
    content: `Type safety is not about catching typos. It's about making impossible states unrepresentable. When your types flow from the database to the UI without gaps, entire categories of bugs disappear.

## The Chain of Trust

A typical data flow:

\`\`\`
Database → API → Client → UI Component
\`\`\`

Every arrow is a boundary where types can break. The goal is to eliminate those boundaries.

## Prisma: Database to Server

Prisma generates TypeScript types from your database schema automatically. When you change a column, the type changes everywhere. No manual sync. No migration scripts that drift from the code.

\`\`\`ts
const user = await prisma.user.findUnique({ where: { id } });
// \`user\` is fully typed: name, email, role, all present or null
\`\`\`

## tRPC: Server to Client

tRPC carries types across the network boundary. The client calls a function, not an endpoint. The return type is inferred from the server implementation.

\`\`\`ts
const user = await trpc.user.get.query({ id });
// \`user\` has the same type as the Prisma query, no manual type file
\`\`\`

No hand-written API types. No duplication. If the server changes the return shape, the client code fails to compile.

## Zod: Runtime Validation

TypeScript types disappear at runtime. Zod schemas validate external input (API bodies, form submissions, webhook payloads) and parse them into trusted types.

\`\`\`ts
const schema = z.object({
  email: z.string().email(),
  role: z.enum(["admin", "user"]),
});
const data = schema.parse(rawInput); // throws if invalid
\`\`\`

Combine with tRPC for automatic input validation on every procedure.

## The Result

When these three tools work together:

- A database migration updates Prisma types
- The server code fails to compile if it doesn't handle the new shape
- The client code fails to compile if it accesses a removed field
- Runtime validation catches malformed input before it reaches business logic

No runtime surprises. No "but it worked on my machine." No undefined is not a function at 3 AM.`,
  },
];

// The blog is hidden until real posts exist. Flip to true to restore the nav
// and footer links, the home teaser, /blog routes, sitemap, llms.txt and the
// assistant's knowledge of the posts.
export const BLOG_ENABLED = false;

/** Posts the public site exposes: none while the blog is hidden. */
export const publishedBlogPosts: BlogPost[] = BLOG_ENABLED ? blogPosts : [];

// Category filter list for /blog, derived so counts always match the data.
export const blogCategories = [
  "All",
  ...Array.from(new Set(blogPosts.flatMap((p) => p.categories))),
];

export function blogCategoryCount(category: string) {
  return category === "All"
    ? blogPosts.length
    : blogPosts.filter((p) => p.categories.includes(category)).length;
}

export const skillsDetailed = [
  {
    name: "Next.js",
    icon: "layout",
    description: "Building fast, dynamic, and SEO-friendly web applications.",
  },
  {
    name: "React",
    icon: "atom",
    description:
      "Developing interactive UIs with component-based architecture.",
  },
  {
    name: "TypeScript",
    icon: "file-code",
    description: "Ensuring type safety and scalability in web applications.",
  },
  {
    name: "Tailwind CSS",
    icon: "wind",
    description: "Crafting modern, responsive UI with utility-first styling.",
  },
  {
    name: "Node.js",
    icon: "server",
    description: "Creating backend logic and API services.",
  },
  {
    name: "Express.js",
    icon: "route",
    description: "Building fast, minimal REST APIs and server middleware.",
  },
  {
    name: "Python",
    icon: "code-2",
    description: "Implementing AI features and automation in applications.",
  },
  {
    name: "OpenAI Agents SDK",
    icon: "sparkles",
    description: "Developing autonomous AI agents for real workflows.",
  },
  {
    name: "LangChain",
    icon: "workflow",
    description: "Orchestrating multi-step LLM chains and tool-calling agents.",
  },
  {
    name: "PostgreSQL",
    icon: "database",
    description: "Relational database for structured, transactional data.",
  },
  {
    name: "MongoDB",
    icon: "leaf",
    description: "Managing flexible, document-based data at scale.",
  },
  {
    name: "Prisma ORM",
    icon: "boxes",
    description: "Handling database interactions efficiently with TypeScript.",
  },
  {
    name: "Redis",
    icon: "gauge",
    description: "Caching and queueing for high-performance applications.",
  },
  {
    name: "Docker",
    icon: "container",
    description: "Containerizing applications for consistent deployments.",
  },
  {
    name: "AWS",
    icon: "cloud",
    description: "Deploying and scaling infrastructure in the cloud.",
  },
  {
    name: "Oracle Cloud",
    icon: "cloud-cog",
    description: "Hosting and managing production-grade cloud infrastructure.",
  },
  {
    name: "Vercel",
    icon: "triangle",
    description: "Shipping and previewing frontend deployments instantly.",
  },
  {
    name: "Framer Motion",
    icon: "zap",
    description: "Building smooth, purposeful motion and micro-interactions.",
  },
  {
    name: "Git & GitHub",
    icon: "git-branch",
    description: "Version control and collaborative code management.",
  },
];

// EDIT ME: the scramble-in statement shown between the hero and comparison table.
export const heroStatement =
  "Most agencies sell hours. We ship systems that keep working after everyone logs off.";

// EDIT ME: the icon-chip grid at the top of /skills. `icon` maps to lucide via
// iconMap in src/lib/icons.ts; `tint` picks a brand-ish tile background.
export type SkillTint =
  | "slate"
  | "amber"
  | "rose"
  | "green"
  | "blue"
  | "violet"
  | "teal"
  | "sky";

export const skillsIcons: {
  name: string;
  icon: string;
  tint?: SkillTint;
  lib?: string;
  color?: string;
}[] = [
  { name: "Next.js", icon: "layout", tint: "slate" },
  { name: "React", icon: "atom", tint: "sky" },
  { name: "TypeScript", icon: "file-code", tint: "blue" },
  { name: "Tailwind CSS", icon: "wind", tint: "teal" },
  { name: "Node.js", icon: "hexagon", tint: "green" },
  { name: "Express.js", icon: "route", tint: "slate" },
  { name: "Python", icon: "code-2", tint: "amber" },
  { name: "OpenAI", icon: "Brain", lib: "lucide", color: "#412991" },
  { name: "LangChain", icon: "workflow", tint: "teal" },
  { name: "PostgreSQL", icon: "database", tint: "blue" },
  { name: "MongoDB", icon: "leaf", tint: "green" },
  { name: "Prisma ORM", icon: "boxes", tint: "slate" },
  { name: "Redis", icon: "gauge", tint: "rose" },
  { name: "Docker", icon: "container", tint: "sky" },
  { name: "Kubernetes", icon: "ship", tint: "blue" },
  { name: "AWS", icon: "cloud", tint: "amber" },
  { name: "Oracle Cloud", icon: "cloud-cog", tint: "rose" },
  { name: "Vercel", icon: "triangle", tint: "slate" },
  { name: "Git & GitHub", icon: "git-branch", tint: "amber" },
  { name: "Sanity CMS", icon: "pen-tool", tint: "rose" },
  { name: "Figma", icon: "figma", tint: "violet" },
];
export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/services#products" },
  { label: "Portfolio", href: "/projects" },
  { label: "Case Studies", href: "/projects?filter=case-studies" },
  // Not gated on BLOG_ENABLED: that flag hides the unwritten in-repo drafts,
  // while /blog now indexes the published Medium articles.
  { label: "Blog", href: "/blog" },
  { label: "Tech Stack", href: "/platform/stack" },
  { label: "Contact", href: "/contact" },
];

// ─────────────────────────────────────────────────────────────
// Skills & Technologies: two marquee rows, data-driven.
// `lib` is "si" (react-icons/si) or "lucide" (lucide-react).
// ─────────────────────────────────────────────────────────────
export type Skill = {
  name: string;
  icon: string;
  lib: "si" | "lucide";
  color: string;
};

export const skillsRow1: Skill[] = [
  { name: "Vector DB", icon: "Database", lib: "lucide", color: "#7c6cff" },
  { name: "Crew AI", icon: "Bot", lib: "lucide", color: "#ffb454" },
  { name: "Vercel", icon: "SiVercel", lib: "si", color: "#a1a1aa" },
  { name: "Netlify", icon: "SiNetlify", lib: "si", color: "#00C7B7" },
  { name: "Supabase", icon: "SiSupabase", lib: "si", color: "#3FCF8E" },
  { name: "Railway", icon: "SiRailway", lib: "si", color: "#a1a1aa" },
  { name: "Render", icon: "SiRender", lib: "si", color: "#46E3B7" },
  { name: "Framer Motion", icon: "SiFramer", lib: "si", color: "#0055FF" },
  { name: "ShadCN/UI", icon: "SiShadcnui", lib: "si", color: "#a1a1aa" },
  { name: "Clerk Auth", icon: "SiClerk", lib: "si", color: "#6C47FF" },
  { name: "Figma", icon: "SiFigma", lib: "si", color: "#F24E1E" },
  { name: "Trello", icon: "SiTrello", lib: "si", color: "#0052CC" },
  { name: "Next.js", icon: "SiNextdotjs", lib: "si", color: "#a1a1aa" },
  { name: "React Native", icon: "SiReact", lib: "si", color: "#61DAFB" },
  { name: "GraphQL", icon: "SiGraphql", lib: "si", color: "#E10098" },
  { name: "Apollo", icon: "SiApollographql", lib: "si", color: "#311C87" },
  { name: "tRPC", icon: "SiTrpc", lib: "si", color: "#2596BE" },
  { name: "Zod", icon: "SiZod", lib: "si", color: "#3068B7" },
  {
    name: "React Hook Form",
    icon: "SiReacthookform",
    lib: "si",
    color: "#EC5990",
  },
  { name: "Redux", icon: "SiRedux", lib: "si", color: "#764ABC" },
  { name: "TanStack Query", icon: "SiReactquery", lib: "si", color: "#FF4154" },
  { name: "Vite", icon: "SiVite", lib: "si", color: "#646CFF" },
  { name: "Bun", icon: "SiBun", lib: "si", color: "#FBF0DF" },
  { name: "Vitest", icon: "SiVitest", lib: "si", color: "#6E9F18" },
  { name: "Cypress", icon: "SiCypress", lib: "si", color: "#69D3A7" },
  { name: "Storybook", icon: "SiStorybook", lib: "si", color: "#FF4785" },
  { name: "ESLint", icon: "SiEslint", lib: "si", color: "#4B32C3" },
  { name: "Prettier", icon: "SiPrettier", lib: "si", color: "#F7B93E" },
  // { name: "Zustand", icon: "Component", lib: "lucide", color: "#443E38" },
  // { name: "Husky", icon: "Dog", lib: "lucide", color: "#F05C44" },
  // { name: "Playwright", icon: "TestTube2", lib: "lucide", color: "#45BA4B" },
  // { name: "Drizzle ORM", icon: "SiDrizzle", lib: "si", color: "#C5F74F" }, // ✅ confirmed, keep as-is
  { name: "Turborepo", icon: "SiTurborepo", lib: "si", color: "#EF4444" },
  { name: "Tailwind CSS", icon: "SiTailwindcss", lib: "si", color: "#06B6D4" },
  { name: "Prisma ORM", icon: "SiPrisma", lib: "si", color: "#2D3748" },
];

export const skillsRow2: Skill[] = [
  { name: "OpenAI Agents SDK", icon: "Sparkles", lib: "lucide", color: "#A259FF" },
  { name: "Anthropic Claude", icon: "SiAnthropic", lib: "si", color: "#D97757" },
  { name: "LangChain", icon: "SiLangchain", lib: "si", color: "#2AC28F" },
  { name: "LangGraph", icon: "Workflow", lib: "lucide", color: "#7c6cff" },
  { name: "Hugging Face", icon: "SiHuggingface", lib: "si", color: "#FFD21E" },
  { name: "Ollama", icon: "SiOllama", lib: "si", color: "#d4d4d8" },
  { name: "MCP", icon: "Plug", lib: "lucide", color: "#4a90ff" },
  { name: "n8n", icon: "SiN8N", lib: "si", color: "#EA4B71" },
  { name: "Python", icon: "SiPython", lib: "si", color: "#3776AB" },
  { name: "FastAPI", icon: "SiFastapi", lib: "si", color: "#009688" },
  { name: "Pydantic", icon: "SiPydantic", lib: "si", color: "#E92063" },
  { name: "Node.js", icon: "SiNodedotjs", lib: "si", color: "#5FA04E" },
  { name: "Express", icon: "SiExpress", lib: "si", color: "#a1a1aa" },
  { name: "NestJS", icon: "SiNestjs", lib: "si", color: "#E0234E" },
  { name: "Hono", icon: "SiHono", lib: "si", color: "#FF5C1B" },
  { name: "PostgreSQL", icon: "SiPostgresql", lib: "si", color: "#4169E1" },
  { name: "pgvector", icon: "Binary", lib: "lucide", color: "#3ddc97" },
  { name: "Drizzle ORM", icon: "SiDrizzle", lib: "si", color: "#C5F74F" },
  { name: "MongoDB", icon: "SiMongodb", lib: "si", color: "#47A248" },
  { name: "Redis", icon: "SiRedis", lib: "si", color: "#FF4438" },
  { name: "Neon", icon: "SiNeon", lib: "si", color: "#00E599" },
  { name: "Firebase", icon: "SiFirebase", lib: "si", color: "#FFCA28" },
  { name: "Docker", icon: "SiDocker", lib: "si", color: "#2496ED" },
  { name: "Kubernetes", icon: "SiKubernetes", lib: "si", color: "#326CE5" },
  { name: "GitHub Actions", icon: "SiGithubactions", lib: "si", color: "#2088FF" },
  { name: "Nginx", icon: "SiNginx", lib: "si", color: "#009639" },
  { name: "Cloudflare", icon: "SiCloudflare", lib: "si", color: "#F38020" },
  { name: "Grafana", icon: "SiGrafana", lib: "si", color: "#F46800" },
  { name: "Prometheus", icon: "SiPrometheus", lib: "si", color: "#E6522C" },
  { name: "Sentry", icon: "SiSentry", lib: "si", color: "#8B7BD8" },
  { name: "Git", icon: "SiGit", lib: "si", color: "#F05032" },
  { name: "Linux", icon: "SiLinux", lib: "si", color: "#d4d4d8" },
  { name: "TypeScript", icon: "SiTypescript", lib: "si", color: "#3178C6" },
  { name: "WordPress", icon: "SiWordpress", lib: "si", color: "#21759B" },
];

// EDIT ME: quick-question chips shown in the assistant widget before the
// first message is sent. Keep them short, since they map to topics in
// src/lib/assistant-knowledge.ts.
export const assistantSuggestions = [
  "What does a Digital FTE cost?",
  "Show me a SaaS you built",
  "How do we start?",
];