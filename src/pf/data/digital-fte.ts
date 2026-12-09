// ─────────────────────────────────────────────────────────────
// Content for /services/ai-agent-development (the Digital FTE)
// (AI Employee) page.
//
// House rule (AGENTS.md): no invented metrics, no invented client
// names. Every number here either comes from `profile.stats` in
// site.ts or from a real case study already published on this site.
// Anything describing outcomes is written as a mechanism, not as a
// benchmark someone else can quote back as a promise.
// ─────────────────────────────────────────────────────────────

import { projectCount } from "./projects.ts";

export const fteHero = {
  eyebrow: "Digital FTE (AI Employee) Development",
  title: "Hire an AI employee that clocks in and never clocks out",
  description:
    "A Digital FTE is not a chatbot. It is a scoped role that reads your inboxes, your ERP, and your ticket queue, does the repeatable part of a job end to end, and escalates the rest with its reasoning attached. Built spec-first, so you approve what it will and won't do before it touches anything.",
  image: "/agentic-ai/digital-fte-hero-console.png",
  imageAlt:
    "A Digital FTE at a console, running Gmail, LinkedIn, Instagram, Facebook, Odoo, and X in parallel around the clock",
  /** Second screenshot, offset behind the main one in the hero panel. */
  imageSecondary: "/agentic-ai/digital-fte-dashboard-full.png",
  imageSecondaryAlt:
    "Full Digital FTE dashboard showing vault status, post pipeline, and system health for every connected service",
  /** HD photo card at the panel's top corner, from public/services/heroes. */
  photo: {
    src: "/services/heroes/ai-agent-development.webp",
    alt: "Profile of a white humanoid robot with glowing amber details against a black background",
    /** Unsplash License: no attribution required, credited anyway. */
    credit: { name: "Gabriele Malaspina", url: "https://unsplash.com/photos/CjWsslYVnPI" },
  },
  stats: [
    { value: "24/7", label: "Shift coverage, no rota" },
    { value: "5+", label: "Years building production systems" },
    { value: String(projectCount), label: "Projects shipped end to end" },
  ],
  /** Frameworks the runtime is actually built on. Matches `tech` in site.ts. */
  frameworks: [
    "OpenAI Agents SDK",
    "LangGraph",
    "General Agents",
    "n8n",
    "Model Context Protocol",
    "TypeScript",
    "Python",
    "Postgres + pgvector",
  ],
};

/* ── Where the hours actually go ──────────────────────────── */

export const fteProblem = {
  eyebrow: "Where the payroll hours actually go",
  title: "Your team is not slow. The handoffs are.",
  description:
    "Every operations team we have looked at loses the same hours in the same four places, and none of them are the part of the job you hired that person for.",
  image: "/agentic-ai/enterprise-ai-strategy.jpg",
  imageAlt:
    "An operations team standing over a connected map of the systems their work passes between",
  items: [
    {
      title: "The work stalls between systems, not inside them",
      copy: "CRM, ERP, inbox, and spreadsheet each do their job fine. A person is the glue: copying a value, checking a policy, chasing a status. That cost never shows up on any tool's invoice.",
    },
    {
      title: "Rule-based automation dies on the first exception",
      copy: "A recorded script breaks the moment a field moves or a supplier sends a different format, so someone ends up reviewing the automation as well as doing the work.",
    },
    {
      title: "A chatbot answers; it does not finish the job",
      copy: "Explaining the refund policy is not issuing the refund. Deflection numbers look good while the queue length stays exactly where it was.",
    },
    {
      title: "Nobody signs off on work they cannot audit",
      copy: "The blocker on most agent projects is not accuracy. It is accountability. Without scoped permissions, a log, and a human checkpoint on the risky steps, the rollout stops at the security review.",
    },
  ],
};

/* ── What it actually is ──────────────────────────────────── */

export const fteDefinition = {
  eyebrow: "What a Digital FTE actually is",
  title: "A role you scope and staff, not a tool you have to drive",
  copy: "The unit of delivery here is a job description, not a feature list. We write down the role, the systems it may touch, the decisions it may make alone, and the ones that stop for a human. Then it runs that role on your infrastructure.",
  contrasts: [
    {
      label: "A chatbot",
      is: "Answers a question and hands the work back to a person.",
      not: "Never writes to your systems of record.",
    },
    {
      label: "An RPA script",
      is: "Replays a fixed sequence of clicks against a fixed screen.",
      not: "Cannot reason about an exception it has not seen before.",
    },
    {
      label: "A Digital FTE",
      is: "Owns a scoped role: reads the situation, decides, acts through permissioned tools, and reports what it did.",
      not: "Still escalates anything outside its written boundary.",
      highlight: true,
    },
  ],
};

/* ── The work loop ────────────────────────────────────────── */

export const fteLoop = {
  eyebrow: "Inside one shift",
  title: "Observe, decide, act, report, then round again",
  copy: "An agent is not one call to a model. It is a loop: it reads the whole situation, writes down the next move and why, executes against your real systems, then records what actually happened so the next pass is better informed.",
  image: "/agentic-ai/hero-autonomous-agent.jpg",
  imageAlt: "An operations control room monitoring autonomous agent activity",
  steps: [
    {
      name: "Observe",
      tag: "Read the whole situation",
      copy: "Pulls the record from every system that matters: the invoice, the PO, the contract terms, the prior tickets. It does not reason from a single message.",
    },
    {
      name: "Decide",
      tag: "Write down the next move",
      copy: "Chooses the next action and states the reason in plain language. That reasoning is stored, so a disputed decision can be read back rather than guessed at.",
    },
    {
      name: "Act",
      tag: "Call the real tools",
      copy: "Executes through a permissioned tool layer wired into your ERP, CRM, ticketing, or inbox. Anything above the threshold you set stops at an approval gate with a named owner.",
    },
    {
      name: "Report",
      tag: "Close the loop out loud",
      copy: "Logs the outcome, updates the record, and files the exception queue, so the morning briefing is a summary of work done rather than a request for instructions.",
    },
  ],
  /** Illustrative trace: a shape, not a claim about a specific client. */
  trace: [
    { kind: "obs", text: "invoice INV-88301 · PO-4471 · goods receipt GR-9920" },
    { kind: "think", text: "line 3 over-billed by 4.2% → outside 2% tolerance" },
    { kind: "tool", text: "erp.hold_payment(inv_88301) → ok" },
    { kind: "gate", text: ">$25k requires approval → queued to finance lead" },
    { kind: "log", text: "exception filed with full reasoning attached" },
  ],
  exit: "The loop exits on one of two conditions: the goal is met, or the agent hits a boundary you defined and escalates to a named human with its full reasoning attached. It does not guess its way past a wall.",
};

/* ── Loop, harness, and graph engineering ─────────────────── */

export const fteEngineering = {
  eyebrow: "How it is actually engineered",
  title: "Loop, harness, and graph engineering: the three layers that decide reliability",
  copy: "Picking a good model is the easy part, and it is not where agents fail. What separates a demo from something an operations lead will sign off on is the engineering around the model: how often it is allowed to think again, what it is handed and what it may touch, and whether its control flow is written down or improvised. These are the three layers we build every Digital FTE on.",
  image: "/agentic-ai/hero-agent-graph.jpg",
  imageAlt:
    "A branching agent graph showing steps, conditions, and state moving between them",
  layers: [
    {
      name: "Loop Engineering",
      tag: "When it thinks again, and when it stops",
      image: "/engineering/loop-engineering.png",
      imageAlt:
        "Diagram of a closed agent loop cycling through learn, observe, optimize, and perform",
      copy: "The loop is the agent's heartbeat: observe, decide, act, then re-read the result and decide whether it is done. The engineering is in the exits, not the iterations: a step budget, a token and cost ceiling, a convergence check so it does not re-run the same call with the same input, idempotency keys so a retry cannot double-post an invoice, and a hard stop that escalates instead of guessing.",
      points: [
        "Step, token, and cost ceilings enforced per run",
        "Idempotency keys on every write so retries are safe",
        "Repeat-call detection instead of a silent infinite loop",
        "Termination on goal met, boundary hit, or budget spent, never on luck",
      ],
    },
    {
      name: "Harness Engineering",
      tag: "What surrounds the model call",
      image: "/engineering/harness-engineering.jpg",
      imageAlt:
        "Diagram contrasting prompt engineering, context engineering, and harness engineering",
      copy: "The harness is everything that is not the model: which records get assembled into context, what the tool schemas look like, which credentials the call runs under, how the output is validated before it is trusted, and what gets written to the trace. Most production failures we have debugged were harness failures (a stale record, a loose tool contract, an unvalidated field) rather than reasoning failures.",
      points: [
        "Context assembled from systems of record, not pasted history",
        "Typed tool schemas with validation on the way in and the way out",
        "Scoped credentials per agent, checked at the tool layer",
        "Prompt-injection filtering on anything arriving from outside the org",
        "Every prompt, call, and outcome traced and replayable",
      ],
    },
    {
      name: "Graph Engineering",
      tag: "Control flow you can read on a page",
      image: "/engineering/graph-engineering.png",
      imageAlt:
        "Agent graph with plan, code, and retrieve nodes feeding a deterministic validation step",
      copy: "Past a certain complexity, a single loop stops being honest about what the agent does. The work becomes a graph: nodes are steps, edges are conditions, and the state is checkpointed at each hop, so a run can pause at an approval gate on Friday and resume on Monday exactly where it stopped. It also makes review possible: the diagram is the behaviour, and a failed node has a deterministic fallback rather than a retry loop.",
      points: [
        "LangGraph state machines instead of one open-ended prompt",
        "Checkpointed state, so runs survive a restart or an approval wait",
        "Human approval gates modelled as nodes, not bolted on afterwards",
        "Deterministic fallback branch on every step that can fail",
        "Supervisor plus specialists when one role needs several skills",
      ],
    },
  ],
  note: "The three are one system. A tight loop with no harness burns budget quickly and confidently. A strong harness with no graph works right up to the first exception that needs two steps and a human. The reason a Digital FTE can be handed to your team is that all three are written down before the build starts.",
};

/* ── Roles you can staff ──────────────────────────────────── */

export const fteRoles = [
  {
    title: "Operations analyst",
    copy: "The Monday-morning role. It reconciles the week across your systems, audits what moved against what should have moved, and lands a briefing in your inbox before anyone opens a laptop, with the exceptions ranked and the reasoning attached.",
    bullets: [
      "Cross-system reconciliation on a schedule",
      "Ranked exception queue instead of a raw report",
      "CEO briefing generated from live records, not a template",
    ],
    image: "/agentic-ai/genai-custom-development.jpg",
    alt: "An executive reviewing an automatically generated operations briefing",
  },
  {
    title: "Finance & invoice clerk",
    copy: "Three-way matching between invoice, purchase order, and goods receipt, with the clean cases going straight through and only genuine discrepancies reaching a person. Approvals above your threshold still stop for a named owner.",
    bullets: [
      "Invoice, PO, and receipt matched automatically",
      "Discrepancies routed with their evidence",
      "Threshold-based human approval, never a silent auto-approve",
    ],
    image: "/agentic-ai/case-study-finance.jpg",
    alt: "A finance team reviewing invoice and purchase order documents",
  },
  {
    title: "Inbox & comms handler",
    copy: "Watches Gmail, WhatsApp, and the shared inboxes; classifies what arrives, drafts the reply in your voice against your own policies, files the attachment where it belongs, and flags anything that needs a human before it goes out.",
    bullets: [
      "Multi-channel monitoring (Gmail, WhatsApp, shared inboxes)",
      "Drafts grounded in your own policy documents",
      "Send-gate on anything customer-facing you mark sensitive",
    ],
    image: "/agentic-ai/conversational-agents.jpg",
    alt: "An AI assistant handling multi-channel business conversations",
  },
  {
    title: "Customer support agent",
    copy: "Grounded in your help centre and past tickets, so it resolves the routine request end to end by issuing the change, not just explaining it, and escalates the rest with the full context already attached.",
    bullets: [
      "Retrieval over your real help centre and ticket history",
      "Executes the change through scoped API permissions",
      "Escalations arrive with context, not a transcript",
    ],
    image: "/agentic-ai/genai-copilot-hologram.jpg",
    alt: "A support specialist working through a queue of customer requests",
  },
  {
    title: "Back-office data operator",
    copy: "The copy-paste role nobody wants: pulling values between Oracle, Odoo, spreadsheets, and your CRM, validating them against the source, and keeping both sides in step without a nightly export ritual.",
    bullets: [
      "ERP and CRM write-backs with idempotent retries",
      "Validation against the system of record before write",
      "Sync failures surfaced as alerts, never swallowed",
    ],
    image: "/agentic-ai/adaptive-workflow-automation.jpg",
    alt: "An operator supervising automated data flows between business systems",
  },
  {
    title: "Task & project coordinator",
    copy: "Ingests incoming work, validates it, and routes it to the right owner with a deadline. The intake-to-assignment pipeline runs as an event stream instead of a person triaging a queue.",
    bullets: [
      "Event-driven intake with automatic validation",
      "Routing rules you can read and change",
      "Auto-generated task lists and follow-up chasing",
    ],
    image: "/agentic-ai/agent-development.jpg",
    alt: "A developer building an automated task routing pipeline",
  },
  {
    title: "Multi-agent operations team",
    copy: "When one role is not enough: a supervisor that decomposes the job, specialists that own each step, and shared memory so context survives the handoff. It is the same structure you would use if you were hiring three people instead of one.",
    bullets: [
      "Supervisor plus specialist topology",
      "Persistent memory across steps and sessions",
      "Deterministic fallback when a specialist fails",
    ],
    image: "/agentic-ai/enterprise-agent-deployment.jpg",
    alt: "Enterprise infrastructure running a team of coordinated AI agents",
  },
];

/* ── Capability table ─────────────────────────────────────── */

export const fteCapabilities = {
  eyebrow: "Built for what actually gets approved",
  title: "The parts nobody demos, that decide whether it ships",
  copy: "Model quality is rarely what stops an agent reaching production. These are the layers that get it through a security review.",
  rows: [
    {
      capability: "Tool and API calling",
      meaning: "Typed, permissioned calls into your CRM, ERP, database, and third-party tools. Never screen scraping.",
    },
    {
      capability: "Human-in-the-loop gates",
      meaning: "Manual review checkpoints built into the high-stakes steps, with a named owner rather than a shared inbox.",
    },
    {
      capability: "Role-based access control",
      meaning: "Each agent reaches only the data and actions it was explicitly authorised for, even if it is asked otherwise.",
    },
    {
      capability: "Audit trail and logging",
      meaning: "A replayable record of every decision, tool call, prompt, and outcome, retained on your side.",
    },
    {
      capability: "Persistent memory",
      meaning: "State and context that survive across runs, so an agent picks up a long-running task where it left off.",
    },
    {
      capability: "Fallback behaviour",
      meaning: "When it hits a case it was not designed for, it stops and routes to a person with the trace attached. It does not improvise.",
    },
    {
      capability: "Local-first deployment",
      meaning: "Cloud, on-premise, or hybrid, including open-weight models when the data genuinely cannot leave your network.",
    },
    {
      capability: "Evaluation before rollout",
      meaning: "Every change is measured against a fixed test set built from your real cases before it reaches production.",
    },
  ],
};

/* ── Human vs Digital FTE framing ─────────────────────────── */

export const fteComparison = {
  eyebrow: "Headcount maths",
  title: "The honest comparison, including where a person still wins",
  copy: "A Digital FTE is not a replacement for judgement, relationships, or accountability. It is a replacement for the repeatable half of a role, and it is worth being precise about which half.",
  humanWins: [
    "Judgement calls with no precedent to reason from",
    "Relationships, negotiation, and anything reputational",
    "Owning the outcome when something goes badly wrong",
  ],
  agentWins: [
    "The same decision made a hundred times, identically",
    "Work that arrives at 2am, on a Sunday, in peak season",
    "Cross-system checking nobody has ever enjoyed doing",
  ],
};

/* ── Industries ───────────────────────────────────────────── */

export const fteIndustries = {
  title: "Where the first Digital FTE usually lands",
  copy: "The pattern repeats across sectors: high-volume repeatable work, a system of record nobody wants to touch twice, and a person acting as the bridge between two tools.",
  image: "/agentic-ai/case-study-supply-chain.jpg",
  imageAlt:
    "A warehouse operator checking stock against the system of record",
  pills: [
    "E-commerce & retail ops",
    "Logistics & supply chain",
    "Fintech & finance ops",
    "Insurance back office",
    "Healthcare administration",
    "Real estate",
    "Legal ops",
    "Professional services",
    "Manufacturing",
    "SaaS customer operations",
    "Education administration",
    "Agencies & studios",
  ],
};

/* ── Stack ────────────────────────────────────────────────── */

export const fteStack = {
  title: "The runtime behind the role",
  copy: "Chosen for boring reasons: everything here is something we have run in production and can hand over without a translation layer.",
  image: "/agentic-ai/agent-runtime-infra.jpg",
  imageAlt:
    "Server infrastructure running the agent runtime behind the role",
  groups: [
    {
      label: "Agent runtime",
      items: ["OpenAI Agents SDK", "LangGraph", "General Agents", "MCP"],
    },
    {
      label: "Reasoning models",
      items: ["GPT family", "Claude", "Gemini", "Open-weight for private deploys"],
    },
    {
      label: "Memory & retrieval",
      items: ["PostgreSQL", "pgvector", "Qdrant", "Redis"],
    },
    {
      label: "Integrations",
      items: ["Oracle", "Odoo", "Gmail / WhatsApp", "REST & webhooks", "n8n"],
    },
    {
      label: "Application",
      items: ["Next.js", "TypeScript", "Python", "FastAPI"],
    },
    {
      label: "Operations",
      items: ["Docker", "Vercel", "GitHub Actions", "Structured tracing"],
    },
  ],
};

/* ── Process ──────────────────────────────────────────────── */

export const fteProcess = [
  {
    title: "Role audit",
    copy: "We map the job as it is really performed, including the shortcuts nobody documented, and score each step by volume, cost, and risk to find where an agent earns its keep.",
  },
  {
    title: "Written spec",
    copy: "A job description for the agent: scope, systems, decisions it owns, decisions it escalates, and what it will refuse to do. You approve it before any code exists.",
  },
  {
    title: "Evaluation set",
    copy: "A scored set of your real cases, agreed up front, so quality is a number that moves rather than an opinion argued about later.",
  },
  {
    title: "Prototype on real data",
    copy: "A working agent runs against your sample data early, so you see its actual behaviour, and its actual failure modes, while changing course is still cheap.",
  },
  {
    title: "Integration & guardrails",
    copy: "Scoped credentials, tool layer, approval gates, fallback paths, and tracing go in before the pilot, not after someone asks for them.",
  },
  {
    title: "Supervised pilot",
    copy: "The agent runs beside your existing process on live traffic. You watch its decisions, its cost, and its edge cases with nothing at stake operationally.",
  },
  {
    title: "Rollout & handover",
    copy: "Staged cutover with monitoring, cost ceilings, and a documented rollback. Then the codebase, prompts, and runbooks are handed to your team. You own all of it.",
  },
];

/* ── Guardrails ───────────────────────────────────────────── */

export const fteGuardrails = {
  title: "Autonomy with a hand on the brake",
  copy: "Every Digital FTE ships with the controls that make an operations lead comfortable signing off on it.",
  items: [
    "Explicit permission boundaries defined before deployment, not discovered after",
    "High-stakes actions pause for human approval with the reasoning attached",
    "Every prompt, tool call, and outcome logged and replayable",
    "Scoped credentials per agent, so it gets only the access its role requires",
    "Prompt-injection filtering on anything arriving from outside your org",
    "Local-first and on-premise options when data cannot leave your network",
    "Cost ceilings and rate limits so a runaway loop is capped, not invoiced",
    "Your data stays in your environment and is never used to train models",
  ],
  image: "/agentic-ai/ai-governance-security.jpg",
  imageAlt: "Governance and access controls applied to a production AI system",
};

/* ── Why me ───────────────────────────────────────────────── */

export const fteDifferentiators = [
  {
    title: "Spec before code, every time",
    copy: "You approve a written role definition first, so the argument about what was promised never happens on delivery day.",
  },
  {
    title: "Built for production, not for a demo",
    copy: "Integrated with your real systems from the first sprint. A prototype that only works on curated sample data is not a milestone.",
  },
  {
    title: "You own the whole thing",
    copy: "Codebase, prompts, evaluation set, and infrastructure access hand over on delivery. No vendor lock, no black box.",
  },
  {
    title: "We will tell you when it is the wrong answer",
    copy: "If a scheduled job, a better form, or a smaller script solves your problem, you hear that on the first call rather than after the invoice.",
  },
];

/* ── Case studies already published on this site ──────────── */

export const fteCaseStudySlugs = [
  "digital-fte-dashboard",
  "task-automation-engine",
  "odoo-integration-hub",
];

/* ── FAQ ──────────────────────────────────────────────────── */

export const fteFaqs = [
  {
    q: "What is a Digital FTE, in one sentence?",
    a: "A Digital FTE is an AI employee scoped to a role rather than a feature: it reads your systems, decides the next action, executes it through permissioned tools, and reports what it did, with anything outside its written boundary escalated to a named person.",
  },
  {
    q: "How is this different from a chatbot or an RPA script?",
    a: "A chatbot answers and hands the work back to a person. An RPA script replays a fixed sequence and breaks on the first exception. A Digital FTE reasons about the situation, acts on your systems of record, and knows when to stop and escalate instead of guessing.",
  },
  {
    q: "What can it actually do on its own?",
    a: "Well-defined, repeatable work: triage, cross-system reconciliation, data entry and validation, reporting, drafting, routing, and status chasing. Judgement-heavy or reputationally sensitive decisions stay behind a human approval gate by design.",
  },
  {
    q: "How do you stop it going off the rails?",
    a: "Four layers: an approved written spec with explicit boundaries, scoped credentials so it can only touch what its role needs, approval gates on high-stakes actions, and a fallback path that escalates with the full trace when it hits a case it was not designed for.",
  },
  {
    q: "Do I own the agent when it is delivered?",
    a: "Yes. You own the full codebase, prompts, evaluation set, and infrastructure access on delivery. The system keeps running whether or not we are on the call.",
  },
  {
    q: "Does my data leave my environment?",
    a: "Only if you want it to. Cloud, on-premise, and hybrid deployments are all supported, including open-weight models running entirely inside your network when data cannot leave. Your data is never used to train models.",
  },
  {
    q: "How long does the first Digital FTE take?",
    a: "A single-workflow starter agent is typically a two-week build; a multi-step production agent with several integrations is typically four weeks. The spec and evaluation set come first, so the build starts against agreed acceptance criteria.",
  },
  {
    q: "What happens after it goes live?",
    a: "The retainer covers ongoing operation, continuous tuning against the evaluation set, priority support, and monthly reporting. Without a retainer you still get documentation and runbooks so your own team can run it.",
  },
  {
    q: "Can it work alongside my existing tools instead of replacing them?",
    a: "That is the normal case. The agent is wired into Oracle, Odoo, your CRM, your ticketing system, and your inboxes through their APIs. Nothing gets replaced. The manual bridging between them does.",
  },
  {
    q: "What if the workflow does not justify an agent?",
    a: "Then we say so on the first call. Some problems are a scheduled job, a better form, or a fixed integration. We would rather lose the scope than sell an agent that cannot pay for itself.",
  },
];
