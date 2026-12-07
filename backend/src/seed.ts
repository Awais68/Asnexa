import "dotenv/config";
import mongoose from "mongoose";
import { Project } from "./models/Project";
import { BlogPost } from "./models/BlogPost";
import { Service } from "./models/Service";
import { Skill } from "./models/Skill";
import { Experience } from "./models/Experience";

const MONGODB_URI = process.env.MONGODB_URI ?? "";
if (!MONGODB_URI) {
  console.error("MONGODB_URI is not set. Add it to backend/.env before seeding.");
  process.exit(1);
}

const projects = [
  { title: "Digital FTE Dashboard", category: "Dashboard", tags: ["Next.js", "Charts", "SaaS"], description: "A real-time analytics dashboard tracking digital FTE performance, agent activity, and operational metrics across multiple clients.", href: "#", image: "/images/digital-fte-dashboard.png", order: 12 },
  { title: "FTE Approval System", category: "Platform", tags: ["Next.js", "Workflow", "SaaS"], description: "An automated approval workflow platform for digital FTE operations with role-based access, audit trails, and SLAs.", href: "#", isPrivate: true, order: 11 },
  { title: "Ronin E-Warranty System & Management Dashboard", category: "Platform", tags: ["Next.js", "AI", "Management", "Warranty", "Claims"], description: "A unified Ronin platform combining digital warranty management with a comprehensive operations dashboard featuring automated claims processing, real-time monitoring, and agent performance tracking.", href: "#", order: 10 },
  { title: "Al-Quran Learning Platform", category: "Platform", tags: ["Next.js", "EdTech", "AI"], description: "An interactive Quran learning platform with AI-powered student progress tracking, personalized learning paths, and teacher dashboards.", href: "#", order: 8 },
  { title: "GTM100 Campaign Manager", category: "AI Tool", tags: ["AI", "Marketing", "Automation"], description: "AI-powered go-to-market campaign manager that automates multi-channel campaign execution, tracking, and optimization.", href: "#", isPrivate: true, order: 7 },
  { title: "E-Commerce Storefront", category: "Ecommerce", tags: ["Next.js", "E-commerce", "Storefront"], description: "A modern e-commerce storefront with product catalog, shopping cart, checkout flow, and order management.", href: "#", order: 9 },
  { title: "One Sight Analytics Dashboard", category: "Dashboard", tags: ["Next.js", "Analytics", "Dashboard"], description: "Admin analytics dashboard providing one-sight visibility into sales metrics and business performance.", href: "#", order: 8 },
  { title: "Azure Cloud Dashboard", category: "DevOps", tags: ["Azure", "Cloud", "Infrastructure"], description: "Azure cloud infrastructure monitoring and management dashboard with resource tracking and deployment oversight.", href: "#", order: 7 },
  { title: "Grafana Monitoring Stack", category: "DevOps", tags: ["Grafana", "Monitoring", "Observability"], description: "Comprehensive monitoring stack using Grafana for real-time observability and infrastructure metrics.", href: "#", order: 6 },
  { title: "Docker & Kubernetes Ops", category: "DevOps", tags: ["Docker", "Kubernetes", "DevOps"], description: "Container orchestration and operations management with Docker and Kubernetes.", href: "#", order: 5 },
  { title: "Odoo Integration Hub", category: "Platform", tags: ["Odoo", "ERP", "Integration"], description: "Custom Odoo integration platform connecting ERP systems with external services, automations, and custom modules.", href: "#", order: 5 },
  { title: "Widget OS Dashboard", category: "Dashboard", tags: ["Next.js", "SaaS", "Platform"], description: "A widget-based operating system dashboard for managing micro-applications, user settings, and system resources.", href: "#", order: 4 },
  { title: "AI Chatbot Builder", category: "AI Tool", tags: ["AI", "Chatbot", "RAG"], description: "An AI chatbot SaaS platform: agencies embed branded assistants on client sites with custom knowledge bases and analytics.", href: "#", order: 3 },
  { title: "Task Automation Engine", category: "AI Tool", tags: ["Python", "AI", "Automation"], description: "An intelligent task automation engine that processes, validates, and routes incoming work items automatically using AI.", isPrivate: true, order: 2 },
  { title: "Personal Portfolio", category: "Personal", tags: ["Next.js", "Tailwind", "Framer Motion"], description: "A spec-driven personal portfolio built with Next.js 16, Tailwind CSS v4, and Framer Motion — featuring AI agent development showcases.", href: "/", order: 1 },
];

const blogPosts = [
  { title: "Shipping AI Agents to Production", slug: "shipping-ai-agents-production", date: "Jan 2026", excerpt: "A walkthrough of taking an autonomous agent from spec to a monitored production deployment — covering guardrails, monitoring, and iteration.", categories: ["AI", "AI Agents"], author: "Awais Niaz", published: true },
  { title: "A Spec-Driven Next.js Setup", slug: "spec-driven-nextjs-setup", date: "Jan 2026", excerpt: "How to structure a Next.js SaaS project so the spec, types, and data layer stay in sync from day one.", categories: ["Web", "Technology"], author: "Awais Niaz", published: true },
  { title: "Automations That Pay for Themselves", slug: "automations-pay-for-themselves", date: "Dec 2025", excerpt: "Which manual workflows are worth automating first? A framework for prioritization based on frequency, complexity, and ROI.", categories: ["Automations", "AI"], author: "Awais Niaz", published: true },
  { title: "Choosing Tools for an AI-First Stack", slug: "choosing-tools-ai-stack", date: "Dec 2025", excerpt: "A comparison of the tooling that goes into an AI-first product build — from agent SDKs to vector databases.", categories: ["Tool", "Technology"], author: "Awais Niaz", published: true },
  { title: "From MVP to SaaS", slug: "mvp-to-saas", date: "Nov 2025", excerpt: "Evolving a rough MVP into a maintainable SaaS product — lessons on architecture, pricing, and customer feedback.", categories: ["SaaS", "Web"], author: "Awais Niaz", published: true },
];

const services = [
  {
    slug: "ai-agent-development", title: "AI Agent Development", subtitle: "Intelligent Automation at Scale",
    description: "Autonomous AI agents that take on real operational work and run around the clock. I design, build, and deploy agents that read your inbox, run your workflows, and report back — built against a spec so you know exactly what they will and won't do.",
    shortDescription: "Autonomous AI agents that handle real operational work around the clock.",
    icon: "bot", accent: "violet",
    bullets: ["Autonomous agents that run 24/7", "Daily briefings & automated reports", "Inbox triage and automated responses"],
    included: ["Agent architecture & spec design", "OpenAI Agents SDK implementation", "Tool + API integrations", "Memory & context management", "Human-in-the-loop approvals", "Scheduled & event-driven triggers", "Monitoring & error alerting", "Handover docs & runbooks", "Post-launch tuning window"],
    tech: ["OpenAI Agents SDK", "TypeScript", "Python", "n8n", "Vercel"],
    howItWorks: [
      { title: "Discovery & spec", description: "We document the exact workflow, inputs, outputs, and guardrails the agent must follow." },
      { title: "Prototype", description: "A working agent runs against real sample data so you can see behavior early." },
      { title: "Integrate", description: "The agent is wired into your tools, inboxes, and data sources." },
      { title: "Deploy", description: "Production deployment with monitoring, logging, and alerting in place." },
      { title: "Operate & tune", description: "We refine prompts and rules over a tuning window until output is reliable." },
    ],
    pricing: [
      { name: "Starter Agent", price: "$2,500", unit: "/project", features: ["Single workflow", "Up to 2 integrations", "Basic monitoring", "2-week delivery"] },
      { name: "Production Agent", price: "$6,000", unit: "/project", popular: true, features: ["Multi-step workflows", "Up to 5 integrations", "Full monitoring & alerts", "Human-in-the-loop approvals", "4-week delivery"] },
      { name: "Agent Retainer", price: "$1,500", unit: "/month", features: ["Ongoing operation", "Continuous tuning", "Priority support", "Monthly reporting"] },
    ],
    faqs: [
      { q: "What can an agent actually do on its own?", a: "Well-defined, repeatable work like triage, data entry, reporting, and routing. Judgment-heavy tasks stay human-approved." },
      { q: "How do you stop it going off the rails?", a: "Every agent runs against an approved spec with guardrails, and sensitive actions can require human approval." },
      { q: "Do I own the agent?", a: "Yes — you own the full codebase, prompts, and infrastructure access on delivery." },
    ],
    order: 1,
  },
  {
    slug: "custom-agents-automation", title: "Custom Agents & Automation", subtitle: "Your Workflows, Running Themselves",
    description: "Task-specific agents and automations wired into the tools you already use. From n8n workflows to bespoke agents, I connect the moving parts of your business so routine work happens without anyone touching it.",
    shortDescription: "Agents powered by modern agent frameworks, wired into your real tools and workflows.",
    icon: "workflow", accent: "blue",
    bullets: ["OpenAI Agents SDK development", "n8n / workflow automation", "Custom task-specific agents"],
    included: ["Workflow mapping & spec", "n8n / workflow automation", "Custom task-specific agents", "CRM & spreadsheet syncing", "Webhook & API plumbing", "Retry & error handling", "Notification routing", "Documentation & handover"],
    tech: ["n8n", "TypeScript", "Python", "REST/Webhooks", "Zapier"],
    howItWorks: [
      { title: "Map the workflow", description: "We chart every manual step and decide what to automate first." },
      { title: "Design", description: "A spec defines triggers, actions, and fallbacks for each automation." },
      { title: "Build", description: "Workflows and agents are built and tested against real data." },
      { title: "Connect", description: "Everything is wired into your existing tools and accounts." },
      { title: "Monitor", description: "Live monitoring with alerts so failures never pass silently." },
    ],
    pricing: [
      { name: "Single Automation", price: "$1,200", unit: "/project", features: ["One workflow", "Up to 3 steps", "Basic error handling", "1-week delivery"] },
      { name: "Automation Suite", price: "$4,000", unit: "/project", popular: true, features: ["Multiple workflows", "Custom agent logic", "Full error handling", "Monitoring dashboard", "3-week delivery"] },
      { name: "Ops Retainer", price: "$1,000", unit: "/month", features: ["Ongoing maintenance", "New automations", "Priority fixes", "Monthly review"] },
    ],
    faqs: [
      { q: "Which tools can you connect?", a: "Anything with an API or webhook: CRMs, sheets, email, chat, payment, and internal tools." },
      { q: "What if a workflow breaks?", a: "Automations include retries and alerting, and retainer clients get priority fixes." },
      { q: "Can you work with my existing n8n setup?", a: "Yes, I can extend an existing instance or stand up a new one." },
    ],
    order: 2,
  },
  {
    slug: "nextjs-saas-development", title: "Next.js SaaS Development", subtitle: "Production SaaS, Spec-First",
    description: "Full-stack SaaS products built with Next.js and TypeScript, from MVP to production scale. A spec-driven process means you approve exactly what gets built before code exists — then it ships on modern, maintainable infrastructure.",
    shortDescription: "Full-stack SaaS products built with a spec-driven process, from MVP to production scale.",
    icon: "layout", accent: "amber",
    bullets: ["Next.js 16 with the App Router", "TypeScript for type safety", "Spec-driven development process"],
    included: ["Product spec & architecture", "Next.js 16 App Router build", "TypeScript end to end", "Auth & billing integration", "Database design & ORM setup", "Responsive, accessible UI", "CI/CD & deployment", "Performance & SEO tuning", "Handover docs"],
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma ORM", "Vercel"],
    howItWorks: [
      { title: "Spec", description: "We write the product spec: features, data model, and success criteria." },
      { title: "Design", description: "Architecture and UI are designed against the spec before building." },
      { title: "Build", description: "The app is built in typed, reviewable slices you can follow along." },
      { title: "Deploy", description: "CI/CD, environments, and production deployment are set up." },
      { title: "Scale", description: "Performance, monitoring, and iteration once real users arrive." },
    ],
    pricing: [
      { name: "MVP", price: "$5,000", unit: "/starting at", features: ["Core feature set", "Auth included", "Single environment", "4-6 week delivery"] },
      { name: "Full SaaS", price: "$12,000", unit: "/starting at", popular: true, features: ["Full feature set", "Auth + billing", "Multi-environment CI/CD", "Admin tooling", "8-12 week delivery"] },
      { name: "Growth Retainer", price: "$3,000", unit: "/month", features: ["Ongoing development", "New features", "Monitoring & support", "Roadmap planning"] },
    ],
    faqs: [
      { q: "Can you take over an existing codebase?", a: "Yes, after a short architecture review to map the current state." },
      { q: "Do you handle billing and auth?", a: "Yes, using well-supported providers wired into the app." },
      { q: "How do you keep scope from ballooning?", a: "The approved spec is the contract; changes are handled as explicit additions." },
    ],
    order: 3,
  },
  {
    slug: "cms-ecommerce", title: "CMS & E-commerce", subtitle: "Storefronts Built Around Your Business",
    description: "Custom storefronts and content platforms tailored to how your business actually runs. Headless CMS, custom themes, and performance-tuned commerce that your team can edit without touching code.",
    shortDescription: "Custom storefronts and content platforms tailored to how your business actually runs.",
    icon: "shopping-cart", accent: "teal",
    bullets: ["Headless CMS integrations", "Custom theme development", "Storefront performance tuning"],
    included: ["Headless CMS integration", "Custom theme development", "Product & catalog modeling", "Checkout & payments", "Content editing workflows", "Storefront performance tuning", "SEO & metadata", "Analytics setup"],
    tech: ["Next.js", "Sanity CMS", "Stripe", "Tailwind CSS", "Vercel"],
    howItWorks: [
      { title: "Scope", description: "We map your catalog, content model, and editing needs." },
      { title: "Model", description: "The CMS schema and commerce data model are designed." },
      { title: "Build", description: "A custom theme and storefront are built on the model." },
      { title: "Launch", description: "Payments, SEO, and analytics go live with the store." },
      { title: "Handover", description: "Your team is trained to edit content without developer help." },
    ],
    pricing: [
      { name: "Content Site", price: "$3,000", unit: "/project", features: ["Headless CMS", "Custom theme", "Up to 10 templates", "3-week delivery"] },
      { name: "Full Storefront", price: "$7,500", unit: "/project", popular: true, features: ["CMS + commerce", "Custom checkout", "Payments & tax", "Analytics", "5-6 week delivery"] },
      { name: "Care Plan", price: "$800", unit: "/month", features: ["Content support", "Performance monitoring", "Small changes", "Monthly report"] },
    ],
    faqs: [
      { q: "Which CMS do you use?", a: "Typically Sanity, but I can work with your preferred headless CMS." },
      { q: "Can my team edit content themselves?", a: "Yes, that's the point of a headless CMS; I set up friendly editing workflows." },
      { q: "Do you migrate from an existing store?", a: "Yes, content and catalog migration can be scoped in." },
    ],
    order: 4,
  },
  {
    slug: "technical-consulting-mvp", title: "Technical Consulting & MVP", subtitle: "From Idea to Validated Build",
    description: "Spec-first consulting, rapid MVP builds, and architecture reviews for early-stage products. Get a clear technical plan and a working MVP without committing to a full build before you've validated the idea.",
    shortDescription: "Spec-first consulting, rapid MVP builds, and architecture reviews for early-stage products.",
    icon: "compass", accent: "rose",
    bullets: ["Spec-driven consulting", "AI implementation strategy", "Architecture design reviews"],
    included: ["Spec-driven consulting", "AI implementation strategy", "Architecture design reviews", "Tech stack recommendations", "Rapid MVP scoping", "Build vs. buy guidance", "Roadmap planning", "Founder-friendly documentation"],
    tech: ["Next.js", "TypeScript", "OpenAI Agents SDK", "Figma", "Notion"],
    howItWorks: [
      { title: "Intro call", description: "We talk through the idea, constraints, and goals." },
      { title: "Review", description: "I assess the current state, market, and technical options." },
      { title: "Spec", description: "You get a written spec and architecture recommendation." },
      { title: "MVP", description: "An optional rapid MVP validates the core assumption." },
      { title: "Roadmap", description: "A prioritized plan for what to build next, and why." },
    ],
    pricing: [
      { name: "Advisory Call", price: "$300", unit: "/session", features: ["90-minute deep dive", "Written summary", "Stack recommendation"] },
      { name: "MVP Sprint", price: "$4,500", unit: "/project", popular: true, features: ["Full spec", "Working MVP", "Architecture doc", "2-3 week delivery"] },
      { name: "Fractional CTO", price: "$2,500", unit: "/month", features: ["Ongoing advisory", "Architecture reviews", "Hiring support", "Roadmap ownership"] },
    ],
    faqs: [
      { q: "Is a call enough to get value?", a: "Often yes for a specific decision; bigger questions are better as a spec engagement." },
      { q: "Do you build the MVP yourself?", a: "Yes, MVP sprints are built by me directly against the spec." },
      { q: "Can this roll into a full build?", a: "Yes, consulting credit can carry into a follow-on SaaS build." },
    ],
    order: 5,
  },
  {
    slug: "api-development-integration", title: "API Development & Integration", subtitle: "Connect Everything, Cleanly",
    description: "APIs and integrations that connect your product to the tools your users already rely on. Well-documented REST and GraphQL APIs, third-party integrations, and webhooks built to be maintained, not just shipped.",
    shortDescription: "APIs and integrations that connect your product to the tools your users already rely on.",
    icon: "plug", accent: "indigo",
    bullets: ["RESTful & GraphQL API design", "Third-party integrations & webhooks", "OpenAPI / Swagger documentation"],
    included: ["RESTful & GraphQL API design", "Third-party integrations", "Webhook handling", "Authentication & rate limiting", "OpenAPI / Swagger docs", "Versioning strategy", "Automated tests", "Monitoring & logging"],
    tech: ["Node.js", "TypeScript", "GraphQL", "PostgreSQL", "OpenAPI"],
    howItWorks: [
      { title: "Contract", description: "We define the API contract and data shapes up front." },
      { title: "Design", description: "Endpoints, auth, and versioning are designed against the contract." },
      { title: "Build", description: "The API is built with automated tests from day one." },
      { title: "Document", description: "OpenAPI/Swagger docs are generated for consumers." },
      { title: "Integrate", description: "Third-party services and webhooks are wired in and monitored." },
    ],
    pricing: [
      { name: "Single Integration", price: "$1,500", unit: "/project", features: ["One integration", "Webhook handling", "Basic docs", "1-2 week delivery"] },
      { name: "API Build", price: "$5,500", unit: "/project", popular: true, features: ["Full REST or GraphQL API", "Auth & rate limiting", "OpenAPI docs", "Test suite", "4-week delivery"] },
      { name: "Integration Retainer", price: "$1,200", unit: "/month", features: ["New integrations", "Maintenance", "Monitoring", "Priority support"] },
    ],
    faqs: [
      { q: "REST or GraphQL?", a: "Depends on your consumers; I'll recommend based on how the API will be used." },
      { q: "Do you document the API?", a: "Yes, OpenAPI/Swagger docs are part of every API build." },
      { q: "Can you integrate a service I don't see listed?", a: "Almost certainly; if it has an API, it can be integrated." },
    ],
    order: 6,
  },
];

const skills = [
  { name: "Next.js", description: "Building fast, dynamic, and SEO-friendly web applications.", icon: "layout", tint: "slate", category: "frontend", order: 1 },
  { name: "React", description: "Developing interactive UIs with component-based architecture.", icon: "atom", tint: "sky", category: "frontend", order: 2 },
  { name: "TypeScript", description: "Ensuring type safety and scalability in web applications.", icon: "file-code", tint: "blue", category: "language", order: 3 },
  { name: "Tailwind CSS", description: "Crafting modern, responsive UI with utility-first styling.", icon: "wind", tint: "teal", category: "frontend", order: 4 },
  { name: "Node.js", description: "Creating backend logic and API services.", icon: "hexagon", tint: "green", category: "backend", order: 5 },
  { name: "Python", description: "Implementing AI features and automation in applications.", icon: "file-code", tint: "amber", category: "language", order: 6 },
  { name: "OpenAI Agents SDK", description: "Developing autonomous AI agents for real workflows.", icon: "bot", tint: "violet", category: "ai", order: 7 },
  { name: "PostgreSQL", description: "Relational database management for robust data handling.", icon: "database", tint: "blue", category: "database", order: 8 },
  { name: "MongoDB", description: "NoSQL database for flexible, scalable data storage.", icon: "database", tint: "green", category: "database", order: 9 },
  { name: "Prisma ORM", description: "Handling database interactions efficiently with TypeScript.", icon: "database", tint: "slate", category: "backend", order: 10 },
  { name: "Redis", description: "In-memory caching for high-performance applications.", icon: "database", tint: "rose", category: "backend", order: 11 },
  { name: "Docker", description: "Containerizing applications for consistent deployments.", icon: "container", tint: "sky", category: "devops", order: 12 },
  { name: "AWS", description: "Deploying and scaling infrastructure in the cloud.", icon: "cloud", tint: "amber", category: "devops", order: 13 },
  { name: "Sanity CMS", description: "Headless CMS for structured content management.", icon: "pen-tool", tint: "rose", category: "cms", order: 14 },
  { name: "Figma", description: "Designing interfaces and prototyping user experiences.", icon: "figma", tint: "violet", category: "design", order: 15 },
];

const experience = [
  { period: "Current", role: "Agentic AI Engineer", company: "Botsfy", description: "Designing and deploying autonomous AI agents for real-world business workflows. Building agentic systems with OpenAI Agents SDK, memory management, and tool-calling architectures.", order: 4 },
  { period: "Apr 2025 — May 2026", role: "SAP B1 Frontend Developer", company: "SuperNova Solutions", description: "Developed frontend interfaces for SAP Business One integrations. Built responsive dashboards and data visualization tools for enterprise resource planning workflows.", order: 3 },
  { period: "Jan 2025 — May 2025", role: "Full Stack Developer", company: "SaylaniTech", description: "Built full-stack web applications using modern JavaScript frameworks. Delivered end-to-end features from database design to deployment.", order: 2 },
  { period: "Jun 2024 — Dec 2024", role: "Full Stack Engineer", company: "3ACE (UK Based)", description: "Developed and maintained web applications for UK-based clients. Collaborated remotely on full-stack features spanning frontend, backend, and cloud infrastructure.", order: 1 },
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB");

    await Project.deleteMany({});
    await Project.insertMany(projects);
    console.log(`Seeded ${projects.length} projects`);

    await BlogPost.deleteMany({});
    await BlogPost.insertMany(blogPosts);
    console.log(`Seeded ${blogPosts.length} blog posts`);

    await Service.deleteMany({});
    await Service.insertMany(services);
    console.log(`Seeded ${services.length} services`);

    await Skill.deleteMany({});
    await Skill.insertMany(skills);
    console.log(`Seeded ${skills.length} skills`);

    await Experience.deleteMany({});
    await Experience.insertMany(experience);
    console.log(`Seeded ${experience.length} experience entries`);

    console.log("Seed complete!");
  } catch (err) {
    console.error("Seed failed:", err);
  } finally {
    await mongoose.disconnect();
  }
}

seed();
