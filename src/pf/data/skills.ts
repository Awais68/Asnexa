// ─────────────────────────────────────────────────────────────
// Skills page content.
//
// Rule for this file: every entry names something that has actually shipped
// in work on this site. `use` says what the tool is for in practice, with no
// proficiency percentages, no skill bars, no invented benchmarks.
//
// `icon` keys resolve through src/lib/skill-icons.tsx; `color` is the brand
// colour used for the icon tile.
// ─────────────────────────────────────────────────────────────

export type StackItem = {
  name: string;
  icon: string;
  color: string;
  use: string;
};

export type StackGroup = {
  id: string;
  label: string;
  title: string;
  copy: string;
  items: StackItem[];
};

export const skillsHero = {
  eyebrow: "Skills & stack",
  title: "The stack behind everything shipped on this site",
  description:
    "Not a list of everything I have ever opened. These are the tools I reach for on real work, grouped by the job they do, with a line on each saying what I actually use it for.",
  ctaPrimary: "Talk through your stack",
  ctaSecondary: "See it applied",
};

export const stackGroups: StackGroup[] = [
  {
    id: "agents",
    label: "Agents & AI",
    title: "Agent runtimes, models, and retrieval",
    copy: "Where most of my current work sits. Agents that own a task end to end, retrieval that keeps answers grounded, and the plumbing that lets a model touch a real system safely.",
    items: [
      {
        name: "OpenAI Agents SDK",
        icon: "Sparkles",
        color: "#A259FF",
        use: "Primary runtime for tool-calling agents with typed handoffs.",
      },
      {
        name: "LangGraph",
        icon: "Workflow",
        color: "#7c6cff",
        use: "Stateful multi-step graphs when a run needs branching and resume.",
      },
      {
        name: "LangChain",
        icon: "SiLangchain",
        color: "#2AC28F",
        use: "Retrieval chains, document loaders, and prompt composition.",
      },
      {
        name: "Anthropic Claude",
        icon: "SiAnthropic",
        color: "#D97757",
        use: "Long-context reasoning and instruction-heavy agent steps.",
      },
      {
        name: "MCP",
        icon: "Plug",
        color: "#4a90ff",
        use: "Standard tool interface so agents share one integration layer.",
      },
      {
        name: "RAG + pgvector",
        icon: "Binary",
        color: "#3ddc97",
        use: "Grounded answers over private docs, with citations back to source.",
      },
      {
        name: "Hugging Face",
        icon: "SiHuggingface",
        color: "#FFD21E",
        use: "Embedding and open-weight models when a task does not need a frontier model.",
      },
      {
        name: "Ollama",
        icon: "SiOllama",
        color: "#d4d4d8",
        use: "Local model runs for evaluation and offline-first prototypes.",
      },
      {
        name: "Chainlit",
        icon: "MessageSquareCode",
        color: "#F80061",
        use: "Fast conversational front end for agent prototypes under review.",
      },
      {
        name: "n8n",
        icon: "SiN8N",
        color: "#EA4B71",
        use: "Event triggers and glue around agents where code is overkill.",
      },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    title: "Interfaces people actually work in",
    copy: "Product surfaces, dashboards, and marketing sites. Typed end to end, accessible by default, and fast on the first paint rather than after hydration.",
    items: [
      {
        name: "Next.js",
        icon: "SiNextdotjs",
        color: "#d4d4d8",
        use: "App Router, server components, and the render strategy per route.",
      },
      {
        name: "React",
        icon: "SiReact",
        color: "#61DAFB",
        use: "Component architecture and state boundaries in every build.",
      },
      {
        name: "TypeScript",
        icon: "SiTypescript",
        color: "#3178C6",
        use: "Strict mode everywhere. Types are the contract between layers.",
      },
      {
        name: "Tailwind CSS",
        icon: "SiTailwindcss",
        color: "#06B6D4",
        use: "Design tokens in CSS variables, utilities for everything else.",
      },
      {
        name: "shadcn/ui",
        icon: "SiShadcnui",
        color: "#d4d4d8",
        use: "Owned, editable primitives instead of a locked component library.",
      },
      {
        name: "Framer Motion",
        icon: "SiFramer",
        color: "#0055FF",
        use: "Component-level transitions and layout animation.",
      },
      {
        name: "GSAP + ScrollTrigger",
        icon: "SiGreensock",
        color: "#88CE02",
        use: "Scroll-driven sequences that survive resize and reduced-motion.",
      },
      {
        name: "three.js",
        icon: "SiThreedotjs",
        color: "#d4d4d8",
        use: "WebGL scenes, gated behind visibility and motion preferences.",
      },
      {
        name: "React Three Fiber",
        icon: "SiWebgl",
        color: "#990000",
        use: "Declarative three.js inside the React tree, with drei helpers.",
      },
      {
        name: "TanStack Query",
        icon: "SiReactquery",
        color: "#FF4154",
        use: "Server-state caching, retries, and background refresh.",
      },
    ],
  },
  {
    id: "backend",
    label: "Backend & APIs",
    title: "The services underneath",
    copy: "Typed APIs, background work, and integrations. Every endpoint validated at the boundary so bad input fails loudly instead of half-writing a record.",
    items: [
      {
        name: "Node.js",
        icon: "SiNodedotjs",
        color: "#5FA04E",
        use: "Default runtime for API services and long-running workers.",
      },
      {
        name: "Express",
        icon: "SiExpress",
        color: "#a1a1aa",
        use: "REST services and middleware for auth, logging, and rate limits.",
      },
      {
        name: "Python",
        icon: "SiPython",
        color: "#3776AB",
        use: "Agent logic, data processing, and anything ML-adjacent.",
      },
      {
        name: "FastAPI",
        icon: "SiFastapi",
        color: "#009688",
        use: "Typed Python services with generated OpenAPI docs.",
      },
      {
        name: "Pydantic",
        icon: "SiPydantic",
        color: "#E92063",
        use: "Schema validation for model output and service payloads.",
      },
      {
        name: "Zod",
        icon: "SiZod",
        color: "#3068B7",
        use: "Runtime validation shared between client and server in TS.",
      },
      {
        name: "tRPC",
        icon: "SiTrpc",
        color: "#2596BE",
        use: "End-to-end typed calls when client and server ship together.",
      },
      {
        name: "GraphQL",
        icon: "SiGraphql",
        color: "#E10098",
        use: "Where consumers need to shape their own queries.",
      },
      {
        name: "REST + OpenAPI",
        icon: "SiSwagger",
        color: "#85EA2D",
        use: "Documented contracts for anything a third party will call.",
      },
      {
        name: "Odoo",
        icon: "SiOdoo",
        color: "#9B59B6",
        use: "ERP integration work, syncing operational data both ways.",
      },
    ],
  },
  {
    id: "data",
    label: "Data & storage",
    title: "Where state lives",
    copy: "Relational by default, with a vector store beside it when retrieval is part of the product. Migrations are versioned; nothing gets changed by hand in production.",
    items: [
      {
        name: "PostgreSQL",
        icon: "SiPostgresql",
        color: "#4169E1",
        use: "Primary database: relational schema, constraints, migrations.",
      },
      {
        name: "Prisma",
        icon: "SiPrisma",
        color: "#5A67D8",
        use: "Typed data access and migration history in TypeScript projects.",
      },
      {
        name: "Drizzle ORM",
        icon: "SiDrizzle",
        color: "#C5F74F",
        use: "Lighter typed SQL where the query shape matters more than the ORM.",
      },
      {
        name: "MongoDB",
        icon: "SiMongodb",
        color: "#47A248",
        use: "Document storage for irregular or fast-moving shapes.",
      },
      {
        name: "Redis",
        icon: "SiRedis",
        color: "#FF4438",
        use: "Caching, queues, rate limiting, and short-lived agent state.",
      },
      {
        name: "Supabase",
        icon: "SiSupabase",
        color: "#3FCF8E",
        use: "Postgres with auth and storage when a build needs to move fast.",
      },
      {
        name: "Neon",
        icon: "SiNeon",
        color: "#00E599",
        use: "Serverless Postgres with branch-per-preview databases.",
      },
      {
        name: "Firebase",
        icon: "SiFirebase",
        color: "#FFCA28",
        use: "Realtime sync and auth on client-heavy apps.",
      },
    ],
  },
  {
    id: "infra",
    label: "Infra & delivery",
    title: "Getting it live and keeping it there",
    copy: "Containerised, deployed from CI, and reversible. If a release cannot be rolled back in a minute, it is not finished.",
    items: [
      {
        name: "Docker",
        icon: "SiDocker",
        color: "#2496ED",
        use: "Same image in dev, CI, and production, with no environment drift.",
      },
      {
        name: "Kubernetes",
        icon: "SiKubernetes",
        color: "#326CE5",
        use: "Orchestration where workloads need to scale independently.",
      },
      {
        name: "GitHub Actions",
        icon: "SiGithubactions",
        color: "#2088FF",
        use: "Typecheck, lint, test, and deploy on every push.",
      },
      {
        name: "Vercel",
        icon: "SiVercel",
        color: "#d4d4d8",
        use: "Next.js hosting with preview deploys per branch.",
      },
      {
        name: "Railway",
        icon: "SiRailway",
        color: "#a1a1aa",
        use: "Backend services and databases for smaller deployments.",
      },
      {
        name: "Render",
        icon: "SiRender",
        color: "#46E3B7",
        use: "Long-running Node and Python services with managed TLS.",
      },
      {
        name: "Cloudflare",
        icon: "SiCloudflare",
        color: "#F38020",
        use: "DNS, caching, and edge protection in front of origins.",
      },
      {
        name: "Nginx",
        icon: "SiNginx",
        color: "#009639",
        use: "Reverse proxy, TLS termination, and routing on self-hosted boxes.",
      },
      {
        name: "Linux",
        icon: "SiLinux",
        color: "#d4d4d8",
        use: "Day-to-day environment and where the servers actually run.",
      },
    ],
  },
  {
    id: "ops",
    label: "Quality & observability",
    title: "Knowing it works after handover",
    copy: "The part most portfolios skip. Tests that gate the deploy, dashboards that show the system's real state, and errors that reach me before a client notices.",
    items: [
      {
        name: "Grafana",
        icon: "SiGrafana",
        color: "#F46800",
        use: "Dashboards for latency, throughput, and agent run outcomes.",
      },
      {
        name: "Prometheus",
        icon: "SiPrometheus",
        color: "#E6522C",
        use: "Metric collection and alert rules behind those dashboards.",
      },
      {
        name: "Sentry",
        icon: "SiSentry",
        color: "#8B7BD8",
        use: "Error tracking with release tagging, front end and back.",
      },
      {
        name: "Vitest",
        icon: "SiVitest",
        color: "#6E9F18",
        use: "Unit and integration tests wired into CI.",
      },
      {
        name: "Playwright",
        icon: "TestTube2",
        color: "#45BA4B",
        use: "End-to-end runs on the flows that must never break.",
      },
      {
        name: "Cypress",
        icon: "SiCypress",
        color: "#69D3A7",
        use: "Component and browser tests on existing suites.",
      },
      {
        name: "ESLint + Prettier",
        icon: "SiEslint",
        color: "#4B32C3",
        use: "One style, enforced by the pipeline instead of by review.",
      },
      {
        name: "Git",
        icon: "SiGit",
        color: "#F05032",
        use: "Trunk-based branches, reviewable commits, tagged releases.",
      },
      {
        name: "Postman",
        icon: "SiPostman",
        color: "#FF6C37",
        use: "Contract checks and shared collections for API handover.",
      },
    ],
  },
];

/** Stack combinations, each tied to something already published on this site. */
export const stackInPractice = [
  {
    title: "An agent that runs a business process",
    copy: "Agent runtime, a typed tool layer over the client's systems, Postgres for state, and a dashboard the operations team reads every morning.",
    stack: ["OpenAI Agents SDK", "TypeScript", "PostgreSQL", "Next.js", "Grafana"],
    caseSlug: "digital-fte-dashboard",
    caseLabel: "Digital FTE dashboard",
  },
  {
    title: "A workflow engine that replaces manual chasing",
    copy: "Event triggers, retries with backoff, and an audit log, so a failed run is a visible incident rather than silent data loss.",
    stack: ["Node.js", "n8n", "Redis", "Postgres", "GitHub Actions"],
    caseSlug: "task-automation-engine",
    caseLabel: "Task automation engine",
  },
  {
    title: "Two systems that had to agree",
    copy: "An integration layer between an ERP and the tools around it, with schema validation at the boundary and reconciliation when they drift.",
    stack: ["Odoo", "Python", "FastAPI", "PostgreSQL", "Docker"],
    caseSlug: "odoo-integration-hub",
    caseLabel: "Odoo integration hub",
  },
];

/** Honest boundaries. Cheaper to say here than three calls in. */
export const stackBoundaries = [
  {
    title: "Native mobile",
    copy: "I build web and React Native. A true Swift or Kotlin app belongs with a native specialist.",
  },
  {
    title: "Model training from scratch",
    copy: "I fine-tune and I build on top of existing models. Training a foundation model is not the same discipline.",
  },
  {
    title: "Brand and visual identity",
    copy: "I can design a product surface. Logo, brand system, and campaign work should go to a designer.",
  },
  {
    title: "Long-term staff augmentation",
    copy: "Engagements are scoped around an outcome. If you need a full-time seat filled, a hire is the better answer.",
  },
];
