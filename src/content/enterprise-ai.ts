import type { FaqItem } from "./types";

/**
 * Copy for /services/enterprise-ai. Figures are design commitments or counts of
 * what is on this page, not track-record claims. Confirm before launch.
 */

export interface CountStat {
  value: number;
  suffix?: string;
  label: string;
  note?: string;
}

export const enterpriseHero = {
  eyebrow: "Enterprise AI development",
  titleLead: "Enterprise AI That",
  titleAccent: "Survives Production.",
  lead:
    "We design, build and run AI systems for organisations with real data, real users and real auditors. Each one is scoped around a business outcome, wired into the tools you already run, and measured from the first week it goes live.",
  primaryCta: { label: "Book a discovery call", href: "/contact" },
  secondaryCta: { label: "See the service lines", href: "#solutions" },
  badge: { value: 100, suffix: "%", label: "of agent actions written to an audit log" },
  stats: [
    { value: 8, label: "service lines, one accountable team" },
    { value: 7, label: "delivery phases with named owners" },
  ] satisfies CountStat[],
};

/** Hero chips around the governed core. Illustrative events, labelled as such for screen readers. */
export const heroActivity = [
  { text: "Refund draft held for review", meta: "The agent proposed it. The finance lead signs." },
  { text: "Model v3.2 promoted", meta: "Passed the eval suite, approved by two people" },
  { text: "ERP write-back logged", meta: "Who, which model version, and when" },
];

export const platforms = [
  "SAP",
  "Salesforce",
  "ServiceNow",
  "Microsoft Dynamics",
  "Snowflake",
  "Databricks",
  "PostgreSQL",
  "AWS",
  "Azure",
  "Google Cloud",
  "HubSpot",
  "Zendesk",
];

export const commitments: CountStat[] = [
  {
    value: 100,
    suffix: "%",
    label: "Agent actions logged",
    note: "Every tool call, prompt and output is traceable to a user, a model version and a time.",
  },
  {
    value: 4,
    label: "Human sign-off gates",
    note: "Scope, architecture, go-live and model promotion each need a named approver.",
  },
  {
    value: 24,
    suffix: "/7",
    label: "Quality monitoring",
    note: "Drift, latency and cost alerts run around the clock once a system is live.",
  },
];

export const principle = {
  eyebrow: "Our operating principle",
  title: "Machine-Read.",
  titleAccent: "Human-Signed.",
  statement:
    "AI is very good at reading, sorting and drafting at a scale no team can match. It should not be the last word on a refund, a diagnosis, a contract or a credit line. So we build systems where the model does the reading and a person does the signing.",
  steps: [
    { k: "Reads", t: "The model ingests documents, tickets, records and signals in seconds." },
    { k: "Proposes", t: "It drafts an action with its sources and a confidence score attached." },
    { k: "Signs", t: "A named person approves, edits or rejects. The decision is logged." },
  ],
};

export const challenges = [
  {
    title: "Pilots That Never Reach Production",
    body: "A proof of concept that works in a sandbox meets real data, real permissions and real workflows, and stalls.",
    answer: "We define the production path, owners and acceptance criteria before the pilot starts.",
  },
  {
    title: "Siloed, Inconsistent Data",
    body: "Records are spread across systems, formats and teams. Even a strong model gives unreliable answers on an unreliable foundation.",
    answer: "A data readiness review and a thin, governed access layer come first.",
  },
  {
    title: "No Governance or Oversight",
    body: "Nobody owns the model's decisions, there is no audit trail, and compliance finds out last.",
    answer: "Approval gates, role-based access and full logging are part of the first architecture.",
  },
  {
    title: "Integration With Legacy Systems",
    body: "The model is ready but cannot reach the ERP, the CRM or the decade-old database where the work actually happens.",
    answer: "We build connectors and MCP servers so outputs land inside the tools teams already use.",
  },
  {
    title: "Unclear Return on Investment",
    body: "Spend is approved on enthusiasm, then nobody can say what changed in cost, speed or revenue.",
    answer: "Every engagement starts with a baseline metric and a target that finance agrees with.",
  },
  {
    title: "Security and Privacy Risk",
    body: "Sensitive data leaks into prompts, vendors and logs, and the security team blocks the rollout.",
    answer: "PII redaction, private deployment options and least-privilege tool access by default.",
  },
  {
    title: "Systems That Degrade After Launch",
    body: "Without monitoring, quality drifts as data changes, costs creep up and trust quietly erodes.",
    answer: "Evaluation suites, drift alerts and scheduled retraining are handed over with the system.",
  },
];

export const solutions = [
  {
    icon: "compass",
    title: "AI Strategy & Consulting",
    body: "We work with leadership to find where AI returns the most, assess data readiness and set a roadmap with clear priorities and outcomes.",
    tags: ["Use-case ranking", "Readiness audit", "Roadmap"],
  },
  {
    icon: "boxes",
    title: "Custom Enterprise AI",
    body: "Systems designed for your processes and stack, not off-the-shelf tools stretched to fit.",
    tags: ["Private cloud", "On-premise"],
  },
  {
    icon: "sparkles",
    title: "Generative AI & RAG",
    body: "Assistants that answer from approved knowledge, cite their sources and say when they do not know.",
    tags: ["Citations", "Access control"],
  },
  {
    icon: "bot",
    title: "Agentic Workflow Automation",
    body: "Agents that plan and carry out multi-step work across systems, with a person approving anything consequential.",
    tags: ["Approvals", "Tool use"],
  },
  {
    icon: "chart",
    title: "Machine Learning & Forecasting",
    body: "Demand forecasts, churn and risk scores and anomaly detection, wired into the processes that act on them.",
    tags: ["Forecasting", "Scoring"],
  },
  {
    icon: "cable",
    title: "Integration & MCP Servers",
    body: "Connect models to your ERP, CRM, data warehouse and legacy systems so outputs land where work happens.",
    tags: ["ERP", "CRM", "MCP"],
  },
  {
    icon: "shield",
    title: "Governance, Security & Compliance",
    body: "Role-based access, audit trails, privacy by design and alignment with GDPR, HIPAA, SOC 2 and the EU AI Act.",
    tags: ["Audit trail", "PII redaction"],
  },
  {
    icon: "activity",
    title: "MLOps & LLMOps",
    body: "Pipelines that track quality, catch drift, control cost and version every model in production.",
    tags: ["Evals", "Drift alerts"],
  },
] as const;

export const processSteps = [
  {
    title: "Discovery & Business Case",
    body: "Workshops with leadership and process owners agree the problem, the outcome and the metric that proves it. Nothing is built without a business case.",
    output: "Signed business case and success metric",
  },
  {
    title: "Data & infrastructure review",
    body: "We map the data the system needs, who owns it, its quality and the infrastructure it has to run on.",
    output: "Data readiness report",
  },
  {
    title: "Architecture & governance design",
    body: "Model choice, integration points, access rules, approval gates and logging are designed together.",
    output: "Architecture and controls sign-off",
  },
  {
    title: "Build & integration",
    body: "Short cycles with demos against real scenarios, connected to the systems your teams already use.",
    output: "Working system in a staging environment",
  },
  {
    title: "Testing & validation",
    body: "Evaluation suites, red-team prompts, load tests and user acceptance with the people who will rely on it.",
    output: "Evaluation report and go-live approval",
  },
  {
    title: "Deployment & change management",
    body: "Staged rollout, training and clear escalation routes so adoption follows the launch.",
    output: "Live system and trained owners",
  },
  {
    title: "Monitoring, support & scale",
    body: "Drift, quality and cost are watched continuously, with retraining and new use cases planned on a schedule.",
    output: "Monthly performance review",
  },
];

export const enterpriseFaqs: FaqItem[] = [
  {
    q: "What is enterprise AI development?",
    a: "Designing, building and operating AI systems for larger organisations: systems that connect to existing platforms, meet security and compliance requirements, scale across departments and are measured against business outcomes.",
  },
  {
    q: "How is it different from a custom AI project?",
    a: "The model is usually the smaller part. Enterprise work adds governance, access control, audit trails, integration with legacy systems and an operating model for after launch.",
  },
  {
    q: "How long does an enterprise AI project take?",
    a: "It depends on scope and data readiness. We agree a first production milestone during discovery and plan the rest in phases, so you see working software early.",
  },
  {
    q: "How do you handle data security and compliance?",
    a: "Least-privilege access, PII redaction, encrypted storage, private deployment where required and full logging. Controls are designed alongside the architecture, not added at the end.",
  },
  {
    q: "Can it run on our private cloud or on-premise?",
    a: "Yes. We can deploy open-weight models inside your own environment or use managed models through your existing cloud agreements.",
  },
  {
    q: "What happens after the system goes live?",
    a: "We hand over evaluation suites, dashboards and runbooks, and can stay on for monitoring, retraining and new use cases under a support plan.",
  },
];
