// ─────────────────────────────────────────────────────────────
// Content for /services/generative-ai-development.
// Everything here is factual: no invented client names, no
// invented metrics. Numbers come from `profile.stats` and the
// real case studies in site.ts.
// ─────────────────────────────────────────────────────────────

import { projectCount } from "./projects.ts";

export const genaiHero = {
  eyebrow: "Generative AI Development",
  title: "Generative AI systems built for production, not for the demo",
  description:
    "Custom LLM applications, RAG pipelines, copilots, and multi-agent workflows, designed against a written spec, evaluated on your own data, and shipped with the monitoring needed to keep them honest.",
  image: "/agentic-ai/hero-content-generation.jpg",
  imageAlt:
    "Generative AI workspace producing text, images, and structured output from a single prompt",
  stats: [
    { value: "5+", label: "Years building production software" },
    { value: String(projectCount), label: "Projects shipped end to end" },
    { value: "100%", label: "Engagements start with a written spec" },
  ],
};

/** Model families I build on, grouped by what they are actually used for. */
export const genaiModels = [
  { name: "OpenAI", note: "GPT family, embeddings, Agents SDK" },
  { name: "Anthropic", note: "Claude for long-context reasoning" },
  { name: "Google", note: "Gemini for multimodal input" },
  { name: "Meta Llama", note: "Open weights for private deployment" },
  { name: "Mistral", note: "Small, fast models for cheap paths" },
  { name: "Qdrant", note: "Vector store behind retrieval" },
];

export const genaiChallenges = {
  eyebrow: "Why most GenAI pilots stall",
  title: "The demo works. Production is a different problem.",
  description:
    "Almost every stalled generative AI project we have looked at failed for the same handful of reasons, and none of them are about model quality.",
  image: "/agentic-ai/genai-human-robot-desk.png",
  imageAlt:
    "Team reviewing generative AI output next to a humanoid assistant at a desk",
  items: [
    {
      title: "No evaluation, so no way to tell if it got worse",
      copy: "Without a scored test set, every prompt change is a guess and every regression ships silently.",
    },
    {
      title: "Answers that cannot be traced to a source",
      copy: "If the system cannot cite where a fact came from, nobody in a regulated workflow can act on it.",
    },
    {
      title: "Token cost nobody modelled",
      copy: "A pilot that costs cents per run turns into a line item once it touches real volume.",
    },
    {
      title: "Nothing wired into the systems of record",
      copy: "Output that lands in a chat window still leaves a human copying it into the CRM.",
    },
  ],
};

/** Alternating numbered blocks: the core of the page. */
export const genaiServices = [
  {
    title: "GenAI strategy & use-case selection",
    copy: "We start by finding the one workflow where generative AI actually pays for itself, then write down what success looks like before anything is built. You get a scoped spec, a cost model, and an honest read on what the technology will not solve.",
    bullets: [
      "Workflow audit and use-case shortlist",
      "Build-vs-buy and model selection call",
      "Written spec with acceptance criteria",
    ],
    image: "/agentic-ai/gen-ai-consulting-strategy.jpg",
    alt: "Strategy session mapping generative AI use cases against business workflows",
  },
  {
    title: "Custom LLM applications",
    copy: "Purpose-built applications around a language model: structured extraction, drafting, summarisation, classification, or generation, with schemas, retries, and fallbacks so the output is something your code can rely on.",
    bullets: [
      "Structured output with schema validation",
      "Prompt versioning and regression evals",
      "Graceful degradation to cheaper models",
    ],
    image: "/agentic-ai/custom-llm-development.jpg",
    alt: "Custom large language model application being developed and tested",
  },
  {
    title: "RAG & retrieval systems",
    copy: "Your documents, tickets, and records made answerable. Chunking, embeddings, hybrid search, and re-ranking tuned against a real question set, with every answer carrying its citations.",
    bullets: [
      "Qdrant / Pinecone / Weaviate pipelines",
      "Hybrid keyword + vector retrieval",
      "Citation-backed answers, no bare assertions",
    ],
    image: "/agentic-ai/rag-development.jpg",
    alt: "Retrieval augmented generation pipeline searching an internal document set",
  },
  {
    title: "Copilots & assistants",
    copy: "In-product copilots that see the same context your user sees and can act on it: draft the reply, fill the form, run the query, with the irreversible steps routed through an approval.",
    bullets: [
      "Context-aware, in-product surfaces",
      "Tool calling into your own APIs",
      "Approval gates on anything destructive",
    ],
    image: "/agentic-ai/ai-copilot-agents.jpg",
    alt: "AI copilot assisting a user inside a product interface",
  },
  {
    title: "Multi-agent workflows",
    copy: "When one prompt is not enough: a planner that decomposes the job, specialists that own each step, and shared memory so context survives the handoff. Built on the OpenAI Agents SDK or LangGraph depending on how much control the workflow needs.",
    bullets: [
      "Planner + specialist agent topology",
      "Persistent memory across steps",
      "Deterministic fallbacks when an agent fails",
    ],
    image: "/agentic-ai/multi-agent-orchestration.jpg",
    alt: "Multiple AI agents coordinating steps of a longer workflow",
  },
  {
    title: "Integration into what you already run",
    copy: "The model is the easy part. The work is wiring it into Odoo, Oracle, your CRM, your ticketing system, and your auth, so generated output lands where the work actually happens.",
    bullets: [
      "REST, webhooks, and queue-backed jobs",
      "ERP and CRM write-backs",
      "Rate limiting, retries, and idempotency",
    ],
    image: "/agentic-ai/gen-ai-integration.jpg",
    alt: "Generative AI service integrated with existing enterprise systems",
  },
  {
    title: "GenAI product & app development",
    copy: "Full products, not features: Next.js front end, Python or TypeScript services, streaming responses, auth, billing, and an admin surface, deployed and documented so your team can run it.",
    bullets: [
      "Next.js + TypeScript product surface",
      "Streaming UX with cancellation and retries",
      "Admin tooling and handover docs",
    ],
    image: "/agentic-ai/gen-ai-app-development.jpg",
    alt: "Generative AI application being built as a full product experience",
  },
];

export const genaiUseCases = [
  {
    title: "Support answering",
    copy: "Draft replies grounded in your own help centre and past tickets, with citations for the agent to check.",
  },
  {
    title: "Document processing",
    copy: "Contracts, invoices, and forms turned into structured records your systems can query.",
  },
  {
    title: "Internal knowledge search",
    copy: "One search box over wikis, drives, and tickets that answers instead of returning ten links.",
  },
  {
    title: "Content operations",
    copy: "First drafts at volume, whether product copy, summaries, or translations, in your own voice and format.",
  },
  {
    title: "Sales & CRM assist",
    copy: "Call summaries, follow-up drafts, and CRM fields filled from the conversation instead of by hand.",
  },
  {
    title: "Reporting & analysis",
    copy: "Natural-language questions over your operational data, answered with the query it ran.",
  },
];

export const genaiIndustries = {
  title: "Where this tends to land first",
  copy: "The pattern repeats across sectors: high-volume text work, a knowledge base nobody can search, and a team copying data between two systems.",
  image: "/agentic-ai/enterprise-industries.jpg",
  imageAlt: "Enterprise teams across sectors adopting generative AI workflows",
  pills: [
    "E-commerce & retail",
    "Logistics & supply chain",
    "Fintech",
    "Insurance",
    "Healthcare ops",
    "Education",
    "Real estate",
    "Legal ops",
    "Manufacturing",
    "Professional services",
    "SaaS products",
    "Marketing teams",
  ],
};

export const genaiStack = {
  title: "The stack behind it",
  copy: "Chosen for boring reasons: everything here is something we have run in production and can hand over without a translation layer.",
  image: "/agentic-ai/deployment-infrastructure.jpg",
  imageAlt: "Production deployment infrastructure running AI workloads",
  groups: [
    { label: "Models", items: ["OpenAI", "Anthropic", "Gemini", "Llama", "Mistral"] },
    { label: "Orchestration", items: ["OpenAI Agents SDK", "LangGraph", "LangChain", "n8n"] },
    { label: "Retrieval", items: ["Qdrant", "Pinecone", "Weaviate", "pgvector"] },
    { label: "Application", items: ["Next.js", "TypeScript", "Python", "FastAPI"] },
    { label: "Data", items: ["PostgreSQL", "Redis", "Oracle", "Odoo"] },
    { label: "Runtime", items: ["Docker", "Vercel", "AWS", "GitHub Actions"] },
  ],
};

export const genaiApproach = [
  {
    title: "Discovery",
    copy: "One workflow, its real volume, its failure cost, and the data that already exists to support it.",
  },
  {
    title: "Spec",
    copy: "A written document covering scope, model choice, guardrails, and what the system will refuse to do.",
  },
  {
    title: "Evaluation set",
    copy: "A scored question set built from your real cases, before any prompt tuning starts.",
  },
  {
    title: "Build",
    copy: "Retrieval, prompts, tools, and the product surface, shipped in reviewable increments.",
  },
  {
    title: "Hardening",
    copy: "Guardrails, cost caps, rate limits, tracing, and the approval gates on anything irreversible.",
  },
  {
    title: "Handover",
    copy: "Documentation, runbooks, and a walkthrough so your team owns it rather than depending on us.",
  },
];

export const genaiDifferentiators = [
  {
    title: "Spec before code",
    copy: "You approve a written scope first, so the argument about what was promised never happens later.",
  },
  {
    title: "Evals, not vibes",
    copy: "Quality is measured against a scored set, so a prompt change is a number moving rather than an opinion.",
  },
  {
    title: "Cost modelled up front",
    copy: "Token cost per run is estimated during the spec and tracked in production, not discovered on the invoice.",
  },
  {
    title: "Built to hand over",
    copy: "Documented, containerised, and versioned, so the system keeps running whether or not we are on the call.",
  },
];

export const genaiSecurity = {
  title: "Data handling & guardrails",
  copy: "Generative AI touching business data needs the boring parts done properly.",
  items: [
    "Private deployment options: VPC, on-prem, or open-weight models when data cannot leave",
    "Prompt-injection and jailbreak filtering on untrusted input",
    "Scoped credentials per tool, so an agent gets only the access its job requires",
    "Full request tracing: prompt, retrieval, tool call, and cost per run",
    "Human approval gates on irreversible or externally visible actions",
    "Retention controls so logs do not quietly become a second copy of your data",
  ],
  image: "/agentic-ai/ai-governance-security.jpg",
  imageAlt: "AI governance and security controls applied to a production system",
};

/** Real projects from the portfolio that used these techniques. */
export const genaiCaseStudySlugs = [
  "customer-support-agent",
  "task-automation-engine",
  "digital-fte-dashboard",
];
