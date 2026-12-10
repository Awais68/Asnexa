// ─────────────────────────────────────────────────────────────
// Long-form content for the six /services/[slug] landing pages.
//
// Structure mirrors the agency-style service page: hero → tooling
// strip → problem → offerings → expertise → capabilities → mid CTA
// → work → industries → process → why → FAQ.
//
// Everything here is factual. No invented client names, no invented
// outcome metrics. Numbers are either process facts (a spec exists,
// delivery windows already published in `serviceDetails.pricing`) or
// come from `profile.stats`.
// ─────────────────────────────────────────────────────────────

import type { SceneVariant } from "@/pf/components/three/service-scene";
import { projectCount } from "./projects.ts";

export type Stat = { value: string; label: string };

export type ServicePageContent = {
  slug: string;
  /** WebGL hero variant, so no two pages animate the same way. */
  scene: SceneVariant;

  hero: {
    badge: string;
    title: string;
    /** Substring of `title` that gets the accent treatment. */
    highlight: string;
    description: string;
    stats: Stat[];
    /** HD photo layered over the WebGL scene, from public/services/heroes. */
    photo?: {
      src: string;
      alt: string;
      /** Unsplash License: no attribution required, credited anyway. */
      credit: { name: string; url: string };
    };
  };

  tooling: { label: string; items: string[] };

  problem: {
    eyebrow: string;
    title: string;
    highlight: string;
    intro: string;
    listTitle: string;
    items: { title: string; copy: string }[];
    closing: string;
    image: string;
    imageAlt: string;
    caption: string;
    stats: Stat[];
  };

  offerings: {
    eyebrow: string;
    title: string;
    highlight: string;
    intro: string;
    items: { name: string; copy: string; bullets: string[] }[];
  };

  expertise: {
    eyebrow: string;
    title: string;
    highlight: string;
    intro: string;
    groups: { name: string; copy: string; chips: string[] }[];
  };

  capabilities: {
    eyebrow: string;
    title: string;
    highlight: string;
    intro: string;
    items: {
      title: string;
      copy: string;
      bullets: string[];
      image: string;
      alt: string;
      caption: string;
    }[];
  };

  midCta: { title: string; copy: string; label: string };

  /** Slugs from `projects` in site.ts. Rendered as a tabbed showcase. */
  workSlugs: string[];
  work: { eyebrow: string; title: string; highlight: string; intro: string };

  industries: {
    eyebrow: string;
    title: string;
    highlight: string;
    intro: string;
    items: {
      name: string;
      copy: string;
      bullets: string[];
      image: string;
      alt: string;
    }[];
  };

  process: {
    eyebrow: string;
    title: string;
    highlight: string;
    intro: string;
    steps: { title: string; copy: string; outputs: string[] }[];
  };

  why: {
    eyebrow: string;
    title: string;
    highlight: string;
    intro: string;
    points: { title: string; copy: string }[];
    stats: Stat[];
  };

  bottomCta: { title: string; copy: string; label: string };
};

const IMG = "/agentic-ai";

/* ═══════════════════════════════════════════════════════════════
   01 · Next.js SaaS Development
   ═══════════════════════════════════════════════════════════════ */

const nextjsSaas: ServicePageContent = {
  slug: "nextjs-saas-development",
  scene: "lattice",
  hero: {
    photo: {
      src: "/services/heroes/nextjs-saas-development.webp",
      alt: "Open laptop showing code in a dark editor, keyboard lit by violet light",
      credit: { name: "Mohammad Rahmani", url: "https://unsplash.com/photos/nBXwqxjDa5c" },
    },
    badge: "Next.js SaaS Development",
    title: "Turn a Product Idea Into a SaaS That Survives Its First Real Users",
    highlight: "a SaaS That Survives",
    description:
      "Full-stack SaaS products built with Next.js 16, TypeScript, and Postgres. Auth, billing, multi-tenancy, and the admin surfaces your team will actually live in — specified in writing before a line of code exists, then shipped in reviewable slices you can follow week to week.",
    stats: [
      { value: "12+", label: "Products shipped end to end" },
      { value: "5+", label: "Years building production software" },
      { value: "100%", label: "Engagements start with a written spec" },
    ],
  },
  tooling: {
    label: "Built on the stack your future engineers already know",
    items: [
      "Next.js 16",
      "TypeScript",
      "React 19",
      "PostgreSQL",
      "Prisma",
      "Tailwind CSS",
      "Clerk",
      "Stripe",
      "Vercel",
    ],
  },
  problem: {
    eyebrow: "Why most SaaS builds stall",
    title: "The Demo Ships. The Product Is Where It Falls Over.",
    highlight: "The Product Is Where It Falls Over.",
    intro:
      "Getting a screen on the internet is easy now. What breaks teams is everything after: the second customer with different requirements, the first refund, the first data export request, the first engineer who has to read the code.",
    listTitle: "The problems we get called in to fix:",
    items: [
      {
        title: "No Spec, So Scope Moves Every Week",
        copy: "Work starts from a Figma file and a conversation. Six weeks in, nobody can say what 'done' means, and every review adds a feature.",
      },
      {
        title: "Auth and Billing Bolted on Last",
        copy: "Tenancy, roles, and subscription state get retrofitted into a schema that never planned for them. That rewrite costs more than the original build.",
      },
      {
        title: "A Database That Only Works for One Customer",
        copy: "No tenant boundary, no soft deletes, no audit columns. The second serious account exposes all three at once.",
      },
      {
        title: "Nothing Is Typed End to End",
        copy: "The API returns one shape, the UI expects another, and the mismatch is only found in production by a user.",
      },
      {
        title: "No Deploy Story",
        copy: "One environment, manual deploys, no preview URLs. Every release is a risk nobody wants to take on a Friday.",
      },
    ],
    closing:
      "We build the opposite of that: a written spec you sign off on, a data model that assumes multiple tenants from day one, typed contracts between server and client, and CI with preview deploys from the first week — so the product is boring to operate long after launch.",
    image: `${IMG}/ai-software-development.jpg`,
    imageAlt:
      "Engineer reviewing a typed Next.js codebase and deployment pipeline on screen",
    caption: "Spec first · typed end to end · preview deploys from week one",
    stats: [
      { value: "1", label: "Written spec before any code" },
      { value: "2 wk", label: "To the first usable slice" },
      { value: "0", label: "Untyped API boundaries" },
    ],
  },
  offerings: {
    eyebrow: "What Next.js SaaS development covers",
    title: "End to End SaaS Product Development",
    highlight: "SaaS Product Development",
    intro:
      "From the first architecture call to the handover doc, every stage of the build is covered. Each service is scoped to your product, not lifted from a template.",
    items: [
      {
        name: "Product Spec & Architecture",
        copy: "Before anything is built, we write down what the product does: user roles, core flows, the data model, and what is explicitly out of scope for v1. You get an architecture decision record covering the framework, database, hosting, and third-party services, plus an honest read on what should be bought instead of built.",
        bullets: [
          "Feature spec with acceptance criteria",
          "Entity-relationship model and tenancy plan",
          "Architecture decision record",
          "Build-vs-buy call on every dependency",
        ],
      },
      {
        name: "Next.js 16 application build",
        copy: "The application itself, built on the App Router with Server Components by default and client components only where interaction demands them. Routing, layouts, streaming, caching, and error boundaries are designed rather than discovered, so page performance is not an afterthought bolted on before launch.",
        bullets: [
          "App Router, Server Components, Server Actions",
          "Streaming and suspense boundaries",
          "Cache strategy per route",
          "Typed error and loading states",
        ],
      },
      {
        name: "Auth, roles & multi-tenancy",
        copy: "Sign-up, sign-in, sessions, organisations, invitations, and role-based access, wired through middleware so a permission check is never something a page can forget. Tenant isolation lives in the data model, not in a filter someone might omit.",
        bullets: [
          "Clerk or Auth.js integration",
          "Organisation and invite flows",
          "Role-based access at the middleware layer",
          "Row-level tenant isolation",
        ],
      },
      {
        name: "Billing & subscriptions",
        copy: "Stripe integration that survives real edge cases: upgrades mid-cycle, failed payments, dunning, proration, cancellations, and reactivation. Webhooks are idempotent and replayable, so a duplicate event never double-charges or double-provisions.",
        bullets: [
          "Stripe Checkout and Customer Portal",
          "Idempotent, replayable webhooks",
          "Plan gating tied to feature flags",
          "Invoices, proration, and dunning handled",
        ],
      },
      {
        name: "Database design & data layer",
        copy: "A Postgres schema designed for the product you described, with migrations under version control, indexes chosen against real query patterns, and audit columns so you can answer 'who changed this and when' a year from now.",
        bullets: [
          "PostgreSQL schema and migrations",
          "Prisma or Drizzle typed data access",
          "Indexing against real query shapes",
          "Audit trail and soft deletes",
        ],
      },
      {
        name: "Admin & internal tooling",
        copy: "The surfaces your own team needs: account lookup, impersonation with an audit log, feature flag toggles, usage views, and manual overrides — so support does not need an engineer to run a SQL query for every ticket.",
        bullets: [
          "Account and usage dashboards",
          "Audited impersonation",
          "Feature flags and kill switches",
          "Export and backfill tooling",
        ],
      },
      {
        name: "CI/CD, monitoring & handover",
        copy: "Preview deployments per pull request, typed CI checks, error tracking, and uptime alerting. At the end you get documentation written for the next engineer, not a video walkthrough that goes stale in a month.",
        bullets: [
          "Preview deploys on every PR",
          "Type-check, lint, and test gates",
          "Error tracking and uptime alerts",
          "Written handover and runbook",
        ],
      },
    ],
  },
  expertise: {
    eyebrow: "Our Next.js expertise",
    title: "Every Layer of the Stack, Chosen for a Reason",
    highlight: "Chosen for a Reason",
    intro:
      "We stay on mainstream, well-maintained tooling so the product is still supportable in three years by an engineer who has never met us.",
    groups: [
      {
        name: "Framework & UI",
        copy: "The layer your users touch. Server-first rendering keeps the JavaScript budget small, and a token-driven design system keeps the interface consistent as it grows.",
        chips: [
          "Next.js 16",
          "React 19",
          "TypeScript",
          "Tailwind CSS v4",
          "Radix UI",
          "shadcn/ui",
          "Framer Motion",
          "GSAP",
        ],
      },
      {
        name: "Data & persistence",
        copy: "Postgres by default. Typed access, versioned migrations, and query patterns that stay fast once the tables are no longer empty.",
        chips: [
          "PostgreSQL",
          "Prisma",
          "Drizzle",
          "Neon",
          "Supabase",
          "Redis",
          "Qdrant",
          "S3 / Blob",
        ],
      },
      {
        name: "Auth, billing & integrations",
        copy: "Identity and money are the two places a SaaS cannot afford improvisation, so both run on proven providers with your own logic layered on top.",
        chips: [
          "Clerk",
          "Auth.js",
          "Stripe",
          "Resend",
          "Twilio",
          "Webhooks",
          "OAuth 2.0",
          "SAML / SSO",
        ],
      },
      {
        name: "Delivery & operations",
        copy: "The part that decides whether shipping stays cheap. Preview environments, typed CI, and observability from the first deploy rather than after the first outage.",
        chips: [
          "Vercel",
          "GitHub Actions",
          "Docker",
          "Playwright",
          "Vitest",
          "Sentry",
          "Grafana",
          "OpenTelemetry",
        ],
      },
    ],
  },
  capabilities: {
    eyebrow: "What gets built",
    title: "The Surfaces That Make a SaaS a Business",
    highlight: "a Business",
    intro:
      "Beyond the marketing site and the main app, a working SaaS needs a handful of unglamorous surfaces. These are the ones we build every time.",
    items: [
      {
        title: "Multi-Tenant Application Core",
        copy: "Organisations, members, invitations, and roles, with tenant isolation enforced in the data layer so a missing filter cannot leak another customer's rows. Users can belong to several organisations and switch without logging out.",
        bullets: [
          "Organisation and workspace model",
          "Invite, join, and role assignment flows",
          "Row-level isolation by tenant",
          "Workspace switching without re-auth",
        ],
        image: `${IMG}/enterprise-ai-development.jpg`,
        alt: "Multi-tenant SaaS application dashboard showing organisation and member management",
        caption: "Tenancy in the schema, not in a filter",
      },
      {
        title: "Subscription Billing That Handles the Edge Cases",
        copy: "Plans, trials, seats, usage metering, and upgrades — all reconciled against Stripe as the source of truth. Access is derived from subscription state, so an expired card downgrades cleanly instead of leaving an account in limbo.",
        bullets: [
          "Trials, seats, and usage-based plans",
          "Mid-cycle upgrades and proration",
          "Dunning and failed-payment recovery",
          "Entitlements derived from billing state",
        ],
        image: `${IMG}/business-intelligence-services.jpg`,
        alt: "Subscription billing and revenue dashboard for a SaaS product",
        caption: "Stripe as the source of truth for access",
      },
      {
        title: "Dashboards & Analytics Your Users Trust",
        copy: "The reporting layer customers log in for: filtered views, date ranges, exports, and charts that stay honest at scale. Heavy aggregates run server-side and cache, so a big account does not make the page crawl.",
        bullets: [
          "Server-rendered, cached aggregates",
          "Filters, date ranges, and saved views",
          "CSV and scheduled exports",
          "Accessible, theme-aware charts",
        ],
        image: `${IMG}/data-science-analytics-services.jpg`,
        alt: "Analytics dashboard inside a SaaS product with charts and filters",
        caption: "Aggregates cached server-side, not recomputed per view",
      },
      {
        title: "AI Features That Belong in the Product",
        copy: "Where it genuinely helps: drafting, summarising, extraction, semantic search, or an in-product copilot with tool access. Built with structured output, evaluation on your own data, and a cost model — not a chat box bolted onto the sidebar.",
        bullets: [
          "Structured, schema-validated output",
          "Retrieval over your own content",
          "Token cost modelled before launch",
          "Approval gates on destructive actions",
        ],
        image: `${IMG}/ai-product-development.jpg`,
        alt: "AI-assisted feature inside a SaaS product interface",
        caption: "Evaluated on your data before it ships",
      },
      {
        title: "Performance, SEO & Accessibility",
        copy: "Core Web Vitals treated as an acceptance criterion rather than a post-launch cleanup. Server components keep bundles small, images and fonts are budgeted, metadata and structured data are generated from the same source as the content.",
        bullets: [
          "Core Web Vitals budget per route",
          "Generated metadata and JSON-LD",
          "Keyboard and screen-reader passes",
          "Light and dark themes at full contrast",
        ],
        image: `${IMG}/web-app-development-services.webp`,
        alt: "Performance and accessibility audit of a Next.js web application",
        caption: "Vitals as acceptance criteria, not cleanup",
      },
    ],
  },
  midCta: {
    title: "Not Sure Whether You Need an MVP or the Real Thing?",
    copy: "Most founders arrive with a feature list and no spec. Book a free 30-minute call and we will separate the v1 that proves the idea from the v2 that scales it, and put a realistic number and timeline on both. No sales pitch, no commitment.",
    label: "Book a free scoping call",
  },
  workSlugs: [
    "al-quran-learning-platform",
    "ronin-e-warranty-management-dashboard",
    "digital-fte-dashboard",
    "widget-os-dashboard",
  ],
  work: {
    eyebrow: "Real projects. Real builds.",
    title: "SaaS and Platform Work We Have Shipped",
    highlight: "We Have Shipped",
    intro:
      "Each of these started with a written spec and ended with a system someone is still operating. Problem, solution, and our role on every one.",
  },
  industries: {
    eyebrow: "Where these products run",
    title: "SaaS Built for the Way Your Sector Works",
    highlight: "the Way Your Sector Works",
    intro:
      "The framework is the same everywhere. The data model, the compliance surface, and the roles are not.",
    items: [
      {
        name: "Education & Training",
        copy: "Platforms with students, instructors, cohorts, scheduling, and payment — where the hardest part is usually the timetable, not the video player.",
        bullets: [
          "Student, teacher, and admin role separation",
          "Class scheduling and attendance records",
          "Fee collection and payment slips",
          "Progress tracking and reporting",
        ],
        image: `${IMG}/eductionai.webp`,
        alt: "Education technology platform used by students and instructors",
      },
      {
        name: "Operations & internal tools",
        copy: "The systems a company runs itself on: approvals, records, audit trails, and dashboards that replace a spreadsheet nobody trusts any more.",
        bullets: [
          "Approval workflows with audit history",
          "ERP and accounting integrations",
          "Role-scoped operational dashboards",
          "Bulk import, export, and backfill",
        ],
        image: `${IMG}/business-process-automation.webp`,
        alt: "Internal operations dashboard replacing manual spreadsheets",
      },
      {
        name: "E-commerce & retail platforms",
        copy: "Catalogue, orders, warranty, and after-sales surfaces where the storefront is only a third of the actual system.",
        bullets: [
          "Catalogue and inventory modelling",
          "Order and fulfilment state machines",
          "Warranty and returns workflows",
          "Merchant-facing analytics",
        ],
        image: `${IMG}/retail-platform-dashboard.jpg`,
        alt: "Retail platform admin dashboard with a fulfilment funnel and warranty claims",
      },
      {
        name: "Fintech & finance operations",
        copy: "Products handling money or financial records, where an audit trail and a permission model are features, not nice-to-haves.",
        bullets: [
          "Immutable audit logging",
          "Maker-checker approval flows",
          "Reconciliation and statement views",
          "Data retention and export policies",
        ],
        image: `${IMG}/fintech-ledger-console.jpg`,
        alt: "Fintech back-office ledger with a reconciliation panel showing unmatched exceptions",
      },
      {
        name: "AI & data products",
        copy: "Applications where the model is a component and the product is everything around it: ingestion, evaluation, cost control, and the human review loop.",
        bullets: [
          "Ingestion and embedding pipelines",
          "Evaluation sets and regression runs",
          "Token cost dashboards",
          "Human-in-the-loop review queues",
        ],
        image: `${IMG}/machinelearning.jpg`,
        alt: "AI data product pipeline and evaluation dashboard",
      },
    ],
  },
  process: {
    eyebrow: "How the build runs",
    title: "A Spec-First Process You Can Follow Week to Week",
    highlight: "You Can Follow Week to Week",
    intro:
      "No black box. You approve the spec, then watch the product arrive in slices you can click.",
    steps: [
      {
        title: "Discovery Call",
        copy: "We go through the idea, the users, the constraints, and the deadline. If Next.js is the wrong answer for what you described, we say so on this call rather than after invoicing you.",
        outputs: ["Problem statement", "Constraint list", "Honest fit assessment"],
      },
      {
        title: "Written Spec",
        copy: "Roles, flows, screens, data model, integrations, and an explicit out-of-scope list. This is the document the whole engagement is measured against, and nothing gets built until you approve it.",
        outputs: ["Feature spec", "Data model", "Out-of-scope list"],
      },
      {
        title: "Architecture & Setup",
        copy: "Repository, environments, CI, database, auth, and the design tokens go in first. Preview deployments are live before the first feature, so every later change is reviewable in a browser.",
        outputs: ["Repo and CI", "Environments", "Preview deploys"],
      },
      {
        title: "Build in Slices",
        copy: "Vertical slices, each one shippable: a flow end to end rather than half of five features. You get a preview URL per slice and can redirect priorities between them.",
        outputs: ["Weekly preview URL", "Slice demo", "Updated scope board"],
      },
      {
        title: "Hardening",
        copy: "Edge cases, empty and error states, permissions, performance budgets, accessibility, and the security pass. This is the phase most builds skip and then pay for twice.",
        outputs: ["Edge-case pass", "Vitals report", "Security review"],
      },
      {
        title: "Launch",
        copy: "Production environment, domains, monitoring, alerting, and a rollback path. Launch day is deliberately boring because everything on it has already been rehearsed in preview.",
        outputs: ["Production deploy", "Monitoring and alerts", "Rollback plan"],
      },
      {
        title: "Handover & Support",
        copy: "Written documentation, a runbook, and a walkthrough with whoever inherits the code. Optional retainer for ongoing work, but you are never locked in by missing knowledge.",
        outputs: ["Handover docs", "Runbook", "Optional retainer"],
      },
    ],
  },
  why: {
    eyebrow: "Why work with us",
    title: "One Engineer Who Owns the Whole Build",
    highlight: "Owns the Whole Build",
    intro:
      "You are not handed to a junior after the sales call, because there is no sales call and no bench. The person who writes the spec writes the code.",
    points: [
      {
        title: "Spec-First, Always",
        copy: "Every engagement starts with a written spec you approve. It ends scope arguments before they start, because 'is this in scope' has a documented answer.",
      },
      {
        title: "Typed From Database to Button",
        copy: "TypeScript end to end with generated types from the schema, so a rename in the database breaks the build rather than the customer's afternoon.",
      },
      {
        title: "Built to Be Handed Over",
        copy: "Conventional structure, no clever abstractions, and documentation aimed at the next engineer. Your code should not depend on us being available.",
      },
      {
        title: "Honest About Scope",
        copy: "If a feature is not worth its cost, or an off-the-shelf product does it better, that goes in the spec instead of on the invoice.",
      },
    ],
    stats: [
      { value: String(projectCount), label: "Projects shipped end to end" },
      { value: "5+", label: "Years in production software" },
      { value: "2", label: "Concurrent senior engineering roles" },
      { value: "100%", label: "Builds handed over documented" },
    ],
  },
  bottomCta: {
    title: "Have a Product Spec, or Just a Problem?",
    copy: "Either is a fine place to start. Send what you have and you will get an honest read on scope, stack, and timeline — before you commit to anything.",
    label: "Talk about your SaaS build",
  },
};

/* ═══════════════════════════════════════════════════════════════
   02 · Custom Agents & Automation
   ═══════════════════════════════════════════════════════════════ */

const customAgents: ServicePageContent = {
  slug: "custom-agents-automation",
  scene: "swarm",
  hero: {
    photo: {
      src: "/services/heroes/custom-agents-automation.webp",
      alt: "Automated lab machine moving a sample holder under cool blue light",
      credit: { name: "Testalize.me", url: "https://unsplash.com/photos/9xHsWmh3m_4" },
    },
    badge: "Custom Agents & Automation",
    title: "Put the repetitive work on rails, and keep the audit trail",
    highlight: "and keep the audit trail",
    description:
      "Task-specific agents and automations wired into the tools you already run. Triggers, actions, retries, approvals, and alerting — designed against a written workflow map, so routine work happens without anyone touching it and every run can be explained afterwards.",
    stats: [
      { value: "24/7", label: "Workflows run unattended" },
      { value: "5+", label: "Years building automation systems" },
      { value: "100%", label: "Runs logged and replayable" },
    ],
  },
  tooling: {
    label: "Built on the automation tooling your team can maintain",
    items: [
      "n8n",
      "OpenAI Agents SDK",
      "LangGraph",
      "TypeScript",
      "Python",
      "Webhooks",
      "REST APIs",
      "Postgres",
      "Redis",
    ],
  },
  problem: {
    eyebrow: "Where the hours actually go",
    title: "Nobody quits over the work. They quit over the handoffs.",
    highlight: "They quit over the handoffs.",
    intro:
      "Most teams are not slow because the work is hard. They are slow because a person is the glue between six systems that were never introduced to each other.",
    listTitle: "The problems we get called in to fix:",
    items: [
      {
        title: "Copy-paste between systems",
        copy: "A record is created in one tool and re-typed into three others. Every re-type is a chance to introduce an error nobody catches until month-end.",
      },
      {
        title: "Approvals that stall in an inbox",
        copy: "The process is fine on paper. In practice it waits three days because the approver did not see the email.",
      },
      {
        title: "Silent failures",
        copy: "A sync broke on Tuesday. You found out on Friday, from a customer, and the missing records had to be reconstructed by hand.",
      },
      {
        title: "Automations nobody can explain",
        copy: "A Zap built by someone who left. It still fires, nobody knows exactly what it touches, and everyone is afraid to turn it off.",
      },
      {
        title: "Rules that live in one person's head",
        copy: "The exceptions — the VIP account, the refund threshold, the escalation path — are undocumented, so the process only works when that person is online.",
      },
    ],
    closing:
      "We map the workflow first, write down every trigger, branch, and exception, and then build automation that logs each run, retries what is transient, and escalates to a human on what is not. When something does break, you get an alert with the context, not a customer complaint.",
    image: `${IMG}/workflow-automation.jpg`,
    imageAlt:
      "Operations team reviewing an automated workflow connecting several business systems",
    caption: "Every run logged · every failure alerted · every exception routed",
    stats: [
      { value: "1", label: "Workflow map before any build" },
      { value: "1 wk", label: "To a first live automation" },
      { value: "0", label: "Failures that pass silently" },
    ],
  },
  offerings: {
    eyebrow: "What automation work covers",
    title: "From a single workflow to an operating system for your ops",
    highlight: "an operating system for your ops",
    intro:
      "Start with the one process that hurts most, then extend. Each piece is scoped, documented, and monitored before the next one starts.",
    items: [
      {
        name: "Workflow mapping & audit",
        copy: "We chart the process as it actually runs — not as the SOP describes it. Every manual step, system, decision point, and exception gets written down, then ranked by how much time it costs and how safe it is to automate.",
        bullets: [
          "Step-by-step process map",
          "System and data-source inventory",
          "Automation shortlist ranked by payback",
          "Explicit list of what stays human",
        ],
      },
      {
        name: "n8n workflow automation",
        copy: "Self-hosted or cloud n8n workflows connecting your CRM, spreadsheets, inbox, chat, payments, and internal tools. Built with error branches and retries rather than a happy path that assumes every API is up.",
        bullets: [
          "Self-hosted or cloud n8n",
          "Retry, backoff, and dead-letter handling",
          "Credential and secret management",
          "Version-controlled workflow exports",
        ],
      },
      {
        name: "Custom task-specific agents",
        copy: "When a workflow needs judgement rather than a fixed rule — classifying a message, drafting a reply, extracting fields from a messy document — an agent handles that step with a schema-validated output and a confidence threshold that routes uncertain cases to a person.",
        bullets: [
          "Schema-validated structured output",
          "Confidence thresholds and fallbacks",
          "Tool calling into your own APIs",
          "Deterministic path when the model fails",
        ],
      },
      {
        name: "Document & data extraction",
        copy: "Invoices, purchase orders, forms, and PDFs turned into structured records your systems can accept. Extraction is validated against the schema and against your business rules before anything is written anywhere.",
        bullets: [
          "PDF, image, and email parsing",
          "Field validation and business rules",
          "Human review queue for low confidence",
          "Direct write-back to ERP or CRM",
        ],
      },
      {
        name: "System integration & plumbing",
        copy: "The unglamorous middle: webhooks, polling, pagination, rate limits, idempotency keys, and reconciliation jobs — so two systems stay in agreement even after one of them has an outage.",
        bullets: [
          "Webhook receivers with signature checks",
          "Idempotent writes, safe to replay",
          "Backfill and reconciliation jobs",
          "Rate-limit and quota handling",
        ],
      },
      {
        name: "Approvals & human-in-the-loop",
        copy: "Anything irreversible routes through a person. Approvals land where your team already is — email, Slack, WhatsApp, or a dashboard — with the context needed to decide in one glance and a full record of who approved what.",
        bullets: [
          "Approval gates on irreversible actions",
          "Slack, email, and WhatsApp routing",
          "Escalation and timeout rules",
          "Immutable approval audit log",
        ],
      },
      {
        name: "Monitoring, alerting & handover",
        copy: "Every workflow ships with run history, failure alerting, and a written runbook, so your team can answer 'did it run, and what did it do' without opening a support ticket.",
        bullets: [
          "Run history and searchable logs",
          "Failure alerts with context",
          "Health dashboard per workflow",
          "Runbook and team walkthrough",
        ],
      },
    ],
  },
  expertise: {
    eyebrow: "Automation expertise",
    title: "The layers that decide whether an automation is trusted",
    highlight: "whether an automation is trusted",
    intro:
      "Anyone can wire two APIs together. Reliability comes from the layers underneath — and those are where we spend the time.",
    groups: [
      {
        name: "Orchestration",
        copy: "Where the workflow lives, how state survives a restart, and what happens on the fifth retry.",
        chips: [
          "n8n",
          "LangGraph",
          "OpenAI Agents SDK",
          "Temporal-style retries",
          "Cron and schedulers",
          "Queues",
          "State checkpointing",
        ],
      },
      {
        name: "Connectors & protocols",
        copy: "Anything with an API or a webhook can be wired in. Where a vendor has no API, scraping or email parsing fills the gap.",
        chips: [
          "REST",
          "GraphQL",
          "Webhooks",
          "OAuth 2.0",
          "SMTP / IMAP",
          "SFTP",
          "CSV / XLSX",
          "MCP servers",
        ],
      },
      {
        name: "Business systems",
        copy: "The systems of record automations usually have to agree with, including the ERP nobody wants to touch.",
        chips: [
          "Odoo",
          "Oracle",
          "HubSpot",
          "Salesforce",
          "Stripe",
          "Google Workspace",
          "Slack",
          "WhatsApp Business",
        ],
      },
      {
        name: "Reliability & observability",
        copy: "The difference between an automation you trust and one you babysit: logs, alerts, replay, and a health view your ops lead can read.",
        chips: [
          "Structured logging",
          "Dead-letter queues",
          "Idempotency keys",
          "Grafana",
          "Uptime alerting",
          "Run replay",
          "Audit trails",
        ],
      },
    ],
  },
  capabilities: {
    eyebrow: "What gets automated",
    title: "The workflows that pay for themselves first",
    highlight: "pay for themselves first",
    intro:
      "These are the processes we are asked for most often, and the ones where automation shows up in a calendar within the first month.",
    items: [
      {
        title: "Inbox, ticket & message triage",
        copy: "Incoming mail, tickets, and chat classified, tagged, routed, and — where the intent is clear and low-risk — answered with a drafted reply a human can send in one click.",
        bullets: [
          "Intent classification and tagging",
          "Priority and SLA routing",
          "Drafted replies for human approval",
          "Escalation on sentiment or keywords",
        ],
        image: `${IMG}/conversational-agents.jpg`,
        alt: "Automated triage of incoming customer messages and support tickets",
        caption: "Drafted, not sent — a person still presses the button",
      },
      {
        title: "Record sync between systems",
        copy: "Customers, orders, invoices, and inventory kept in agreement across CRM, ERP, spreadsheets, and the storefront, with a reconciliation job that catches drift instead of hoping it never happens.",
        bullets: [
          "Two-way sync with conflict rules",
          "Scheduled reconciliation and drift reports",
          "Field mapping documented per system",
          "Safe replay after an outage",
        ],
        image: `${IMG}/nlp-integration.jpg`,
        alt: "Data synchronising between CRM, ERP and spreadsheet systems",
        caption: "Reconciliation catches drift the sync missed",
      },
      {
        title: "Document processing pipelines",
        copy: "Invoices, POs, contracts, and forms ingested from email or a folder, parsed into structured fields, validated, and written into the system of record — with anything uncertain queued for review rather than guessed.",
        bullets: [
          "Email and folder ingestion",
          "Field extraction with validation",
          "Duplicate and fraud checks",
          "Review queue for low-confidence records",
        ],
        image: `${IMG}/data-extraction-services.jpg`,
        alt: "Automated document processing pipeline extracting structured data from invoices",
        caption: "Uncertain records go to a queue, never to a guess",
      },
      {
        title: "Reporting & scheduled briefings",
        copy: "The recurring report someone rebuilds by hand every Monday, generated automatically from the source systems and delivered where it will be read — with the numbers traceable back to the query that produced them.",
        bullets: [
          "Scheduled multi-source reports",
          "Delivery to email, Slack, or dashboard",
          "Traceable figures with source links",
          "Anomaly flags on unusual movement",
        ],
        image: `${IMG}/business-intelligence-services.jpg`,
        alt: "Automated business reporting and scheduled briefing dashboard",
        caption: "Every figure traceable to its query",
      },
      {
        title: "Multi-step agent workflows",
        copy: "When one rule is not enough: a planner that breaks the job into steps, specialists that own each one, shared state so context survives a handoff, and a deterministic fallback for when a step cannot complete.",
        bullets: [
          "Planner plus specialist topology",
          "Checkpointed state between steps",
          "Tool permissions scoped per agent",
          "Deterministic fallback path",
        ],
        image: `${IMG}/bot-automation-services.jpg`,
        alt: "Multiple agents coordinating the steps of a longer business workflow",
        caption: "Checkpointed state · scoped tools · a fallback that always exists",
      },
    ],
  },
  midCta: {
    title: "Not sure which process to automate first?",
    copy: "Most teams know they are losing hours somewhere but cannot name the workflow. Book a free 30-minute call and we will map your top three candidates, estimate what each one costs to build, and tell you honestly which ones are not worth automating yet.",
    label: "Book a free workflow review",
  },
  workSlugs: [
    "task-automation-engine",
    "customer-support-agent",
    "odoo-integration-hub",
    "openai-workflow-automation",
  ],
  work: {
    eyebrow: "Real automations. Still running.",
    title: "Automation and agent work we have shipped",
    highlight: "we have shipped",
    intro:
      "Each of these replaced a manual process with a monitored one. Problem, solution, and our role on every build.",
  },
  industries: {
    eyebrow: "Where these automations run",
    title: "Same engine, different rules",
    highlight: "different rules",
    intro:
      "The orchestration is portable. The exceptions, approvals, and compliance requirements are what change per sector.",
    items: [
      {
        name: "Finance & accounting operations",
        copy: "Invoice intake, reconciliation, and approval chains where every action needs an owner and a timestamp.",
        bullets: [
          "Invoice and receipt extraction",
          "Three-way matching against POs",
          "Maker-checker approval chains",
          "Immutable audit logging",
        ],
        image: `${IMG}/finance-invoice-matching.jpg`,
        alt: "Three-way invoice matching screen with an approval chain awaiting a final sign-off",
      },
      {
        name: "Customer support & success",
        copy: "Triage, routing, macro drafting, and follow-up chasing — with the agent stopping short of anything that touches a refund or an account change.",
        bullets: [
          "Ticket classification and routing",
          "Draft replies from your knowledge base",
          "Follow-up and SLA chasing",
          "Escalation on risk keywords",
        ],
        image: `${IMG}/chatbot-development-services.webp`,
        alt: "Customer support automation triaging and drafting responses",
      },
      {
        name: "E-commerce & retail ops",
        copy: "Order exceptions, stock sync, supplier updates, returns, and the daily reconciliation between storefront and back office.",
        bullets: [
          "Order exception handling",
          "Inventory and price sync",
          "Returns and warranty workflows",
          "Supplier feed ingestion",
        ],
        image: `${IMG}/retail-ops-sync.jpg`,
        alt: "Inventory sync console streaming events between a storefront and a back office",
      },
      {
        name: "Logistics & supply chain",
        copy: "Shipment status polling, exception alerting, document handling, and the status-chasing emails nobody wants to write.",
        bullets: [
          "Carrier status polling and alerts",
          "Shipping document generation",
          "Delay and exception escalation",
          "Supplier and customer notifications",
        ],
        image: `${IMG}/case-study-supply-chain.jpg`,
        alt: "Supply chain automation tracking shipments and exceptions",
      },
      {
        name: "Sales & marketing operations",
        copy: "Lead capture, enrichment, routing, and campaign hygiene, plus the CRM updates that otherwise never get made.",
        bullets: [
          "Lead capture and enrichment",
          "Routing and round-robin assignment",
          "CRM hygiene and dedupe jobs",
          "Campaign reporting rollups",
        ],
        image: `${IMG}/case-study-marketing-content.jpg`,
        alt: "Marketing operations automation handling leads and campaign reporting",
      },
    ],
  },
  process: {
    eyebrow: "How automation work runs",
    title: "Map it, build it, watch it, then extend",
    highlight: "then extend",
    intro:
      "Small, verifiable steps. The first workflow is live before we discuss the fifth.",
    steps: [
      {
        title: "Process interview",
        copy: "A working session with whoever actually performs the task — not just the manager who describes it. The exceptions live with the operator, and the exceptions are where automations break.",
        outputs: ["Current-state map", "Exception list", "System inventory"],
      },
      {
        title: "Automation spec",
        copy: "Triggers, branches, actions, fallbacks, alerting, and the explicit boundary of what the automation is never allowed to do on its own.",
        outputs: ["Trigger and action spec", "Guardrail boundary", "Alerting plan"],
      },
      {
        title: "Build against real data",
        copy: "Workflows are built and tested on a copy of your actual records, because sample data hides exactly the malformed cases that cause failures.",
        outputs: ["Working workflow", "Test run history", "Edge-case notes"],
      },
      {
        title: "Shadow run",
        copy: "The automation runs alongside the human process without writing anything, so you can compare its decisions against reality before it touches production.",
        outputs: ["Shadow comparison", "Accuracy notes", "Threshold tuning"],
      },
      {
        title: "Go live with guardrails",
        copy: "Production connection with scoped credentials, approval gates on irreversible actions, and alerting wired to a channel your team reads.",
        outputs: ["Scoped credentials", "Approval gates", "Live alerting"],
      },
      {
        title: "Monitor & tune",
        copy: "A tuning window after launch where thresholds, routing, and prompts are adjusted against real traffic rather than assumptions.",
        outputs: ["Run health report", "Threshold adjustments", "Failure review"],
      },
      {
        title: "Document & extend",
        copy: "A runbook your team owns, then the next workflow from the shortlist — with everything already wired for it.",
        outputs: ["Runbook", "Team walkthrough", "Next-workflow plan"],
      },
    ],
  },
  why: {
    eyebrow: "Why work with us",
    title: "Automations built to be trusted, not just to run",
    highlight: "not just to run",
    intro:
      "The measure of an automation is not that it works on the demo record. It is whether your team stops checking it after two weeks.",
    points: [
      {
        title: "Failure is designed, not discovered",
        copy: "Retries, dead letters, and alerting are part of the first build. A workflow that can fail silently is not finished.",
      },
      {
        title: "Every run is explainable",
        copy: "Structured logs and run history mean you can answer what happened to a specific record on a specific day, months later.",
      },
      {
        title: "Guardrails before autonomy",
        copy: "Scoped credentials and approval gates on anything irreversible. The automation gets more freedom as it earns it.",
      },
      {
        title: "No lock-in",
        copy: "Workflows are exported and version-controlled, and the runbook is written for your team. You can take it in-house whenever you want.",
      },
    ],
    stats: [
      { value: String(projectCount), label: "Projects shipped end to end" },
      { value: "5+", label: "Years building automation" },
      { value: "24/7", label: "Unattended operation" },
      { value: "100%", label: "Workflows ship with alerting" },
    ],
  },
  bottomCta: {
    title: "Know the process that is costing you hours?",
    copy: "Describe it in a few lines and you will get an honest read on whether it can be automated, what it would take, and whether it is worth doing now.",
    label: "Talk about your workflow",
  },
};

/* ═══════════════════════════════════════════════════════════════
   03 · CMS & E-commerce
   ═══════════════════════════════════════════════════════════════ */

const cmsEcommerce: ServicePageContent = {
  slug: "cms-ecommerce",
  scene: "stack",
  hero: {
    photo: {
      src: "/services/heroes/cms-ecommerce.webp",
      alt: "Empty shopping cart in a dark room, lit from above against a ribbed metal wall",
      credit: { name: "Oleksii S", url: "https://unsplash.com/photos/23gXCebItDQ" },
    },
    badge: "CMS & E-commerce Development",
    title: "A Storefront Your Team Can Edit and Your Customers Can Finish",
    highlight: "and Your Customers Can Finish",
    description:
      "Headless commerce and content platforms built on Next.js. A modelled catalogue, a checkout that survives real payment edge cases, and an editing experience your marketing team can use without opening a ticket.",
    stats: [
      { value: "12+", label: "Products shipped end to end" },
      { value: "5+", label: "Years building commerce and content" },
      { value: "100%", label: "Storefronts editable without a developer" },
    ],
  },
  tooling: {
    label: "Built on commerce tooling your team already trusts",
    items: [
      "Next.js 16",
      "Sanity",
      "Stripe",
      "Shopify Storefront API",
      "PostgreSQL",
      "Tailwind CSS",
      "Algolia",
      "Vercel",
    ],
  },
  problem: {
    eyebrow: "Why storefronts underperform",
    title: "The Theme Looked Fine. The Funnel Is Where the Money Leaks.",
    highlight: "The Funnel Is Where the Money Leaks.",
    intro:
      "Most underperforming stores do not have a design problem. They have a content model that cannot express the catalogue, and a checkout that fails quietly on the cases that matter.",
    listTitle: "The problems we get called in to fix:",
    items: [
      {
        title: "Every Content Change Needs a Developer",
        copy: "A price, a banner, or a landing page becomes a ticket. Marketing stops shipping because shipping is somebody else's queue.",
      },
      {
        title: "A Content Model That Fights the Catalogue",
        copy: "Variants, bundles, regional pricing, and made-to-order items get forced into a schema that never planned for them, so the workarounds become the system.",
      },
      {
        title: "Checkout That Fails Silently",
        copy: "Declined cards, expired sessions, out-of-stock races, and tax edge cases end in a blank page. Nobody finds out except the customer who left.",
      },
      {
        title: "Slow Product and Category Pages",
        copy: "Unoptimised images, client-side rendering of everything, and no caching strategy. The score is fine on the homepage and terrible where people actually buy.",
      },
      {
        title: "SEO That Was Never Modelled",
        copy: "Duplicate URLs, missing canonicals, no product structured data, and a sitemap generated by hand. Organic traffic never arrives.",
      },
    ],
    closing:
      "We model the catalogue and content properly first, build the storefront server-rendered and cached, and wire checkout with the failure states designed rather than discovered — then hand your team an editing experience that does not require a deploy.",
    image: `${IMG}/custom-software-development-services.jpg`,
    imageAlt:
      "Team reviewing an online storefront, product catalogue and checkout analytics",
    caption: "Modelled catalogue · cached pages · failure states designed",
    stats: [
      { value: "1", label: "Content model before any theme" },
      { value: "0", label: "Deploys needed to edit content" },
      { value: "100%", label: "Product pages server-rendered" },
    ],
  },
  offerings: {
    eyebrow: "What commerce and content work covers",
    title: "End to End Storefront and Content Platform Builds",
    highlight: "Storefront and Content Platform Builds",
    intro:
      "Catalogue, content, checkout, and the operational surfaces behind them. Scoped to your business rather than to a theme's assumptions.",
    items: [
      {
        name: "Content Modelling & CMS Setup",
        copy: "The schema comes before the screens: products, variants, collections, editorial pages, and reusable blocks, designed so an editor can compose a new landing page without asking for a code change. Roles, previews, and publishing workflow included.",
        bullets: [
          "Sanity or headless CMS schema design",
          "Reusable content blocks for editors",
          "Draft previews and publishing workflow",
          "Editor roles and permissions",
        ],
      },
      {
        name: "Custom storefront development",
        copy: "A storefront built to your brand rather than a purchased theme with the colours changed. Server-rendered category and product pages, incremental revalidation, and a component system your future designers can extend.",
        bullets: [
          "Bespoke design system implementation",
          "Server-rendered PLP and PDP",
          "Incremental static revalidation",
          "Responsive and accessible by default",
        ],
      },
      {
        name: "Catalogue & product modelling",
        copy: "Variants, options, bundles, digital goods, subscriptions, regional pricing, and stock rules modelled once so every surface — search, cart, checkout, and back office — agrees on what a product is.",
        bullets: [
          "Variants, options, and bundles",
          "Multi-currency and regional pricing",
          "Inventory and backorder rules",
          "Digital and subscription products",
        ],
      },
      {
        name: "Checkout & payments",
        copy: "Cart, checkout, and payment built around what actually goes wrong: declined cards, abandoned sessions, stock changing mid-checkout, tax and shipping rules, and guest versus account flows. Every failure state has a designed screen.",
        bullets: [
          "Stripe or provider-native checkout",
          "Tax, shipping, and discount rules",
          "Abandoned cart recovery",
          "Designed failure and retry states",
        ],
      },
      {
        name: "Search, merchandising & discovery",
        copy: "Search, faceted filtering, sorting, and merchandising rules that surface the right products. Typo tolerance, synonyms, and boosted collections, tuned against your real query log rather than guesses.",
        bullets: [
          "Faceted search and filtering",
          "Synonyms and typo tolerance",
          "Merchandising and boost rules",
          "Recommendations and related products",
        ],
      },
      {
        name: "Integrations & back office",
        copy: "The storefront is a third of the system. Orders, fulfilment, inventory, invoicing, and customer records get wired to your ERP, accounting, and shipping providers so nobody re-keys an order.",
        bullets: [
          "ERP and accounting sync (Odoo, Oracle)",
          "Fulfilment and shipping providers",
          "Order and returns workflows",
          "Customer service tooling",
        ],
      },
      {
        name: "Performance, SEO & analytics",
        copy: "Image budgets, caching per route, structured data for products and collections, canonical URL handling, and analytics wired to real funnel events rather than pageviews alone.",
        bullets: [
          "Core Web Vitals budget per template",
          "Product and breadcrumb structured data",
          "Canonicals, redirects, and sitemaps",
          "Funnel and conversion event tracking",
        ],
      },
    ],
  },
  expertise: {
    eyebrow: "Commerce expertise",
    title: "The Layers a Storefront Is Actually Made Of",
    highlight: "Actually Made Of",
    intro:
      "Headless means you choose each layer. These are the ones we build on, picked for editor experience and long-term maintenance rather than novelty.",
    groups: [
      {
        name: "Content & CMS",
        copy: "Where your team works every day. The editing experience matters more than the developer API.",
        chips: [
          "Sanity",
          "Payload CMS",
          "Contentful",
          "Portable Text",
          "MDX",
          "Draft previews",
          "Structured blocks",
        ],
      },
      {
        name: "Commerce & payments",
        copy: "Catalogue, cart, and money. Provider-native where it saves months, custom where the business rules are genuinely unusual.",
        chips: [
          "Stripe",
          "Shopify Storefront API",
          "Medusa",
          "Subscriptions",
          "Multi-currency",
          "Tax providers",
          "Webhooks",
        ],
      },
      {
        name: "Storefront & discovery",
        copy: "The pages that convert, and the search that gets people to them.",
        chips: [
          "Next.js 16",
          "React 19",
          "Tailwind CSS v4",
          "Algolia",
          "Typesense",
          "ISR",
          "Edge caching",
          "Image optimisation",
        ],
      },
      {
        name: "Operations & analytics",
        copy: "Everything after the order is placed, plus the measurement that tells you whether any of it worked.",
        chips: [
          "Odoo",
          "Oracle",
          "Shipping APIs",
          "GA4",
          "Server-side events",
          "Sentry",
          "Grafana",
          "Vercel Analytics",
        ],
      },
    ],
  },
  capabilities: {
    eyebrow: "What gets built",
    title: "The Surfaces That Decide Whether a Store Works",
    highlight: "Whether a Store Works",
    intro:
      "Every commerce build comes down to the same handful of screens. These are the ones we spend the most time on.",
    items: [
      {
        title: "Product and Category Experiences",
        copy: "Category pages that stay fast with thousands of SKUs, and product pages where variants, stock, delivery estimates, and media all agree with each other. Server-rendered and cached, so the tenth filter click is as fast as the first.",
        bullets: [
          "Cached, server-rendered listings",
          "Variant and option selection logic",
          "Live stock and delivery estimates",
          "Gallery, video, and zoom media",
        ],
        image: `${IMG}/commerce-category-browse.jpg`,
        alt: "E-commerce category listing with filter facets and a product grid",
        caption: "The tenth filter click as fast as the first",
      },
      {
        title: "Cart, Checkout and Recovery",
        copy: "A checkout designed around failure: declined payments, expired sessions, stock changing mid-flow, address validation, and guest checkout — each with a screen that tells the customer what to do next instead of a blank page.",
        bullets: [
          "Guest and account checkout paths",
          "Designed decline and retry states",
          "Address and tax validation",
          "Abandoned cart recovery flows",
        ],
        image: `${IMG}/ecommerce-checkout-flow.jpg`,
        alt: "Checkout and payment flow with error and recovery states",
        caption: "Every failure state has a designed screen",
      },
      {
        title: "An Editing Experience Marketing Can Use",
        copy: "Composable page blocks, live previews, scheduled publishing, and campaign landing pages an editor can assemble alone. The content team stops filing tickets and starts shipping.",
        bullets: [
          "Composable block-based pages",
          "Live draft previews",
          "Scheduled and staged publishing",
          "Campaign and promo templates",
        ],
        image: `${IMG}/headless-cms-editor.jpg`,
        alt: "Headless CMS editing interface with live preview of a storefront page",
        caption: "No deploy needed to launch a campaign page",
      },
      {
        title: "Back-Office and Fulfilment Surfaces",
        copy: "Orders, returns, warranty claims, and customer records surfaced where your operations team works, and synced with the ERP so finance and fulfilment see the same numbers.",
        bullets: [
          "Order and fulfilment dashboards",
          "Returns and warranty workflows",
          "ERP and accounting sync",
          "Customer history and notes",
        ],
        image: `${IMG}/business-process-automation.webp`,
        alt: "Order management and fulfilment back office dashboard",
        caption: "Finance and fulfilment reading the same record",
      },
      {
        title: "Search, Personalisation and Merchandising",
        copy: "Search that tolerates typos, filters that reflect the catalogue, and merchandising rules that let your team promote a collection without a developer. Recommendations built from your own behaviour data.",
        bullets: [
          "Typo-tolerant, faceted search",
          "Editor-controlled merchandising",
          "Related and recommended products",
          "Query log review and tuning",
        ],
        image: `${IMG}/recommendation-systems-services.jpg`,
        alt: "Product search, filtering and recommendation experience",
        caption: "Tuned against your real query log",
      },
    ],
  },
  midCta: {
    title: "Replatforming, or Fixing What You Have?",
    copy: "Both are valid, and the wrong choice is expensive. Book a free 30-minute call and we will look at your current stack, your catalogue complexity, and your team's workflow, then tell you which one your situation actually calls for.",
    label: "Book a free storefront review",
  },
  workSlugs: [
    "jewelry-vara-e-commerce",
    "ecommerce-marketplace",
    "e-commerce-storefront",
    "ronin-e-warranty-management-dashboard",
  ],
  work: {
    eyebrow: "Real storefronts. Real catalogues.",
    title: "Commerce and Content Work We Have Shipped",
    highlight: "We Have Shipped",
    intro:
      "Storefronts, marketplaces, and the operational systems behind them. Problem, solution, and our role on every build.",
  },
  industries: {
    eyebrow: "Where these storefronts run",
    title: "Same Platform, Different Catalogue Rules",
    highlight: "Different Catalogue Rules",
    intro:
      "The build pattern is consistent. What changes is how the catalogue is structured and what happens after the order.",
    items: [
      {
        name: "Fashion & Apparel",
        copy: "Size and colour variants, seasonal collections, lookbooks, and a returns rate that makes the post-purchase flow as important as the product page.",
        bullets: [
          "Size, colour, and fit variants",
          "Seasonal collections and lookbooks",
          "Returns and exchange workflows",
          "Editorial and campaign pages",
        ],
        image: `${IMG}/fashion.jpeg`,
        alt: "Fashion e-commerce storefront with collections and lookbooks",
      },
      {
        name: "Jewellery & high-consideration goods",
        copy: "Small catalogues, high average order value, and buyers who need certification detail, imagery, and trust signals before committing.",
        bullets: [
          "High-fidelity product media",
          "Certification and specification detail",
          "Made-to-order and enquiry flows",
          "Trust, warranty, and provenance content",
        ],
        image: `${IMG}/jewellery-commerce.jpg`,
        alt: "Jewellery e-commerce product page with detailed imagery",
      },
      {
        name: "Retail & multi-brand marketplaces",
        copy: "Multiple sellers or brands, shared catalogue rules, commission logic, and per-seller dashboards on top of the storefront.",
        bullets: [
          "Multi-vendor catalogue model",
          "Seller onboarding and dashboards",
          "Commission and payout logic",
          "Shared search and merchandising",
        ],
        image: `${IMG}/retail.jpeg`,
        alt: "Multi-vendor retail marketplace storefront",
      },
      {
        name: "Publishing & content-led commerce",
        copy: "Editorial that sells: guides, reviews, and comparison content wired directly to the catalogue, with SEO modelled from the schema up.",
        bullets: [
          "Editorial and product cross-linking",
          "Structured data for articles and products",
          "Newsletter and audience capture",
          "Content performance reporting",
        ],
        image: `${IMG}/marketing-content-commerce.jpg`,
        alt: "Content-led commerce site combining editorial and products",
      },
      {
        name: "B2B & wholesale commerce",
        copy: "Account-based pricing, quotes, purchase orders, credit terms, and reorder flows — where the buyer is a procurement team, not a shopper.",
        bullets: [
          "Account-specific price lists",
          "Quote and purchase-order flows",
          "Bulk and repeat ordering",
          "Credit terms and approval limits",
        ],
        image: `${IMG}/supply-chain-commerce.jpg`,
        alt: "B2B wholesale commerce portal with account pricing and quotes",
      },
    ],
  },
  process: {
    eyebrow: "How commerce builds run",
    title: "Model the Catalogue Before You Design the Page",
    highlight: "Before You Design the Page",
    intro:
      "Getting the content model right first is what stops the third month turning into a rewrite.",
    steps: [
      {
        title: "Catalogue & Content Audit",
        copy: "We go through what you sell, how it varies, how it is priced, and how your team currently edits it. This is where the awkward cases surface — bundles, made-to-order, regional stock.",
        outputs: ["Catalogue inventory", "Variant and pricing rules", "Editor workflow notes"],
      },
      {
        title: "Content Model & Spec",
        copy: "Schemas for products, collections, and editorial content, plus the page templates and the block library editors will compose from. Signed off before design starts.",
        outputs: ["CMS schema", "Block library", "Template spec"],
      },
      {
        title: "Design System",
        copy: "Tokens, components, and the key templates — home, listing, product, cart, checkout — designed against the real catalogue rather than filler content.",
        outputs: ["Design tokens", "Component library", "Key templates"],
      },
      {
        title: "Storefront Build",
        copy: "Templates built server-first with caching per route, wired to the CMS and commerce provider, reviewed on a preview URL as each template lands.",
        outputs: ["Live preview URL", "Template walkthroughs", "Caching plan"],
      },
      {
        title: "Checkout & Integrations",
        copy: "Payments, tax, shipping, and the back-office sync, tested against real failure cases: declines, stock races, partial fulfilment, and refunds.",
        outputs: ["Checkout test matrix", "ERP sync", "Refund and returns flows"],
      },
      {
        title: "Content Migration & Training",
        copy: "Existing content and products migrated with redirects mapped, then a working session so your team can publish confidently on day one.",
        outputs: ["Migration report", "Redirect map", "Editor training"],
      },
      {
        title: "Launch & Optimise",
        copy: "Cutover with monitoring, then a tuning window on search, merchandising, and page performance using real traffic.",
        outputs: ["Launch checklist", "Vitals report", "Search tuning notes"],
      },
    ],
  },
  why: {
    eyebrow: "Why work with us",
    title: "A Storefront Your Team Owns After Launch",
    highlight: "Your Team Owns After Launch",
    intro:
      "The success condition is not launch day. It is whether your marketing team can run a campaign in March without calling anyone.",
    points: [
      {
        title: "The Content Model Comes First",
        copy: "Design follows the schema, not the other way round. That is what stops the workaround pile from becoming the architecture.",
      },
      {
        title: "Failure States Are Designed",
        copy: "Declines, stock races, and expired sessions get real screens. Most abandoned carts are a UX gap, not a pricing problem.",
      },
      {
        title: "Editors Are the Primary Users",
        copy: "If your team cannot build a landing page alone, the CMS is not finished, regardless of how good the developer API is.",
      },
      {
        title: "Measured, Not Assumed",
        copy: "Funnel events, search queries, and vitals are instrumented from launch, so optimisation is based on your data rather than best practice articles.",
      },
    ],
    stats: [
      { value: String(projectCount), label: "Projects shipped end to end" },
      { value: "5+", label: "Years building commerce and content" },
      { value: "0", label: "Deploys to publish content" },
      { value: "100%", label: "Builds handed over documented" },
    ],
  },
  bottomCta: {
    title: "Outgrown Your Current Storefront?",
    copy: "Tell us what you sell and where the current setup gets in the way. You will get an honest read on whether replatforming is worth it, and what it would take.",
    label: "Talk about your storefront",
  },
};

/* ═══════════════════════════════════════════════════════════════
   04 · Technical Consulting & MVP
   ═══════════════════════════════════════════════════════════════ */

const consultingMvp: ServicePageContent = {
  slug: "technical-consulting-mvp",
  scene: "compass",
  hero: {
    photo: {
      src: "/services/heroes/technical-consulting-mvp.webp",
      alt: "Hand-drawn website wireframe sketches in white lines on a dark blue sheet",
      credit: { name: "Compagnons", url: "https://unsplash.com/photos/_dJCBtdUu74" },
    },
    badge: "Technical Consulting & MVP",
    title: "Find Out What to Build Before You Pay to Build It",
    highlight: "Before You Pay to Build It",
    description:
      "Spec-first consulting, architecture reviews, and rapid MVP builds for early-stage products. You get a written technical plan, a costed roadmap, and — if it makes sense — a working MVP that tests the riskiest assumption first.",
    stats: [
      { value: "5+", label: "Years shipping production systems" },
      { value: String(projectCount), label: "Projects delivered end to end" },
      { value: "1", label: "Written spec before any build" },
    ],
  },
  tooling: {
    label: "Advice grounded in stacks we actually ship on",
    items: [
      "Next.js 16",
      "TypeScript",
      "Python",
      "PostgreSQL",
      "OpenAI Agents SDK",
      "LangGraph",
      "n8n",
      "Vercel",
      "Docker",
    ],
  },
  problem: {
    eyebrow: "Why early builds go wrong",
    title: "Most Failed MVPs Were Built Correctly. They Were Just the Wrong Build.",
    highlight: "They Were Just the Wrong Build.",
    intro:
      "The expensive mistake is rarely bad code. It is six months of good code aimed at an assumption nobody tested, on a stack chosen by whoever was available.",
    listTitle: "The problems we get called in to fix:",
    items: [
      {
        title: "A Feature List Instead of a Hypothesis",
        copy: "Twenty features, no statement of what would prove the idea works. Everything is priority one, so nothing is.",
      },
      {
        title: "An Architecture Chosen by Habit",
        copy: "Microservices and Kubernetes for a product with no users, or a no-code stack for something that clearly needs custom logic. Both cost months.",
      },
      {
        title: "AI Added Because It Is Expected",
        copy: "A model bolted onto a workflow where a form and a rule would have been faster, cheaper, and more predictable.",
      },
      {
        title: "No Idea What the Build Should Cost",
        copy: "Quotes range 5x between agencies because the brief is vague enough that everyone is pricing a different product.",
      },
      {
        title: "A Codebase the Next Team Refuses to Inherit",
        copy: "An MVP written to be thrown away, then not thrown away. Every later feature costs more than the last.",
      },
    ],
    closing:
      "We start by writing down the riskiest assumption and the smallest thing that would test it, then recommend a stack sized for that — including saying when the answer is an off-the-shelf tool rather than a build. You leave with a document you can hand to any developer, not a dependency on us.",
    image: `${IMG}/ai-consulting.jpg`,
    imageAlt:
      "Technical consulting session mapping product architecture and roadmap options",
    caption: "Riskiest assumption first · costed roadmap · stack sized to the stage",
    stats: [
      { value: "1 wk", label: "To a written technical plan" },
      { value: "3", label: "Costed options in every recommendation" },
      { value: "0", label: "Vendor lock-in in the deliverable" },
    ],
  },
  offerings: {
    eyebrow: "What consulting and MVP work covers",
    title: "Advice You Can Act on, and a Build That Proves It",
    highlight: "and a Build That Proves It",
    intro:
      "Engagements range from a single architecture review to a full MVP. Each one ends in a document you own.",
    items: [
      {
        name: "Product & Technical Discovery",
        copy: "A structured pass over the idea: who the user is, what job the product does, what has to be true for it to work, and which of those assumptions is most likely to be wrong. That last one becomes what the MVP tests.",
        bullets: [
          "User and job-to-be-done framing",
          "Assumption and risk register",
          "Success criteria for v1",
          "Explicit non-goals",
        ],
      },
      {
        name: "Architecture design & review",
        copy: "A recommended architecture with the reasoning written down: data model, service boundaries, hosting, auth, and integrations — plus the two alternatives that were considered and why they lost. Works equally as a review of an existing system.",
        bullets: [
          "Architecture decision records",
          "Data model and boundary design",
          "Scalability and cost projections",
          "Review of an existing codebase",
        ],
      },
      {
        name: "Tech stack selection",
        copy: "Framework, database, hosting, and third-party services chosen for your team's actual skills and stage, not for a conference talk. Includes the hiring implication of each choice, since that is usually the real cost.",
        bullets: [
          "Stack recommendation with trade-offs",
          "Build-vs-buy on every component",
          "Cost model at realistic volumes",
          "Hiring and maintenance implications",
        ],
      },
      {
        name: "AI implementation strategy",
        copy: "Where a model genuinely earns its cost in your product, and where a rule, a form, or a search index does the job better. Includes model selection, evaluation approach, cost modelling, and the honest cases where AI is the wrong answer.",
        bullets: [
          "Use-case shortlist with payback estimates",
          "Model and provider selection",
          "Evaluation and guardrail plan",
          "Token cost model before commitment",
        ],
      },
      {
        name: "Written product spec",
        copy: "The deliverable that removes ambiguity: roles, flows, screens, data model, integrations, acceptance criteria, and out-of-scope list. Detailed enough that three different developers would quote it within the same range.",
        bullets: [
          "Feature spec with acceptance criteria",
          "Screen and flow inventory",
          "Data model and integration list",
          "Quotable by any developer",
        ],
      },
      {
        name: "Rapid MVP build",
        copy: "The smallest real product that tests the assumption — built properly, on a stack that can grow, with the shortcuts documented rather than hidden. Not a prototype you have to throw away, and not a full platform you cannot afford yet.",
        bullets: [
          "Scoped to the riskiest assumption",
          "Production stack, not a throwaway",
          "Documented shortcuts and debt",
          "Instrumented to answer the question",
        ],
      },
      {
        name: "Roadmap & fractional support",
        copy: "A costed, sequenced roadmap past the MVP, and ongoing availability as a technical counterpart in investor conversations, hiring, or vendor selection — without a full-time hire.",
        bullets: [
          "Sequenced, costed roadmap",
          "Hiring plan and role definitions",
          "Vendor and agency evaluation",
          "Technical due-diligence support",
        ],
      },
    ],
  },
  expertise: {
    eyebrow: "Where the advice comes from",
    title: "Recommendations Grounded in Systems We Have Shipped",
    highlight: "Systems We Have Shipped",
    intro:
      "We only advise on stacks we have run in production. Where a question falls outside that, we say so rather than improvising.",
    groups: [
      {
        name: "Product & delivery",
        copy: "How the work gets sequenced so the risky part is answered early instead of last.",
        chips: [
          "Spec-driven development",
          "Assumption mapping",
          "Vertical slicing",
          "Scope negotiation",
          "Roadmapping",
          "Estimation",
        ],
      },
      {
        name: "Application architecture",
        copy: "Web products and platforms: the layer most early-stage products live or die in.",
        chips: [
          "Next.js 16",
          "TypeScript",
          "React 19",
          "PostgreSQL",
          "Prisma",
          "REST / GraphQL",
          "Multi-tenancy",
          "Auth and RBAC",
        ],
      },
      {
        name: "AI & automation",
        copy: "Where models and agents actually pay for themselves, and how to keep them evaluated and affordable.",
        chips: [
          "OpenAI Agents SDK",
          "LangGraph",
          "RAG pipelines",
          "Qdrant",
          "Evaluation sets",
          "n8n",
          "Cost modelling",
          "Guardrails",
        ],
      },
      {
        name: "Infrastructure & operations",
        copy: "What it takes to run the thing once it exists, and what that costs at realistic volumes.",
        chips: [
          "Vercel",
          "Docker",
          "Kubernetes",
          "Azure",
          "GitHub Actions",
          "Grafana",
          "Observability",
          "Cost control",
        ],
      },
    ],
  },
  capabilities: {
    eyebrow: "What you walk away with",
    title: "Deliverables You Own, Not a Dependency on Us",
    highlight: "Not a Dependency on Us",
    intro:
      "Every engagement produces artefacts you can hand to an agency, an in-house team, or an investor.",
    items: [
      {
        title: "The Written Technical Plan",
        copy: "A document covering the recommended architecture, the alternatives considered, the data model, the integration surface, and the reasoning behind each decision — so a future engineer can disagree with it on the merits rather than guessing.",
        bullets: [
          "Architecture decision records",
          "Data model and integrations",
          "Alternatives and trade-offs",
          "Risks and mitigations",
        ],
        image: `${IMG}/enterprise-ai-strategy.jpg`,
        alt: "Written technical architecture plan and decision records",
        caption: "Decisions with their reasoning attached",
      },
      {
        title: "A Costed, Sequenced Roadmap",
        copy: "Phases with effort ranges, dependencies, and what each one unlocks — so you can fund the next three months rather than the whole vision, and know what you are deferring.",
        bullets: [
          "Phased delivery plan",
          "Effort ranges per phase",
          "Dependencies and critical path",
          "What each phase proves",
        ],
        image: `${IMG}/cv-case-study-analytics.jpg`,
        alt: "Costed product roadmap with phases and effort estimates",
        caption: "Fund a phase, not the whole vision",
      },
      {
        title: "An MVP That Answers a Question",
        copy: "A working product scoped to the riskiest assumption, instrumented so the result is measurable. Built on a production stack, with the deliberate shortcuts written down so they can be repaid on purpose.",
        bullets: [
          "Scoped to one testable hypothesis",
          "Production-grade foundations",
          "Instrumented for a real answer",
          "Documented technical debt",
        ],
        image: `${IMG}/ai-poc-mvp.jpg`,
        alt: "Minimum viable product build being tested with real users",
        caption: "Built to be extended, not thrown away",
      },
      {
        title: "An Honest Build-Vs-Buy Assessment",
        copy: "For each component: build it, buy it, or defer it — with the reasoning and the cost. The most valuable output of a consulting engagement is often the features it removes from the plan.",
        bullets: [
          "Component-by-component assessment",
          "Vendor shortlist where buying wins",
          "Deferral recommendations",
          "Total cost of ownership view",
        ],
        image: `${IMG}/partnership-model.jpg`,
        alt: "Build versus buy assessment across product components",
        caption: "Sometimes the best deliverable is a shorter plan",
      },
      {
        title: "A Codebase and Team Review",
        copy: "For products already underway: a review of the code, the architecture, and the delivery process, with findings ranked by risk and a remediation plan you can actually sequence.",
        bullets: [
          "Code and architecture review",
          "Risk-ranked findings",
          "Remediation sequencing",
          "Delivery process recommendations",
        ],
        image: `${IMG}/why-work-with-me.jpg`,
        alt: "Codebase and engineering process review session",
        caption: "Findings ranked by risk, not by ease of fixing",
      },
    ],
  },
  midCta: {
    title: "Not Sure If You Need Advice or a Build?",
    copy: "Most founders book a call expecting a quote and leave with a shorter plan. Book a free 30 minutes: describe the idea, and you will get an honest read on the riskiest assumption, the realistic cost, and whether building is even the next step.",
    label: "Book a free technical call",
  },
  workSlugs: [
    "physical-ai-robotics-book",
    "digital-fte-dashboard",
    "ai-chatbot-builder",
    "obsidian-plugin-suite",
  ],
  work: {
    eyebrow: "Real builds behind the advice",
    title: "Products We Have Specced and Shipped",
    highlight: "Specced and Shipped",
    intro:
      "The recommendations come from systems that are running, not from a framework deck. Problem, solution, and our role on each.",
  },
  industries: {
    eyebrow: "Who we work with",
    title: "Stages Where a Technical Counterpart Pays for Itself",
    highlight: "Pays for Itself",
    intro:
      "The advice is the same discipline every time. What changes is how much of the plan is a build.",
    items: [
      {
        name: "Pre-Seed Founders",
        copy: "Non-technical founders who need a plan credible enough to raise on, and small enough to fund now.",
        bullets: [
          "Technical plan for investor conversations",
          "Realistic cost and timeline ranges",
          "First-hire role definition",
          "MVP scoped to one hypothesis",
        ],
        image: `${IMG}/ai-development-services.jpg`,
        alt: "Early-stage founders planning a product build",
      },
      {
        name: "Funded startups scaling a v1",
        copy: "Teams with traction and an architecture that is starting to resist. The question is what to fix now and what to live with.",
        bullets: [
          "Architecture review and risk ranking",
          "Refactor versus rewrite assessment",
          "Scalability and cost projections",
          "Delivery process improvements",
        ],
        image: `${IMG}/enterprise-ai-development.jpg`,
        alt: "Startup engineering team reviewing system architecture",
      },
      {
        name: "Operations-heavy businesses",
        copy: "Established companies where the product question is really a process question, and the right answer is often automation rather than software.",
        bullets: [
          "Process versus product assessment",
          "Automation opportunity mapping",
          "Integration feasibility review",
          "Phased internal rollout plan",
        ],
        image: `${IMG}/business-challenges.jpg`,
        alt: "Operations leadership reviewing process and systems options",
      },
      {
        name: "Teams evaluating AI",
        copy: "Organisations under pressure to 'do something with AI' who need a use case that survives a cost model.",
        bullets: [
          "Use-case shortlist with payback",
          "Evaluation and guardrail strategy",
          "Model and provider selection",
          "Honest read on where AI does not fit",
        ],
        image: `${IMG}/hero-ai-team.jpg`,
        alt: "Team evaluating AI adoption options against business cases",
      },
      {
        name: "Agencies and technical due diligence",
        copy: "Second opinions on a proposal, a vendor, or a codebase you are about to acquire or inherit.",
        bullets: [
          "Proposal and quote review",
          "Vendor capability assessment",
          "Codebase due diligence",
          "Risk report for decision makers",
        ],
        image: `${IMG}/predictive-analytics-services.jpg`,
        alt: "Technical due diligence review of a codebase and proposal",
      },
    ],
  },
  process: {
    eyebrow: "How an engagement runs",
    title: "From First Call to a Plan You Can Act On",
    highlight: "a Plan You Can Act On",
    intro:
      "Short, structured, and ending in documents you own. Most consulting engagements finish inside two weeks.",
    steps: [
      {
        title: "Intro Call",
        copy: "Free, thirty minutes. The idea, the constraints, the deadline, and the budget reality. If we are not the right team for it, that gets said here.",
        outputs: ["Fit assessment", "Scope sketch", "Next-step recommendation"],
      },
      {
        title: "Discovery",
        copy: "A deeper session with whoever holds the domain knowledge, plus a review of any existing code, designs, or documentation you already have.",
        outputs: ["Assumption register", "Existing-system notes", "Question list"],
      },
      {
        title: "Options Analysis",
        copy: "Two or three viable technical directions, each with effort, cost, risk, and what it forecloses. Recommending one is the job, but you see the alternatives.",
        outputs: ["Option comparison", "Cost ranges", "Recommendation"],
      },
      {
        title: "Written Plan",
        copy: "The architecture, data model, integrations, and roadmap, written to be handed to any developer. Delivered as a document, then walked through live.",
        outputs: ["Technical plan", "Roadmap", "Walkthrough session"],
      },
      {
        title: "MVP Scoping",
        copy: "If a build follows, the plan narrows to the smallest slice that tests the riskiest assumption, with acceptance criteria and a fixed scope.",
        outputs: ["MVP spec", "Acceptance criteria", "Fixed-scope quote"],
      },
      {
        title: "Build & Instrument",
        copy: "The MVP is built in weekly reviewable slices, instrumented so the question it exists to answer is actually measurable.",
        outputs: ["Weekly preview", "Instrumentation plan", "Slice demos"],
      },
      {
        title: "Review & Decide",
        copy: "What the MVP showed, what it did not, and a recommendation on continuing, pivoting, or stopping — including when stopping is the right call.",
        outputs: ["Findings review", "Next-phase plan", "Honest go/no-go"],
      },
    ],
  },
  why: {
    eyebrow: "Why work with us",
    title: "An Engineer Who Will Talk You Out of Work",
    highlight: "Talk You Out of Work",
    intro:
      "The recommendation that removes a feature is worth more than the one that adds three, and it is the harder thing for a vendor to say.",
    points: [
      {
        title: "You Own the Deliverable",
        copy: "The plan is written to be executed by anyone. If you take it to another developer, it works just as well — that is the point.",
      },
      {
        title: "Advice From a Builder",
        copy: "We ship the stacks we recommend. Estimates come from having done the work, not from a spreadsheet of industry averages.",
      },
      {
        title: "Costs Modelled, Not Hand-Waved",
        copy: "Hosting, tokens, third-party services, and maintenance are estimated at realistic volumes before you commit to a direction.",
      },
      {
        title: "Straight Answers About AI",
        copy: "Including the frequent one: this workflow does not need a model, it needs a form and a rule, and that will be faster and cheaper.",
      },
    ],
    stats: [
      { value: "5+", label: "Years shipping production systems" },
      { value: String(projectCount), label: "Projects delivered end to end" },
      { value: "1 wk", label: "Typical time to a written plan" },
      { value: "100%", label: "Deliverables you keep and own" },
    ],
  },
  bottomCta: {
    title: "Have an Idea and No Technical Counterpart?",
    copy: "Describe what you are trying to build and what you are unsure about. You will get an honest read on scope, risk, and the smallest next step — for free.",
    label: "Book a free technical call",
  },
};

/* ═══════════════════════════════════════════════════════════════
   05 · API Development & Integration
   ═══════════════════════════════════════════════════════════════ */

const apiDevelopment: ServicePageContent = {
  slug: "api-development-integration",
  scene: "flow",
  hero: {
    photo: {
      src: "/services/heroes/api-development-integration.webp",
      alt: "Bundles of blue network cables plugged into a switch panel with small amber status lights",
      credit: { name: "Scott Rodgerson", url: "https://unsplash.com/photos/PSpf_XgOM5w" },
    },
    badge: "API Development & Integration",
    title: "APIs Built to Be Maintained, Not Just to Pass a Demo",
    highlight: "Not Just to Pass a Demo",
    description:
      "REST and GraphQL APIs, third-party integrations, and webhook infrastructure designed contract-first. Versioning, authentication, rate limiting, idempotency, and generated documentation — so the integration still works after both sides ship changes.",
    stats: [
      { value: "12+", label: "Systems integrated end to end" },
      { value: "5+", label: "Years building production APIs" },
      { value: "100%", label: "Endpoints documented from the contract" },
    ],
  },
  tooling: {
    label: "Built on API tooling that survives handover",
    items: [
      "Node.js",
      "TypeScript",
      "GraphQL",
      "OpenAPI",
      "PostgreSQL",
      "Redis",
      "Zod",
      "Docker",
      "Postman",
    ],
  },
  problem: {
    eyebrow: "Why integrations rot",
    title: "The Integration Worked on Monday. Nobody Changed Anything.",
    highlight: "Nobody Changed Anything.",
    intro:
      "Integrations rarely fail loudly. They drift: a field is renamed, a rate limit tightens, a webhook is retried, and the mismatch surfaces weeks later as bad data nobody can trace.",
    listTitle: "The problems we get called in to fix:",
    items: [
      {
        title: "No Contract, So Both Sides Guessed",
        copy: "The API was documented after it was built, from the implementation. Every consumer discovered the real shape by trial and error.",
      },
      {
        title: "Webhooks That Double-Process",
        copy: "No idempotency key, no dedupe. A provider retry creates a second order, a second charge, or a second email to the customer.",
      },
      {
        title: "Breaking Changes Shipped Without a Version",
        copy: "A field type changes and three consumers break at once, with no deprecation window and no way to roll back just that change.",
      },
      {
        title: "Auth and Rate Limiting Bolted On",
        copy: "Keys shared between environments, no scoping, no per-consumer limits — so one client's bad loop degrades the API for everyone.",
      },
      {
        title: "No Visibility When It Fails",
        copy: "No request logs, no correlation IDs, no replay. Debugging an integration issue means asking the other side to check their side.",
      },
    ],
    closing:
      "We design the contract first, generate types and documentation from it, make every write idempotent and every failure observable, and version the API so a change can ship without breaking whoever integrated last quarter.",
    image: `${IMG}/ai-integration.jpg`,
    imageAlt:
      "Engineer reviewing API request logs and integration traffic between systems",
    caption: "Contract first · idempotent writes · every request traceable",
    stats: [
      { value: "1", label: "Contract before any implementation" },
      { value: "100%", label: "Writes safe to retry" },
      { value: "0", label: "Undocumented endpoints shipped" },
    ],
  },
  offerings: {
    eyebrow: "What API work covers",
    title: "Design, Build, Integrate, and Keep It Running",
    highlight: "and Keep It Running",
    intro:
      "New APIs, integrations into someone else's, or repairing the one that is already causing incidents.",
    items: [
      {
        name: "API Design & Contract Definition",
        copy: "Resources, verbs, payload shapes, error taxonomy, pagination, and filtering agreed before implementation. The OpenAPI or GraphQL schema is written first and becomes the single source of truth that both types and docs are generated from.",
        bullets: [
          "OpenAPI 3.1 or GraphQL SDL first",
          "Consistent error taxonomy",
          "Pagination and filtering conventions",
          "Types and docs generated from the schema",
        ],
      },
      {
        name: "REST & GraphQL implementation",
        copy: "The API itself, typed end to end, with request validation at the boundary, structured errors, and handlers that stay thin because the business logic lives somewhere it can be tested.",
        bullets: [
          "Schema validation on every request",
          "Typed handlers and responses",
          "N+1-safe GraphQL resolvers",
          "Testable service layer",
        ],
      },
      {
        name: "Authentication & authorisation",
        copy: "API keys, OAuth 2.0, JWTs, or service-to-service auth, with scopes that actually restrict what a token can reach. Key rotation, per-environment separation, and revocation designed in from the start.",
        bullets: [
          "OAuth 2.0, JWT, and API-key flows",
          "Scoped permissions per consumer",
          "Rotation and revocation paths",
          "Per-environment key separation",
        ],
      },
      {
        name: "Third-party integrations",
        copy: "Connecting your product to the services your users already run — payments, CRM, ERP, messaging, shipping, or an internal system with a partial API — with the failure handling those vendors do not document.",
        bullets: [
          "Payments, CRM, ERP, and messaging",
          "Pagination and rate-limit handling",
          "Retry with backoff and circuit breaking",
          "Sandbox and production separation",
        ],
      },
      {
        name: "Webhook infrastructure",
        copy: "Both directions. Receiving: signature verification, idempotency, fast acknowledgement, and queued processing. Sending: retries with backoff, a delivery log, and a replay endpoint so a consumer's outage is recoverable.",
        bullets: [
          "Signature verification and replay protection",
          "Idempotent, queued processing",
          "Outbound retries with backoff",
          "Delivery log and manual replay",
        ],
      },
      {
        name: "Rate limiting, quotas & reliability",
        copy: "Per-consumer limits, burst handling, and quota accounting so one integration cannot degrade the service for others. Circuit breakers and timeouts on every outbound call, because someone else's slow API should not become your outage.",
        bullets: [
          "Per-key rate limits and quotas",
          "Circuit breakers and timeouts",
          "Graceful degradation paths",
          "Load-tested before launch",
        ],
      },
      {
        name: "Documentation, SDKs & monitoring",
        copy: "Generated reference docs, a real quickstart, example payloads, and optionally a typed client SDK. Plus request logging with correlation IDs, latency and error dashboards, and alerting on the metrics that predict an incident.",
        bullets: [
          "Generated reference and quickstart",
          "Typed client SDK where useful",
          "Correlation IDs on every request",
          "Latency, error, and quota dashboards",
        ],
      },
    ],
  },
  expertise: {
    eyebrow: "API expertise",
    title: "The Layers That Decide Whether an API Ages Well",
    highlight: "Whether an API Ages Well",
    intro:
      "Endpoints are the easy part. Contracts, idempotency, and observability are what make an API survive its second year.",
    groups: [
      {
        name: "Protocols & contracts",
        copy: "The agreement between systems, written down and machine-readable so both sides can generate against it.",
        chips: [
          "REST",
          "GraphQL",
          "OpenAPI 3.1",
          "JSON Schema",
          "Webhooks",
          "Server-Sent Events",
          "WebSockets",
          "gRPC",
        ],
      },
      {
        name: "Runtime & data",
        copy: "What runs the API and what it reads from, chosen so the hot paths stay fast under real query shapes.",
        chips: [
          "Node.js",
          "TypeScript",
          "Python",
          "PostgreSQL",
          "Prisma",
          "Redis",
          "Queues",
          "Zod validation",
        ],
      },
      {
        name: "Security & access control",
        copy: "Identity, scope, and abuse resistance — the parts that are expensive to add after a public launch.",
        chips: [
          "OAuth 2.0",
          "JWT",
          "API keys",
          "HMAC signatures",
          "Rate limiting",
          "CORS policy",
          "Secret management",
          "Audit logging",
        ],
      },
      {
        name: "Operations & testing",
        copy: "How you find out something is wrong before your integrator's customer does.",
        chips: [
          "Contract tests",
          "Playwright",
          "Vitest",
          "Postman collections",
          "OpenTelemetry",
          "Sentry",
          "Grafana",
          "Load testing",
        ],
      },
    ],
  },
  capabilities: {
    eyebrow: "What gets built",
    title: "The Pieces That Make an Integration Dependable",
    highlight: "an Integration Dependable",
    intro:
      "These are the components we build on almost every API engagement, and the ones missing from most of the integrations we are asked to repair.",
    items: [
      {
        title: "A Contract That Generates Everything Else",
        copy: "One schema, from which server types, client types, validation, and reference documentation are all generated. A field cannot exist in the implementation without existing in the contract, so the docs cannot drift.",
        bullets: [
          "Single source-of-truth schema",
          "Generated server and client types",
          "Generated reference docs",
          "CI check for contract drift",
        ],
        image: `${IMG}/genai-api-brain.jpg`,
        alt: "API contract schema generating types and documentation",
        caption: "Docs cannot drift from a generated contract",
      },
      {
        title: "Idempotent, Replayable Writes",
        copy: "Every write accepts an idempotency key and stores the result, so a retry after a timeout returns the original response instead of creating a duplicate. The single most common cause of double-charges and duplicate records, removed by design.",
        bullets: [
          "Idempotency keys on all writes",
          "Stored responses for safe retries",
          "Deduplication on inbound webhooks",
          "Replay tooling for recovery",
        ],
        image: `${IMG}/agent-tool-calling.jpg`,
        alt: "Idempotent API write handling with retry and deduplication",
        caption: "A retry returns the original result, not a duplicate",
      },
      {
        title: "Versioning and Deprecation Paths",
        copy: "Additive changes by default, explicit versions when a break is unavoidable, and deprecation headers with a real sunset window — so your consumers get notice rather than an incident.",
        bullets: [
          "Additive-first change policy",
          "Explicit versioning when needed",
          "Deprecation headers and sunset dates",
          "Consumer usage tracking per version",
        ],
        image: `${IMG}/deployment-infrastructure.jpg`,
        alt: "API versioning and deprecation strategy across releases",
        caption: "Notice, not an incident",
      },
      {
        title: "Observability Across the Boundary",
        copy: "Correlation IDs propagated through every hop, structured request logs, latency and error dashboards per endpoint and per consumer, and alerting on the leading indicators rather than the outage itself.",
        bullets: [
          "Correlation IDs end to end",
          "Per-endpoint and per-consumer metrics",
          "Structured, searchable request logs",
          "Alerting on error and latency budgets",
        ],
        image: `${IMG}/hero-detection-console.webp`,
        alt: "API observability dashboard showing latency, errors and traffic",
        caption: "Alert on the leading indicator, not the outage",
      },
      {
        title: "Integration Adapters That Isolate the Vendor",
        copy: "Third-party APIs wrapped behind an internal interface, so a provider change, a migration, or a second provider in a new region is a contained piece of work rather than a search-and-replace across the codebase.",
        bullets: [
          "Vendor logic behind one interface",
          "Swappable and multi-provider ready",
          "Recorded fixtures for tests",
          "Sandbox parity with production",
        ],
        image: `${IMG}/gen-ai-integration.jpg`,
        alt: "Integration adapter layer isolating third-party API providers",
        caption: "Swap a provider without touching the product code",
      },
    ],
  },
  midCta: {
    title: "Building an API, or Fixing One That Keeps Paging You?",
    copy: "Book a free 30-minute call. Bring the schema, the incident, or just the integration that keeps drifting, and you will get a concrete read on what is wrong and what it would take to make it dependable.",
    label: "Book a free API review",
  },
  workSlugs: [
    "odoo-integration-hub",
    "openai-workflow-automation",
    "digital-fte-dashboard",
    "task-automation-engine",
  ],
  work: {
    eyebrow: "Real integrations. Real systems.",
    title: "API and Integration Work We Have Shipped",
    highlight: "We Have Shipped",
    intro:
      "ERP hubs, workflow APIs, and the plumbing behind them. Problem, solution, and our role on every build.",
  },
  industries: {
    eyebrow: "Where these APIs run",
    title: "Same Discipline, Different Failure Modes",
    highlight: "Different Failure Modes",
    intro:
      "Contract, idempotency, and observability are constant. What changes is what a failure costs.",
    items: [
      {
        name: "Fintech & Payments",
        copy: "Where a duplicate write is a duplicate charge, and reconciliation is a legal requirement rather than a nice-to-have.",
        bullets: [
          "Idempotent transaction handling",
          "Reconciliation and ledger endpoints",
          "Strong auth and audit trails",
          "PCI-aware data handling",
        ],
        image: `${IMG}/nlp-semantic-analytics.jpg`,
        alt: "Payments API handling transactions and reconciliation",
      },
      {
        name: "ERP & enterprise systems",
        copy: "Integrating with Odoo, Oracle, and internal systems whose APIs are partial, slow, or documented only in someone's memory.",
        bullets: [
          "Odoo and Oracle integration",
          "Batch and delta sync strategies",
          "Legacy protocol adapters",
          "Reconciliation against the system of record",
        ],
        image: `${IMG}/enterprise-industries.jpg`,
        alt: "Enterprise ERP system integration architecture",
      },
      {
        name: "E-commerce & marketplaces",
        copy: "Catalogue, order, and inventory APIs where a race condition oversells stock and a webhook retry duplicates an order.",
        bullets: [
          "Catalogue and inventory endpoints",
          "Order webhooks with deduplication",
          "Multi-channel stock consistency",
          "Shipping and fulfilment providers",
        ],
        image: `${IMG}/commerce-order-api.jpg`,
        alt: "API console showing an order webhook payload beside a delivery log with idempotency keys",
      },
      {
        name: "SaaS platforms opening an API",
        copy: "Products exposing a public API for the first time, where documentation, keys, quotas, and versioning all have to exist on day one.",
        bullets: [
          "Public API design and quickstart",
          "Key issuance and scoped access",
          "Quota and plan-tier enforcement",
          "Versioning and deprecation policy",
        ],
        image: `${IMG}/ai-as-a-service.jpg`,
        alt: "SaaS platform launching a public developer API",
      },
      {
        name: "AI and data services",
        copy: "APIs that front models or pipelines, where latency varies, cost is per-token, and streaming responses are the norm.",
        bullets: [
          "Streaming and SSE responses",
          "Token cost accounting per consumer",
          "Timeout and fallback strategies",
          "Structured output validation",
        ],
        image: `${IMG}/gpt-integration-services.jpg`,
        alt: "AI service API streaming structured responses",
      },
    ],
  },
  process: {
    eyebrow: "How API work runs",
    title: "Contract First, Then Everything Generates From It",
    highlight: "Then Everything Generates From It",
    intro:
      "The order matters. Writing the contract last is what produces documentation nobody trusts.",
    steps: [
      {
        title: "Consumer Discovery",
        copy: "Who calls this API, what they are trying to do, and what their failure tolerance is. An internal API and a public one are different products.",
        outputs: ["Consumer list", "Use-case inventory", "SLA expectations"],
      },
      {
        title: "Contract Design",
        copy: "Resources, payloads, errors, pagination, and auth written as an OpenAPI or GraphQL schema and reviewed by whoever will consume it — before anything is implemented.",
        outputs: ["OpenAPI / SDL schema", "Error taxonomy", "Consumer sign-off"],
      },
      {
        title: "Mock & Validate",
        copy: "A mock server from the contract, so consumers can start integrating in parallel and design problems surface while they are still cheap to fix.",
        outputs: ["Mock endpoints", "Example payloads", "Early feedback"],
      },
      {
        title: "Implementation",
        copy: "Typed handlers, validation at the boundary, idempotent writes, and a service layer that can be tested without HTTP.",
        outputs: ["Typed implementation", "Unit and contract tests", "Seed data"],
      },
      {
        title: "Hardening",
        copy: "Auth scopes, rate limits, timeouts, circuit breakers, and load testing against realistic traffic shapes rather than a flat benchmark.",
        outputs: ["Rate-limit config", "Load test report", "Failure-mode notes"],
      },
      {
        title: "Documentation & Release",
        copy: "Generated reference, a quickstart that actually works when followed literally, a Postman collection, and optionally a typed SDK.",
        outputs: ["Reference docs", "Quickstart guide", "Postman / SDK"],
      },
      {
        title: "Monitor & Iterate",
        copy: "Dashboards per endpoint and consumer, alerting on error and latency budgets, and a versioning policy for the changes that come next.",
        outputs: ["Dashboards", "Alert rules", "Versioning policy"],
      },
    ],
  },
  why: {
    eyebrow: "Why work with us",
    title: "APIs Written for the Engineer Who Inherits Them",
    highlight: "the Engineer Who Inherits Them",
    intro:
      "An API is a promise to other developers. The measure is whether someone can integrate from the docs alone, without a call.",
    points: [
      {
        title: "Contract Before Implementation",
        copy: "The schema is written and reviewed first, so documentation is generated rather than remembered — and it cannot silently drift.",
      },
      {
        title: "Safe to Retry by Default",
        copy: "Idempotency keys, dedupe, and replay on every write path. Duplicate charges and duplicate records are a design failure, not bad luck.",
      },
      {
        title: "Observable Across the Boundary",
        copy: "Correlation IDs and structured logs mean an integration issue is debugged from your own dashboards instead of an email chain.",
      },
      {
        title: "Built for Handover",
        copy: "Conventional structure, generated docs, and a Postman collection. Your next engineer does not need us to explain it.",
      },
    ],
    stats: [
      { value: "12+", label: "Systems integrated end to end" },
      { value: "5+", label: "Years building production APIs" },
      { value: "100%", label: "Writes safe to retry" },
      { value: "0", label: "Undocumented endpoints shipped" },
    ],
  },
  bottomCta: {
    title: "Have an API to Build, or One That Keeps Breaking?",
    copy: "Send the schema, the incident report, or just a description of the two systems that will not stay in agreement. You will get a concrete read on the fix.",
    label: "Talk about your API",
  },
};

/* ═══════════════════════════════════════════════════════════════
   06 · Generative AI Development
   ═══════════════════════════════════════════════════════════════ */

const generativeAi: ServicePageContent = {
  slug: "generative-ai-development",
  scene: "orbit",
  hero: {
    photo: {
      src: "/services/heroes/generative-ai-development.webp",
      alt: "Abstract cloud of thin violet lines and dots twisting on a black background",
      credit: { name: "Max Petrunin", url: "https://unsplash.com/photos/KKx5r-w1dPo" },
    },
    badge: "Generative AI Development",
    title: "Generative AI Systems Built for Production, Not for the Demo",
    highlight: "Not for the Demo",
    description:
      "Custom LLM applications, RAG pipelines, copilots, and multi-agent workflows — designed against a written spec, evaluated on your own data, cost-modelled before launch, and shipped with the monitoring needed to keep them honest.",
    stats: [
      { value: "5+", label: "Years building production software" },
      { value: String(projectCount), label: "Projects shipped end to end" },
      { value: "100%", label: "Systems ship with an evaluation set" },
    ],
  },
  tooling: {
    label: "Built on the model and retrieval tooling teams actually run",
    items: [
      "OpenAI",
      "Anthropic Claude",
      "Google Gemini",
      "Llama",
      "LangGraph",
      "OpenAI Agents SDK",
      "Qdrant",
      "Pinecone",
      "Python",
    ],
  },
  problem: {
    eyebrow: "Why GenAI pilots stall",
    title: "The Demo Works. Production Is a Different Problem.",
    highlight: "Production Is a Different Problem.",
    intro:
      "Almost every stalled generative AI project we have looked at failed for the same handful of reasons, and none of them were about model quality.",
    listTitle: "The problems we get called in to fix:",
    items: [
      {
        title: "No Evaluation, So No Way to Tell If It Got Worse",
        copy: "Without a scored test set, every prompt change is a guess and every regression ships silently until a user complains.",
      },
      {
        title: "Answers That Cannot Be Traced to a Source",
        copy: "If the system cannot cite where a fact came from, nobody in a regulated or high-stakes workflow can act on it.",
      },
      {
        title: "Token Cost Nobody Modelled",
        copy: "A pilot costing cents per run becomes a serious line item once it touches real volume, and by then the architecture assumes it.",
      },
      {
        title: "Nothing Wired Into the Systems of Record",
        copy: "Output that lands in a chat window still leaves a human copying it into the CRM. The work was moved, not removed.",
      },
      {
        title: "No Boundary on What the Model May Do",
        copy: "Unscoped tool access and no approval gate. It works until the day it takes an action nobody wanted and nobody can undo.",
      },
    ],
    closing:
      "We build the opposite: a scored evaluation set before launch, citations on every retrieved answer, a token cost model, tool permissions scoped per action, and approval gates on anything irreversible — so the system can be trusted with real work rather than demoed to a board.",
    image: `${IMG}/genai-human-robot-desk.png`,
    imageAlt:
      "Team reviewing generative AI output alongside an AI assistant at a desk",
    caption: "Evaluated · cited · cost-modelled · gated on irreversible actions",
    stats: [
      { value: "1", label: "Evaluation set before launch" },
      { value: "100%", label: "Retrieved answers carry citations" },
      { value: "0", label: "Unscoped tool permissions" },
    ],
  },
  offerings: {
    eyebrow: "What generative AI work covers",
    title: "From Use-Case Selection to a System You Can Operate",
    highlight: "a System You Can Operate",
    intro:
      "Strategy, build, evaluation, and the operational layer. Every stage produces something you own.",
    items: [
      {
        name: "GenAI Strategy & Use-Case Selection",
        copy: "We find the one workflow where generative AI actually pays for itself, then write down what success looks like before anything is built. You get a scoped spec, a cost model, and an honest read on what the technology will not solve.",
        bullets: [
          "Workflow audit and use-case shortlist",
          "Build-vs-buy and model selection",
          "Written spec with acceptance criteria",
          "Where a rule beats a model, stated plainly",
        ],
      },
      {
        name: "Custom LLM applications",
        copy: "Purpose-built applications around a language model: structured extraction, drafting, summarisation, classification, or generation, with schemas, retries, and fallbacks so the output is something your code can rely on rather than parse hopefully.",
        bullets: [
          "Structured output with schema validation",
          "Prompt versioning and regression evals",
          "Graceful degradation to cheaper models",
          "Deterministic fallback paths",
        ],
      },
      {
        name: "RAG & retrieval systems",
        copy: "Your documents, tickets, and records made answerable. Chunking, embeddings, hybrid search, and re-ranking tuned against a real question set, with every answer carrying the citations that make it actionable.",
        bullets: [
          "Qdrant, Pinecone, or Weaviate pipelines",
          "Hybrid keyword and vector retrieval",
          "Re-ranking tuned on a real question set",
          "Citation-backed answers, no bare assertions",
        ],
      },
      {
        name: "Copilots & in-product assistants",
        copy: "Assistants that see the same context your user sees and can act on it: draft the reply, fill the form, run the query — with irreversible steps routed through an approval rather than assumed safe.",
        bullets: [
          "Context-aware, in-product surfaces",
          "Tool calling into your own APIs",
          "Approval gates on destructive actions",
          "Streaming responses with cancellation",
        ],
      },
      {
        name: "Multi-agent workflows",
        copy: "When one prompt is not enough: a planner that decomposes the job, specialists that own each step, and shared memory so context survives the handoff — on the OpenAI Agents SDK or LangGraph depending on how much control the workflow needs.",
        bullets: [
          "Planner plus specialist topology",
          "Persistent, checkpointed memory",
          "Per-agent tool permissions",
          "Deterministic fallback when an agent fails",
        ],
      },
      {
        name: "Evaluation & guardrails",
        copy: "The layer that separates a system you can operate from one you hope about: a scored test set, regression runs on every prompt change, output validation, refusal and injection handling, and PII controls.",
        bullets: [
          "Scored evaluation set from your data",
          "Regression runs in CI",
          "Prompt-injection and jailbreak testing",
          "PII redaction and retention policy",
        ],
      },
      {
        name: "Deployment, monitoring & cost control",
        copy: "Production deployment on your infrastructure or a managed platform, with per-feature token accounting, latency and quality dashboards, caching, and model routing so cost stays proportional to value.",
        bullets: [
          "Cloud, VPC, or on-prem deployment",
          "Per-feature token and cost dashboards",
          "Semantic caching and model routing",
          "Quality and latency monitoring",
        ],
      },
    ],
  },
  expertise: {
    eyebrow: "Generative AI expertise",
    title: "The Layers Where Accuracy Is Won or Lost",
    highlight: "Accuracy Is Won or Lost",
    intro:
      "We stay on mainstream, well-maintained tooling so the system is still supportable in three years, by someone who is not us.",
    groups: [
      {
        name: "Models & providers",
        copy: "Chosen per task rather than per preference — the cheap model handles the easy path, the strong one handles what actually needs it.",
        chips: [
          "OpenAI GPT",
          "Anthropic Claude",
          "Google Gemini",
          "Llama",
          "Mistral",
          "Embeddings",
          "Fine-tuning",
          "Model routing",
        ],
      },
      {
        name: "Orchestration & agents",
        copy: "How multi-step work is planned, checkpointed, and recovered when a step fails halfway.",
        chips: [
          "OpenAI Agents SDK",
          "LangGraph",
          "LangChain",
          "Tool calling",
          "MCP servers",
          "State checkpointing",
          "Human-in-the-loop",
        ],
      },
      {
        name: "Retrieval & data",
        copy: "Where answers come from. Retrieval quality, not model choice, is what most RAG systems are actually limited by.",
        chips: [
          "Qdrant",
          "Pinecone",
          "Weaviate",
          "pgvector",
          "Hybrid search",
          "Re-ranking",
          "Chunking strategies",
          "Document parsing",
        ],
      },
      {
        name: "Evaluation & operations",
        copy: "The instrumentation that tells you whether last week's prompt change made things better or quietly worse.",
        chips: [
          "Evaluation Harnesses",
          "Regression suites",
          "Tracing",
          "Token accounting",
          "Semantic caching",
          "Guardrails",
          "PII redaction",
          "Grafana",
        ],
      },
    ],
  },
  capabilities: {
    eyebrow: "What gets built",
    title: "Generative AI Systems People Actually Use Twice",
    highlight: "People Actually Use Twice",
    intro:
      "The difference between a system that gets adopted and one that gets demoed is usually in this list.",
    items: [
      {
        title: "Retrieval Over Your Own Knowledge",
        copy: "Documents, tickets, policies, and records turned into an answerable corpus. Hybrid retrieval and re-ranking tuned against real questions, with every answer citing the passage it came from so a reader can verify it in one click.",
        bullets: [
          "Ingestion and chunking per document type",
          "Hybrid keyword plus vector retrieval",
          "Re-ranking tuned on real questions",
          "Inline citations back to the source",
        ],
        image: `${IMG}/rag-development.jpg`,
        alt: "Retrieval augmented generation pipeline answering questions over internal documents",
        caption: "Every answer traceable to a passage",
      },
      {
        title: "Structured Extraction and Generation",
        copy: "Model output constrained to a schema your code can consume: extracted fields, classifications, or generated records that are validated before they are written anywhere, with low-confidence cases queued for review.",
        bullets: [
          "Schema-constrained output",
          "Validation before any write",
          "Confidence thresholds and review queues",
          "Retry and repair on malformed output",
        ],
        image: `${IMG}/hero-model-chip.jpg`,
        alt: "Large language model producing structured, schema-validated output",
        caption: "Validated before it is written anywhere",
      },
      {
        title: "In-Product Copilots",
        copy: "Assistants embedded where the work happens, with the same context and permissions as the user, streaming responses, and tool access scoped so it can draft anything but only execute what it is allowed to.",
        bullets: [
          "Shares the user's context and permissions",
          "Streaming with cancellation",
          "Scoped tool execution",
          "Approval gate on irreversible steps",
        ],
        image: `${IMG}/ai-copilot-agents.jpg`,
        alt: "AI copilot assisting a user inside a product interface",
        caption: "Drafts anything, executes only what it may",
      },
      {
        title: "Evaluation Harnesses",
        copy: "A scored test set built from your real cases, run on every prompt or model change, so quality is a number that moves rather than an opinion. Regressions are caught in CI instead of by a customer.",
        bullets: [
          "Test set built from your real cases",
          "Scored runs on every change",
          "CI gate on quality regression",
          "Per-case failure inspection",
        ],
        image: `${IMG}/agent-observability.jpg`,
        alt: "Evaluation dashboard scoring generative AI output quality over time",
        caption: "Quality as a number that moves",
      },
      {
        title: "Cost Control and Model Routing",
        copy: "Per-feature token accounting, semantic caching for repeated questions, and routing so simple requests never reach the expensive model. Cost becomes a dial you can turn rather than a bill you discover.",
        bullets: [
          "Per-feature token dashboards",
          "Semantic and exact-match caching",
          "Cheap-model-first routing",
          "Budget alerts and hard caps",
        ],
        image: `${IMG}/agent-roi.jpg`,
        alt: "Token cost and model routing dashboard for a generative AI system",
        caption: "Cost as a dial, not a surprise",
      },
    ],
  },
  midCta: {
    title: "Not Sure Whether Your Use Case Is Ready for a Model?",
    copy: "Most teams have a workflow in mind and no way to judge feasibility. Book a free 30-minute call: describe it, and you will get an honest read on what is technically possible with the data you already have, what it would cost per run, and whether a simpler approach wins.",
    label: "Book a free GenAI review",
  },
  workSlugs: [
    "ai-chatbot-builder",
    "customer-support-agent",
    "ai-chatbot-chainlit",
    "ai-recipe-generator",
  ],
  work: {
    eyebrow: "Real systems. Real data.",
    title: "Generative AI Work We Have Shipped",
    highlight: "We Have Shipped",
    intro:
      "Assistants, retrieval systems, and agent workflows running against real content. Problem, solution, and our role on each.",
  },
  industries: {
    eyebrow: "Where these systems run",
    title: "Same Architecture, Different Tolerance for a Wrong Answer",
    highlight: "Different Tolerance for a Wrong Answer",
    intro:
      "Retrieval, evaluation, and guardrails are constant. What changes is how much a mistake costs and who has to sign off.",
    items: [
      {
        name: "Customer Support & Service",
        copy: "Drafted replies grounded in your own knowledge base, with escalation on anything the system is not confident about.",
        bullets: [
          "Grounded, cited draft replies",
          "Intent classification and routing",
          "Escalation on low confidence",
          "Knowledge-base gap reporting",
        ],
        image: `${IMG}/case-study-support-copilot.jpg`,
        alt: "AI support copilot drafting grounded customer replies",
      },
      {
        name: "Finance & professional services",
        copy: "Document-heavy work where every generated statement needs a source, and retention rules are not optional.",
        bullets: [
          "Citation-required answers",
          "Document extraction and validation",
          "Retention and redaction policy",
          "Reviewer sign-off workflows",
        ],
        image: `${IMG}/case-study-finance.jpg`,
        alt: "Financial document analysis with generative AI and human review",
      },
      {
        name: "Healthcare & regulated sectors",
        copy: "Assistive rather than autonomous: summarisation and retrieval that speed a professional up without making the call for them.",
        bullets: [
          "Assistive, never autonomous decisions",
          "Full provenance on every claim",
          "PII handling and access control",
          "Auditable review history",
        ],
        image: `${IMG}/healthai.webp`,
        alt: "Healthcare professionals using AI assisted document summarisation",
      },
      {
        name: "Education & Training",
        copy: "Content generation, assessment support, and tutoring assistants grounded in an approved curriculum rather than the open internet.",
        bullets: [
          "Curriculum-grounded generation",
          "Assessment and feedback support",
          "Age-appropriate guardrails",
          "Instructor review and override",
        ],
        image: `${IMG}/eductionai.webp`,
        alt: "Education platform using generative AI for tutoring and content",
      },
      {
        name: "Marketing & content operations",
        copy: "Drafting at volume with brand rules enforced in the prompt and a human approving before anything is published.",
        bullets: [
          "Brand and tone constraints",
          "Bulk drafting with variants",
          "Fact-check and citation pass",
          "Human approval before publish",
        ],
        image: `${IMG}/case-study-marketing-content.jpg`,
        alt: "Marketing content generation workflow with human review",
      },
    ],
  },
  process: {
    eyebrow: "How GenAI builds run",
    title: "Evaluate Before You Scale, Cost It Before You Commit",
    highlight: "Cost It Before You Commit",
    intro:
      "The sequence is what keeps a pilot from becoming a sunk cost.",
    steps: [
      {
        title: "Use-Case Selection",
        copy: "We look at candidate workflows and pick the one with the clearest payback and the most tolerant failure mode. Some candidates get ruled out here, which is the point.",
        outputs: ["Use-case shortlist", "Payback estimate", "Feasibility read"],
      },
      {
        title: "Data & Feasibility Review",
        copy: "What data exists, what state it is in, and whether it can actually support the answers you want. Most RAG disappointments are data problems discovered late.",
        outputs: ["Data inventory", "Quality assessment", "Retrieval plan"],
      },
      {
        title: "Evaluation Set First",
        copy: "Before building the system, we write the questions and the expected answers. That set defines 'working' and becomes the regression suite.",
        outputs: ["Scored test set", "Acceptance thresholds", "Baseline scores"],
      },
      {
        title: "Prototype",
        copy: "A working slice against real data, scored on the evaluation set, so the first conversation about quality is about numbers rather than impressions.",
        outputs: ["Working prototype", "Eval scores", "Cost per run"],
      },
      {
        title: "Harden & Integrate",
        copy: "Guardrails, injection testing, PII handling, tool scoping, and integration into the systems where the output has to land.",
        outputs: ["Guardrail suite", "Integration wiring", "Security review"],
      },
      {
        title: "Deploy With Monitoring",
        copy: "Production deployment with tracing, token accounting, quality sampling, and alerting on cost and latency budgets.",
        outputs: ["Production deploy", "Cost dashboards", "Quality sampling"],
      },
      {
        title: "Tune & Extend",
        copy: "A tuning window against real traffic, then the next use case with the retrieval and evaluation infrastructure already in place.",
        outputs: ["Tuning report", "Updated eval set", "Next use-case plan"],
      },
    ],
  },
  why: {
    eyebrow: "Why work with us",
    title: "GenAI Systems That Keep Working After the Launch Post",
    highlight: "After the Launch Post",
    intro:
      "Anyone can produce an impressive demo now. The engineering is in everything that makes it dependable on the two-hundredth run.",
    points: [
      {
        title: "Evaluation Before Enthusiasm",
        copy: "A scored test set exists before the system does, so quality is measured rather than asserted and regressions are caught in CI.",
      },
      {
        title: "Cost Modelled Up Front",
        copy: "Token cost per run is estimated before architecture is committed, and instrumented per feature after launch.",
      },
      {
        title: "Grounded and Citable",
        copy: "Retrieved answers carry their sources. If a system cannot show its working, it will not be trusted with real decisions.",
      },
      {
        title: "Scoped Autonomy",
        copy: "Tool permissions per action and approval gates on anything irreversible. Autonomy is earned incrementally, not granted at launch.",
      },
    ],
    stats: [
      { value: String(projectCount), label: "Projects shipped end to end" },
      { value: "5+", label: "Years in production software" },
      { value: "100%", label: "Systems ship with an eval set" },
      { value: "0", label: "Unscoped tool permissions" },
    ],
  },
  bottomCta: {
    title: "Have a Workflow You Think a Model Could Take Over?",
    copy: "Describe it in a few lines. You will get an honest read on feasibility with the data you have, a rough cost per run, and whether a simpler approach would win.",
    label: "Talk about your GenAI build",
  },
};


/* ═══════════════════════════════════════════════════════════════
   07 · RAG Chatbot Development
   ═══════════════════════════════════════════════════════════════ */

const ragChatbot: ServicePageContent = {
  slug: "rag-chatbot-development",
  scene: "orbit",
  hero: {
    photo: {
      src: "/services/heroes/rag-chatbot-development.webp",
      alt: "Dim bookshelves packed with books, with warm orange light behind the shelves",
      credit: { name: "Pur Gon", url: "https://unsplash.com/photos/BGiy6QQ9WII" },
    },
    badge: "RAG Chatbot Development",
    title: "A chatbot that answers from your documents and shows its receipts",
    highlight: "shows its receipts",
    description:
      "Retrieval-augmented chatbots grounded in your own help centre, policies, product docs, and ticket history. Every answer carries the passage it came from, weak retrievals escalate instead of guessing, and quality is a score against a real question set rather than an impression from a demo.",
    stats: [
      { value: "100%", label: "Answers carry a source citation" },
      { value: "1", label: "Scored question set before launch" },
      { value: String(projectCount), label: "Projects shipped end to end" },
    ],
  },
  tooling: {
    label: "Built on the retrieval stack that survives a real corpus",
    items: [
      "OpenAI",
      "Anthropic Claude",
      "Qdrant",
      "pgvector",
      "Pinecone",
      "Hybrid search",
      "Re-ranking",
      "LangGraph",
      "Next.js",
    ],
  },
  problem: {
    eyebrow: "Why most company chatbots get switched off",
    title: "The problem was never the model. It was the retrieval.",
    highlight: "It was the retrieval.",
    intro:
      "Nearly every abandoned internal chatbot we have been asked to look at failed in one of these five ways, and none of them are fixed by switching to a better model.",
    listTitle: "What actually goes wrong:",
    items: [
      {
        title: "Confident answers with nothing behind them",
        copy: "Without retrieval grounding, the model fills the gap fluently. One wrong answer in a policy or pricing question is enough for a team to stop trusting the whole thing.",
      },
      {
        title: "Everything dumped into one index",
        copy: "A policy PDF, a ticket thread, and a product spec do not chunk the same way. One generic ingestion pass makes every source retrieve badly at once.",
      },
      {
        title: "No citations, so no way to verify",
        copy: "If a reader cannot open the passage an answer came from, they have to re-check it manually — which is the work the bot was supposed to remove.",
      },
      {
        title: "No evaluation set, so no idea if it regressed",
        copy: "Every prompt tweak is a guess. Quality drifts quietly until someone complains, and there is no number that says whether last week's change helped.",
      },
      {
        title: "It never says 'I don't know'",
        copy: "Without a confidence threshold and an escalation path, the bot answers everything, including the questions your content genuinely does not cover.",
      },
    ],
    closing:
      "We build the opposite: ingestion tuned per source type, hybrid retrieval with re-ranking, citations on every answer, a scored evaluation set written before the bot exists, and a confidence floor that escalates to a human rather than inventing an answer.",
    image: `${IMG}/rag-as-a-service.jpg`,
    imageAlt:
      "A retrieval pipeline turning company documents into citation-backed answers",
    caption: "Retrieved · re-ranked · cited · escalated when weak",
    stats: [
      { value: "1", label: "Evaluation set before launch" },
      { value: "100%", label: "Answers traceable to a passage" },
      { value: "0", label: "Answers generated without retrieval" },
    ],
  },
  offerings: {
    eyebrow: "What a RAG build covers",
    title: "From a pile of documents to an answerable knowledge base",
    highlight: "an answerable knowledge base",
    intro:
      "Ingestion, retrieval, the answer layer, and the operational instrumentation. Every stage produces something you own and can inspect.",
    items: [
      {
        name: "Content audit & ingestion",
        copy: "We start with what you actually have: help-centre articles, PDFs, wiki spaces, spreadsheets, and closed tickets. Each source type gets its own parsing and chunking strategy, because the wrong chunk boundary is the most common cause of a bad answer.",
        bullets: [
          "Per-source parsing and chunking",
          "Metadata and permission tagging",
          "Deduplication and staleness handling",
          "Scheduled re-indexing on content change",
        ],
      },
      {
        name: "Hybrid retrieval & re-ranking",
        copy: "Vector search alone misses exact identifiers; keyword search alone misses paraphrases. Both run, results merge, and a re-ranker orders them against the actual question before anything reaches the model.",
        bullets: [
          "Vector plus keyword retrieval",
          "Cross-encoder re-ranking",
          "Metadata filters and access scoping",
          "Tuned on your real question set",
        ],
      },
      {
        name: "Grounded answer layer",
        copy: "Generation constrained to the retrieved passages, with inline citations a reader can open in one click and a refusal path when the retrieved context does not support an answer.",
        bullets: [
          "Answers built only from retrieved context",
          "Inline, clickable source citations",
          "Refusal below a confidence floor",
          "Streaming responses with conversation memory",
        ],
      },
      {
        name: "Escalation & handoff",
        copy: "The bot's job includes knowing when to stop. Low-confidence questions route to a human with the transcript, the retrieved passages, and the intent already assembled rather than as a raw log.",
        bullets: [
          "Confidence-threshold escalation",
          "Handoff with context attached",
          "Ticket creation in your existing tool",
          "Explicit out-of-scope topic list",
        ],
      },
      {
        name: "Evaluation harness",
        copy: "A scored test set built from your real questions with expected answers, run on every prompt, model, or index change, so quality is a number that moves rather than a feeling someone reports.",
        bullets: [
          "Question set built from real traffic",
          "Retrieval and answer scored separately",
          "Regression runs before every deploy",
          "Per-case failure inspection",
        ],
      },
      {
        name: "Deployment surfaces",
        copy: "The same retrieval core, exposed wherever your users are: an embeddable web widget, an internal Slack or Teams bot, or a plain API your own frontend calls.",
        bullets: [
          "Embeddable widget for your site",
          "Slack / Teams internal assistant",
          "REST API for a custom UI",
          "Per-surface access control",
        ],
      },
    ],
  },
  expertise: {
    eyebrow: "The stack behind it",
    title: "Retrieval quality is the whole game",
    highlight: "the whole game",
    intro:
      "Model choice matters less than most teams expect. Almost every quality gap we have closed on a RAG system was closed in the retrieval layer.",
    groups: [
      {
        name: "Retrieval & indexing",
        copy: "Where answers come from, and the part that decides whether the system is useful or just fluent.",
        chips: [
          "Qdrant",
          "pgvector",
          "Pinecone",
          "Hybrid search",
          "Cross-encoder re-ranking",
          "Chunking strategies",
          "Metadata filtering",
        ],
      },
      {
        name: "Document processing",
        copy: "Turning messy real-world sources into passages that retrieve cleanly instead of splitting mid-table.",
        chips: [
          "PDF parsing",
          "HTML extraction",
          "Table handling",
          "OCR",
          "Notion / Confluence",
          "Ticket exports",
          "Incremental re-indexing",
        ],
      },
      {
        name: "Models & generation",
        copy: "Grounded generation with structured citations, streaming, and a cheaper model handling the easy cases.",
        chips: [
          "OpenAI",
          "Anthropic Claude",
          "Embeddings",
          "Prompt versioning",
          "Streaming",
          "Model routing",
          "Semantic caching",
        ],
      },
      {
        name: "Evaluation & operations",
        copy: "The instrumentation that tells you whether the index change you shipped on Tuesday made things better or quietly worse.",
        chips: [
          "Scored eval sets",
          "Retrieval recall metrics",
          "Regression suites",
          "Tracing",
          "Token accounting",
          "Knowledge-gap reports",
        ],
      },
    ],
  },
  capabilities: {
    eyebrow: "What gets built",
    title: "Chatbots people go back to a second time",
    highlight: "a second time",
    intro:
      "The gap between a bot that gets adopted and one that gets quietly ignored is almost entirely in this list.",
    items: [
      {
        title: "Citation-backed answers",
        copy: "Every response names the passage behind it, rendered as a link the reader can open. Verification takes one click, which is what makes the answer usable in a decision rather than a starting point for more checking.",
        bullets: [
          "Inline citations on every claim",
          "Click through to the exact passage",
          "Source freshness shown with the answer",
          "No claim generated outside retrieved context",
        ],
        image: `${IMG}/rag-citation-answers.jpg`,
        alt: "Chatbot answer displayed alongside the source passage it cited",
        caption: "One click from answer to source",
      },
      {
        title: "Retrieval tuned on real questions",
        copy: "Chunk size, overlap, hybrid weighting, and re-ranking are all tuned against a set of questions your users actually ask, not defaults copied from a tutorial.",
        bullets: [
          "Per-source chunking strategy",
          "Hybrid weighting tuned per corpus",
          "Recall measured, not assumed",
          "Re-ranker scored against real queries",
        ],
        image: `${IMG}/rag-retrieval-tuning.jpg`,
        alt: "Semantic search results being scored and re-ranked against real questions",
        caption: "Tuned against your questions, not defaults",
      },
      {
        title: "Knowing when to escalate",
        copy: "A confidence floor on retrieval quality, an explicit out-of-scope list, and a handoff that arrives with the transcript and retrieved context already attached instead of a raw chat log.",
        bullets: [
          "Confidence threshold on every answer",
          "Explicit out-of-scope topics",
          "Warm handoff with full context",
          "Ticket raised in your existing tool",
        ],
        image: `${IMG}/rag-escalation-handoff.jpg`,
        alt: "A support agent picking up an escalated conversation with full context",
        caption: "Escalates rather than improvises",
      },
      {
        title: "Knowledge-gap reporting",
        copy: "Questions the bot could not answer are logged and grouped, so the content team gets a ranked list of what to write next instead of guessing at documentation priorities.",
        bullets: [
          "Unanswered questions clustered by theme",
          "Ranked by frequency",
          "Retrieval misses separated from content gaps",
          "Weekly digest to the content owner",
        ],
        image: `${IMG}/rag-knowledge-gap-report.jpg`,
        alt: "Dashboard showing unanswered questions grouped into content gaps",
        caption: "The bot tells you what to document next",
      },
      {
        title: "Evaluation before every deploy",
        copy: "A scored question set runs in CI on every prompt, model, or index change. A regression fails the build rather than reaching a user, which is what lets you keep improving the system after launch.",
        bullets: [
          "Retrieval and answer scored separately",
          "CI gate on quality regression",
          "Baseline scores from the prototype onward",
          "Per-case diff between runs",
        ],
        image: `${IMG}/rag-evaluation-harness.jpg`,
        alt: "Evaluation run scoring chatbot answers against expected results",
        caption: "Quality as a number that moves",
      },
    ],
  },
  midCta: {
    title: "Not sure your content is good enough to build on?",
    copy: "That is the honest first question, and it is answerable in one call. Describe your corpus and the questions you want answered, and you will get a read on whether retrieval can support them, what would need writing first, and whether a simpler search page would win.",
    label: "Book a free RAG review",
  },
  workSlugs: [
    "physical-ai-robotics-book",
    "ai-chatbot-builder",
    "task-automation-engine",
    "digital-fte-dashboard",
  ],
  work: {
    eyebrow: "Real corpora. Real questions.",
    title: "Retrieval systems we have shipped",
    highlight: "we have shipped",
    intro:
      "Assistants running against real help centres, ticket histories, and product content. Problem, architecture, and our role on each.",
  },
  industries: {
    eyebrow: "Where these bots run",
    title: "Same pipeline, different cost of a wrong answer",
    highlight: "different cost of a wrong answer",
    intro:
      "Retrieval, citation, and escalation are constant. What changes is where the confidence floor sits and who has to sign off.",
    items: [
      {
        name: "Customer support",
        copy: "Deflecting the repeat questions with grounded, cited answers, and handing the rest over with context already assembled.",
        bullets: [
          "Grounded answers from your help centre",
          "Escalation with transcript attached",
          "Ticket deflection reporting",
          "Content gap feedback loop",
        ],
        image: `${IMG}/rag-industry-support.jpg`,
        alt: "Support assistant answering customer questions from a knowledge base",
      },
      {
        name: "Internal knowledge & onboarding",
        copy: "New hires asking the questions nobody wants to answer for the fortieth time, against the wiki and policy set that already exists.",
        bullets: [
          "Wiki, policy, and runbook retrieval",
          "Permission-aware answers",
          "Slack or Teams surface",
          "Stale-document flagging",
        ],
        image: `${IMG}/rag-industry-internal-knowledge.jpg`,
        alt: "Employees querying an internal knowledge assistant",
      },
      {
        name: "Finance & professional services",
        copy: "Document-heavy work where a generated statement without a source is worse than no answer at all.",
        bullets: [
          "Citation required on every answer",
          "Access scoping per document set",
          "Retention and redaction policy",
          "Reviewer sign-off before external use",
        ],
        image: `${IMG}/finances.jpeg`,
        alt: "Financial documents being queried with citation-backed retrieval",
      },
      {
        name: "Education & Training",
        copy: "Tutoring and study assistants grounded in an approved curriculum rather than whatever the model absorbed from the open internet.",
        bullets: [
          "Curriculum-grounded answers",
          "Source shown with every explanation",
          "Instructor override and review",
          "Age-appropriate guardrails",
        ],
        image: `${IMG}/rag-industry-education.jpg`,
        alt: "Students using a curriculum-grounded study assistant",
      },
      {
        name: "E-commerce & product",
        copy: "Pre-sales questions answered from the real spec sheet and returns policy, with pricing and stock pulled live rather than remembered.",
        bullets: [
          "Spec and policy retrieval",
          "Live pricing and stock lookups",
          "Cited returns and warranty answers",
          "Handoff to sales on intent",
        ],
        image: `${IMG}/rag-industry-ecommerce.jpg`,
        alt: "Shopper assistant answering product questions from real specifications",
      },
    ],
  },
  process: {
    eyebrow: "How a RAG build runs",
    title: "Write the test set before you write the bot",
    highlight: "before you write the bot",
    intro:
      "The order matters more than the tooling. Every step below exists to stop a quality problem being discovered by a customer.",
    steps: [
      {
        title: "Content audit",
        copy: "What exists, what state it is in, and which of your target questions it can honestly answer today. Some questions get ruled out here, which is the point.",
        outputs: ["Source inventory", "Coverage assessment", "Gap list"],
      },
      {
        title: "Question set",
        copy: "Real questions with expected answers, written down and agreed before anything is built. This becomes both the acceptance criteria and the regression suite.",
        outputs: ["Scored question set", "Acceptance thresholds", "Out-of-scope list"],
      },
      {
        title: "Ingestion & indexing",
        copy: "Per-source parsing and chunking, embeddings, metadata tagging, and a re-index schedule that matches how often the content changes.",
        outputs: ["Ingestion pipeline", "Index schema", "Re-index schedule"],
      },
      {
        title: "Retrieval tuning",
        copy: "Hybrid weighting, chunk size, and re-ranking tuned against the question set until retrieval recall stops improving.",
        outputs: ["Tuned retrieval config", "Recall scores", "Failure analysis"],
      },
      {
        title: "Answer layer & guardrails",
        copy: "Grounded generation with citations, the confidence floor, refusal behaviour, injection testing, and the escalation path.",
        outputs: ["Answer prompts", "Guardrail suite", "Escalation flow"],
      },
      {
        title: "Deploy with instrumentation",
        copy: "Production deployment on your chosen surfaces, with tracing, token accounting, and the knowledge-gap report wired up from day one.",
        outputs: ["Production deploy", "Tracing dashboards", "Gap reporting"],
      },
      {
        title: "Tune on real traffic",
        copy: "A tuning window against real questions, with the eval set extended by the cases production surfaces that nobody thought to write down.",
        outputs: ["Tuning report", "Extended eval set", "Content roadmap"],
      },
    ],
  },
  why: {
    eyebrow: "Why work with us",
    title: "A bot your team still trusts in month three",
    highlight: "still trusts in month three",
    intro:
      "Standing up a RAG demo takes an afternoon now. Keeping one accurate against a corpus that changes weekly is the actual engineering.",
    points: [
      {
        title: "Retrieval first, model second",
        copy: "Time goes into chunking, hybrid weighting, and re-ranking, because that is where the quality gap almost always is.",
      },
      {
        title: "Every answer is checkable",
        copy: "Citations are not a feature toggle. If a system cannot show its working, it will not be trusted with a real decision.",
      },
      {
        title: "Measured, not asserted",
        copy: "A scored question set exists before the bot does, and runs in CI afterwards, so regressions fail a build rather than a customer.",
      },
      {
        title: "It is allowed to refuse",
        copy: "A confidence floor and an explicit out-of-scope list, with escalation carrying full context. Silence beats a confident wrong answer.",
      },
    ],
    stats: [
      { value: String(projectCount), label: "Projects shipped end to end" },
      { value: "5+", label: "Years in production software" },
      { value: "100%", label: "Answers carry a citation" },
      { value: "1", label: "Eval set before any launch" },
    ],
  },
  bottomCta: {
    title: "Have a knowledge base your team keeps re-reading by hand?",
    copy: "Tell us what it contains and the questions people keep asking it. You will get an honest read on whether retrieval can answer them today, what content would need writing first, and roughly what the build looks like.",
    label: "Talk about your RAG chatbot",
  },
};

/* ═══════════════════════════════════════════════════════════════
   08 · Voice AI Agents
   ═══════════════════════════════════════════════════════════════ */

const voiceAgents: ServicePageContent = {
  slug: "voice-ai-agents",
  scene: "flow",
  hero: {
    photo: {
      src: "/services/heroes/voice-ai-agents.webp",
      alt: "Flowing purple waveform of thin parallel lines on a black background",
      credit: { name: "A Chosen Soul", url: "https://unsplash.com/photos/FnGZcsmeD2U" },
    },
    badge: "Voice AI Agents",
    title: "A voice agent that takes the call and finishes the job",
    highlight: "finishes the job",
    description:
      "Phone and in-app voice agents built on low-latency speech pipelines. They hold a real conversation, call your booking, CRM, and order systems to actually do the thing, and transfer to a human with the full context the moment the call goes outside their scope.",
    stats: [
      { value: "24/7", label: "Call coverage, no rota" },
      { value: "5+", label: "Years building production systems" },
      { value: "0", label: "Unscoped write permissions" },
    ],
  },
  tooling: {
    label: "Built on the realtime speech and telephony stack",
    items: [
      "OpenAI Realtime",
      "Deepgram",
      "ElevenLabs",
      "Twilio",
      "LiveKit",
      "Tool calling",
      "TypeScript",
      "Python",
      "Postgres",
    ],
  },
  problem: {
    eyebrow: "Why voice bots get hung up on",
    title: "Callers do not hate automation. They hate waiting for it.",
    highlight: "They hate waiting for it.",
    intro:
      "Every voice deployment that gets abandoned fails on the same handful of things, and four of the five are engineering problems rather than script problems.",
    listTitle: "What makes a caller press zero:",
    items: [
      {
        title: "Latency you can hear",
        copy: "A second and a half of silence after the caller stops talking reads as broken. Latency budget is an architecture decision, not something you tune at the end.",
      },
      {
        title: "It cannot be interrupted",
        copy: "Real conversations overlap. An agent that keeps reciting through an interruption feels like an IVR menu with a nicer voice.",
      },
      {
        title: "It talks but cannot act",
        copy: "Explaining the booking process is not booking. Without tool access into the real systems, the caller still ends up doing the work themselves.",
      },
      {
        title: "The handoff loses everything",
        copy: "Transferring to a human who has to ask for the name, the order number, and the reason again is worse than never having answered.",
      },
      {
        title: "No transcript, no accountability",
        copy: "Without recordings, transcripts, and per-call tracing, nobody can tell why a call went wrong or prove what the agent committed to.",
      },
    ],
    closing:
      "We build against the opposite constraints: a latency budget set before the architecture, barge-in support so the caller can interrupt, tool calling into the systems that make the call useful, warm transfer with the transcript attached, and per-call tracing from the first production call.",
    image: `${IMG}/voice-assistant-services.jpg`,
    imageAlt:
      "A voice AI agent handling a live customer call while acting on backend systems",
    caption: "Low latency · interruptible · acts · transfers warm",
    stats: [
      { value: "100%", label: "Calls transcribed and traced" },
      { value: "1", label: "Latency budget set before build" },
      { value: "0", label: "Blind transfers to a human" },
    ],
  },
  offerings: {
    eyebrow: "What a voice build covers",
    title: "From a call flow on paper to a number people can ring",
    highlight: "a number people can ring",
    intro:
      "The speech pipeline, the conversation design, the tool layer, and the handoff. Each stage produces something you can hear or inspect.",
    items: [
      {
        name: "Call-flow design & spec",
        copy: "Before anything is built we write down what the agent may say, what it may do, what it must never do, and the exact conditions that hand the call to a person. That document is what you approve.",
        bullets: [
          "Intent and outcome map per call type",
          "Explicit out-of-scope behaviour",
          "Escalation triggers written down",
          "Compliance and disclosure lines",
        ],
      },
      {
        name: "Realtime speech pipeline",
        copy: "Streaming speech-to-text, model, and speech-to-text-back wired for the shortest possible round trip, with barge-in so the caller can cut in mid-sentence and be heard.",
        bullets: [
          "Streaming speech-to-speech",
          "Barge-in and interruption handling",
          "Latency budget per hop",
          "Voice selection and prosody tuning",
        ],
      },
      {
        name: "Telephony integration",
        copy: "Inbound and outbound calling on your existing numbers or new ones, with routing rules that decide which call types the agent takes and which go straight to a person.",
        bullets: [
          "Inbound and outbound flows",
          "Number provisioning or BYO routing",
          "IVR replacement or front-door triage",
          "Voicemail and callback handling",
        ],
      },
      {
        name: "Tool calling into your systems",
        copy: "The part that makes the call worth taking: checking an order, booking a slot, updating a record, raising a ticket — through scoped, permissioned calls into your actual APIs.",
        bullets: [
          "Calendar and booking systems",
          "CRM and order lookups",
          "Ticket creation and updates",
          "Scoped permissions per action",
        ],
      },
      {
        name: "Human handoff",
        copy: "Warm transfer, not a cold one. The person picking up gets the transcript, the caller's intent, and whatever the agent already retrieved, so the caller never repeats themselves.",
        bullets: [
          "Warm transfer with context",
          "Screen-pop summary for the agent",
          "Confidence and sentiment triggers",
          "Fallback path when no human is free",
        ],
      },
      {
        name: "Recording, transcripts & analytics",
        copy: "Every call transcribed, traced, and summarised into your system of record, with the tooling to review a specific call and the aggregates to see where the flow keeps breaking.",
        bullets: [
          "Recordings and full transcripts",
          "After-call summaries written back",
          "Per-call tracing of every tool call",
          "Drop-off and escalation analytics",
        ],
      },
    ],
  },
  expertise: {
    eyebrow: "The stack behind it",
    title: "Voice is a latency problem wearing a conversation costume",
    highlight: "a latency problem",
    intro:
      "Most of the engineering in a good voice agent is not in the prompt. It is in the milliseconds, the interruptions, and what happens when a tool call is slow.",
    groups: [
      {
        name: "Speech & realtime",
        copy: "The pipeline that decides whether the agent feels like a conversation or a hold message.",
        chips: [
          "OpenAI Realtime",
          "Deepgram",
          "ElevenLabs",
          "Streaming STT / TTS",
          "Barge-in",
          "Voice activity detection",
          "Latency budgeting",
        ],
      },
      {
        name: "Telephony & Transport",
        copy: "Getting audio in and out reliably, on the numbers your customers already call.",
        chips: [
          "Twilio",
          "LiveKit",
          "SIP routing",
          "WebRTC",
          "Call recording",
          "Warm transfer",
          "DTMF fallback",
        ],
      },
      {
        name: "Conversation & tools",
        copy: "What the agent is allowed to say, allowed to do, and what happens when a backend call takes three seconds.",
        chips: [
          "Tool calling",
          "State machines",
          "Retrieval grounding",
          "Scoped permissions",
          "Confirmation gates",
          "Timeout and filler handling",
        ],
      },
      {
        name: "Operations & quality",
        copy: "The instrumentation that turns a live number into something you can actually improve week to week.",
        chips: [
          "Per-call tracing",
          "Transcript search",
          "Escalation analytics",
          "Latency dashboards",
          "Cost per call",
          "Regression call sets",
        ],
      },
    ],
  },
  capabilities: {
    eyebrow: "What gets built",
    title: "Voice agents callers do not try to escape",
    highlight: "do not try to escape",
    intro:
      "The difference between an agent people talk to and one they press zero through is almost entirely in this list.",
    items: [
      {
        title: "Natural, interruptible conversation",
        copy: "Streaming speech in both directions with barge-in, so a caller can cut in halfway through a sentence and be heard. The latency budget is set before the architecture, not tuned after the complaints.",
        bullets: [
          "Streaming speech-to-speech",
          "Interruptions handled mid-sentence",
          "Filler handling while tools run",
          "Voice and pacing tuned per brand",
        ],
        image: `${IMG}/genai-voice-assistant.jpg`,
        alt: "A caller in natural back-and-forth conversation with a voice agent",
        caption: "Interruptible, like an actual conversation",
      },
      {
        title: "Actions, not just answers",
        copy: "The agent books the slot, checks the order, updates the record, or raises the ticket through scoped calls into your real systems, with anything irreversible or financial behind an explicit confirmation.",
        bullets: [
          "Calendar, CRM, and order integrations",
          "Scoped permission per action",
          "Spoken confirmation before writes",
          "Graceful failure when a system is down",
        ],
        image: `${IMG}/voice-tool-actions.jpg`,
        alt: "Voice agent calling backend systems to complete a caller's request",
        caption: "It does the thing, not just describes it",
      },
      {
        title: "Warm handoff to a person",
        copy: "When the call goes outside scope, the human picks up with the transcript, the intent, and the records the agent already pulled. The caller never starts again from their name.",
        bullets: [
          "Transcript and summary on transfer",
          "Trigger on confidence or sentiment",
          "Screen-pop for the receiving agent",
          "Callback path when nobody is free",
        ],
        image: `${IMG}/voice-warm-handoff.jpg`,
        alt: "A human agent receiving a warm transfer with full call context",
        caption: "Nobody repeats themselves",
      },
      {
        title: "Grounded in your real content",
        copy: "Answers about policy, pricing, or products come from retrieval over your own documents rather than the model's memory, with the same confidence floor and refusal behaviour as a text assistant.",
        bullets: [
          "Retrieval over policy and product docs",
          "Refusal below a confidence floor",
          "Live lookups for price and stock",
          "No invented commitments on a call",
        ],
        image: `${IMG}/natural-language-processing-services.jpg`,
        alt: "Voice agent answering from a grounded company knowledge base",
        caption: "Grounded, not remembered",
      },
      {
        title: "Every call inspectable",
        copy: "Recording, transcript, and a trace of every tool call the agent made, plus an after-call summary written into your system of record so the next person has the history without listening to audio.",
        bullets: [
          "Recordings and searchable transcripts",
          "Tool-call trace per conversation",
          "After-call summary written back",
          "Escalation and drop-off analytics",
        ],
        image: `${IMG}/voice-call-analytics.jpg`,
        alt: "Call analytics dashboard showing transcripts, traces, and escalation rates",
        caption: "Auditable, call by call",
      },
    ],
  },
  midCta: {
    title: "Want to hear one before you commit to anything?",
    copy: "Voice is the one thing you cannot judge from a document. Describe the call type you have in mind and you will get an honest read on latency, what it can realistically handle, and where a human still has to sit in the loop.",
    label: "Book a free voice agent review",
  },
  workSlugs: [
    "customer-support-agent",
    "ai-chatbot-builder",
    "digital-fte-dashboard",
    "task-automation-engine",
  ],
  work: {
    eyebrow: "Conversational systems in production",
    title: "Agent work we have shipped",
    highlight: "we have shipped",
    intro:
      "Assistants and autonomous agents running against real queues, real tools, and real escalation paths. Problem, architecture, and our role on each.",
  },
  industries: {
    eyebrow: "Where voice agents earn their place",
    title: "Same pipeline, different thing at stake on the call",
    highlight: "different thing at stake",
    intro:
      "Latency, interruption handling, and warm transfer are constant. What changes is what the agent is allowed to commit to without a human.",
    items: [
      {
        name: "Appointments & scheduling",
        copy: "Booking, rescheduling, and reminder calls against a live calendar, with confirmation spoken back before anything is written.",
        bullets: [
          "Live calendar availability",
          "Reschedule and cancel flows",
          "Spoken confirmation before booking",
          "Outbound reminder calls",
        ],
        image: "/images/projects/zara-voice-agent.webp",
        alt: "Zara, the AI voice receptionist we built, booking appointments through a live Google Calendar integration",
      },
      {
        name: "Customer support & order status",
        copy: "The high-volume, low-complexity calls: where is my order, what is my balance, how do I return this — answered from live data.",
        bullets: [
          "Live order and account lookups",
          "Grounded policy answers",
          "Ticket creation on escalation",
          "Transfer with context attached",
        ],
        image: `${IMG}/case-study-support.jpg`,
        alt: "Voice support agent handling order status calls",
      },
      {
        name: "Healthcare & Clinics",
        copy: "Front-desk load — appointments, reminders, and intake — with clinical judgement kept firmly on the human side of the line.",
        bullets: [
          "Appointment and reminder handling",
          "Structured intake capture",
          "No clinical advice, by design",
          "Consent and disclosure lines",
        ],
        image: `${IMG}/voice-industry-healthcare.jpg`,
        alt: "Clinic front desk supported by a voice scheduling agent",
      },
      {
        name: "Real estate & property",
        copy: "Inbound enquiry qualification and viewing scheduling, so leads are captured at the hour they call rather than the next working morning.",
        bullets: [
          "Enquiry qualification",
          "Viewing scheduling",
          "Listing detail lookups",
          "Lead written into the CRM",
        ],
        image: `${IMG}/realestate.jpeg`,
        alt: "Property enquiry being qualified by a voice agent",
      },
      {
        name: "Logistics & field services",
        copy: "Delivery windows, dispatch confirmations, and status calls that currently occupy a coordinator's entire afternoon.",
        bullets: [
          "Delivery window confirmation",
          "Driver and dispatch check-ins",
          "Exception escalation to a coordinator",
          "Status written back to the system",
        ],
        image: `${IMG}/transportation-and-AI.webp`,
        alt: "Logistics coordination handled by an automated voice agent",
      },
    ],
  },
  process: {
    eyebrow: "How a voice build runs",
    title: "Hear it early, scope it hard, scale it last",
    highlight: "scope it hard",
    intro:
      "Voice is judged in the first ten seconds of a call, so a callable prototype comes before almost everything else.",
    steps: [
      {
        title: "Call-flow spec",
        copy: "The call types, what the agent may commit to, what it must refuse, and the exact escalation triggers. Some call types are ruled out here deliberately.",
        outputs: ["Call-flow document", "Scope boundaries", "Escalation triggers"],
      },
      {
        title: "Callable prototype",
        copy: "A test number you can ring within the first weeks, so latency, voice, and interruption behaviour are judged by ear rather than described in a document.",
        outputs: ["Test number", "Latency measurements", "Voice selection"],
      },
      {
        title: "Tool integration",
        copy: "Wiring the agent into the calendar, CRM, or order systems that make the call useful, with permissions scoped per action and confirmation on writes.",
        outputs: ["Integration wiring", "Permission scopes", "Failure behaviour"],
      },
      {
        title: "Handoff & guardrails",
        copy: "Warm transfer, screen-pop context, refusal paths, disclosure lines, and the behaviour when a backend call times out mid-sentence.",
        outputs: ["Transfer flow", "Guardrail suite", "Timeout handling"],
      },
      {
        title: "Call-set testing",
        copy: "A fixed set of scripted and adversarial calls run against the agent before launch, so regressions are caught by a test rather than a customer.",
        outputs: ["Regression call set", "Scored results", "Failure analysis"],
      },
      {
        title: "Launch on real numbers",
        copy: "Production routing with recording, transcripts, tracing, and cost-per-call dashboards live from the first call.",
        outputs: ["Production routing", "Call analytics", "Cost dashboards"],
      },
      {
        title: "Tune, then scale volume",
        copy: "A tuning window on real traffic before routing more call types to the agent, with the escalation log driving what gets fixed next.",
        outputs: ["Tuning report", "Updated call set", "Volume rollout plan"],
      },
    ],
  },
  why: {
    eyebrow: "Why work with us",
    title: "Voice agents that survive contact with real callers",
    highlight: "real callers",
    intro:
      "Demos are recorded in a quiet room by someone who knows the script. Production is an impatient caller on a bad line who interrupts.",
    points: [
      {
        title: "Latency is a design constraint",
        copy: "A per-hop latency budget is set before the architecture, because you cannot retrofit responsiveness onto a pipeline built without it.",
      },
      {
        title: "It has to be able to act",
        copy: "Tool calling into your real systems, scoped per action, with confirmation on anything irreversible. An agent that only talks moves the work rather than removing it.",
      },
      {
        title: "The handoff carries context",
        copy: "Warm transfer with transcript and intent attached. Making a caller repeat themselves is the fastest way to lose the goodwill the agent just earned.",
      },
      {
        title: "Every call is inspectable",
        copy: "Recording, transcript, and a trace of every tool call, so a bad call can be explained rather than argued about.",
      },
    ],
    stats: [
      { value: String(projectCount), label: "Projects shipped end to end" },
      { value: "5+", label: "Years in production software" },
      { value: "100%", label: "Calls traced and transcribed" },
      { value: "0", label: "Blind transfers by design" },
    ],
  },
  bottomCta: {
    title: "Have a phone line eating hours that nobody enjoys?",
    copy: "Tell us what the calls are and what a good outcome looks like. You will get an honest read on which call types a voice agent can take today, which ones it should not, and what the build looks like.",
    label: "Talk about your voice agent",
  },
};

export const servicePages: ServicePageContent[] = [
  nextjsSaas,
  customAgents,
  cmsEcommerce,
  consultingMvp,
  apiDevelopment,
  generativeAi,
  ragChatbot,
  voiceAgents,
];

export function getServicePage(slug: string): ServicePageContent | undefined {
  return servicePages.find((p) => p.slug === slug);
}
