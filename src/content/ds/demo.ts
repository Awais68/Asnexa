/**
 * Reference content for /design-system.
 *
 * This is real ASNEXA copy, not lorem: the demo page doubles as the writing
 * reference, so tone, specificity and length are all part of what it shows.
 *
 * Claims rule in practice — nothing here asserts a number we cannot show the
 * working for. Availability and coverage are phrased as design intent
 * ("by design", "targeted", "agreed per engagement") rather than as measured
 * guarantees, and each statistic carries the note that qualifies it.
 */
import type {
  BentoTile,
  Capability,
  Challenge,
  FaqEntry,
  LogoItem,
  Phase,
  PullQuote,
  ShowcaseItem,
  Stat,
} from "./kit-types";
import type { HeroContent } from "@/components/archetypes/types";

export const demoStats: Stat[] = [
  {
    value: 7,
    label: "Blockers planned for up front",
    note: "The failure patterns we design against before any model code is written.",
  },
  {
    value: 5,
    suffix: " phases",
    label: "From discovery to handover",
    note: "Each phase has one named output, so progress is visible without a status meeting.",
  },
  {
    value: 100,
    suffix: "%",
    label: "Decisions written down",
    note: "By design: every architecture and data choice lands in a document you keep.",
  },
];

export const demoLogos: LogoItem[] = [
  { name: "Kubernetes", logo: "siKubernetes" },
  { name: "PostgreSQL", logo: "siPostgresql" },
  { name: "Snowflake", logo: "siSnowflake" },
  { name: "Terraform", logo: "siTerraform" },
  { name: "Grafana", logo: "siGrafana" },
  { name: "Apache Kafka", logo: "siApachekafka" },
  { name: "Redis", logo: "siRedis" },
  { name: "Docker", logo: "siDocker" },
  { name: "GitHub Actions", logo: "siGithubactions" },
  { name: "Salesforce", logo: "siSalesforce" },
  { name: "Twilio", logo: "siTwilio" },
  { name: "Vercel", logo: "siVercel" },
];

export const demoMarquee = [
  "Retrieval-augmented generation",
  "Agent orchestration",
  "Human-in-the-loop review",
  "Evaluation Harnesses",
  "Audit trails",
  "Cost telemetry",
  "Role-based access",
  "Drift monitoring",
];

export const demoChallenges: Challenge[] = [
  {
    title: "Nobody Owns the Data the Model Needs",
    body: "The documents exist, but they sit in four systems with four access models and no agreed source of truth. Retrieval quality is capped by that before a single prompt is written.",
    answer: "We name a data owner per source and agree a single canonical set in week one.",
  },
  {
    title: "The Pilot Was Never Designed to Survive",
    body: "A notebook that convinced the board becomes the thing operations depend on. There is no deployment path, no rollback and no test that would catch a regression.",
    answer: "Prototypes are built on the deployment path they will ship through, or thrown away on purpose.",
  },
  {
    title: "Quality Is Argued, Not Measured",
    body: "Without an evaluation set, every release becomes a debate about whether the output 'feels' better, and nobody can prove a change was an improvement.",
    answer: "A graded evaluation set is written with your experts before build, then run on every change.",
  },
  {
    title: "Integration Is Treated as the Last Mile",
    body: "The legacy system turns out to have no API, a nightly batch window and a permissions model that predates the team maintaining it.",
    answer: "Integration spikes happen in discovery, so constraints shape the design instead of ambushing it.",
  },
  {
    title: "Nobody Can Explain a Given Answer",
    body: "When a regulator, a customer or an auditor asks why the system said what it said, the answer is a shrug and a screenshot.",
    answer: "Every response is traced to its sources, prompt version and model version, and kept.",
  },
  {
    title: "Cost Appears Only on the Invoice",
    body: "Token spend scales with adoption, which means success is indistinguishable from a billing incident until the month closes.",
    answer: "Per-feature cost telemetry and budget alarms ship with the first release, not after the first surprise.",
  },
  {
    title: "The Team Is Handed a System They Cannot Run",
    body: "The build team leaves, and with them the only working knowledge of how to tune a prompt, roll back a model or read the traces.",
    answer: "Handover is a phase with its own output: runbooks, dashboards and two weeks of paired operation.",
  },
];

export const demoCapabilities: Capability[] = [
  {
    title: "Agentic Workflow Design",
    body: "We map the decision a person makes today, then design the agent around it: the tools it may call, the steps it may take alone, and the point at which it must stop and ask.",
    icon: "workflow",
    tags: ["Tool schemas", "Handoff rules", "Escalation paths"],
  },
  {
    title: "Retrieval Engineering",
    body: "Ingestion, chunking, embedding choice and re-ranking, tuned against your own questions rather than a public benchmark, with citations surfaced in the answer.",
    icon: "database",
    tags: ["Hybrid search", "Re-ranking", "Citations"],
  },
  {
    title: "Evaluation Harnesses",
    body: "A graded question set your experts agree with, wired into CI so a prompt change, a model upgrade or a new data source has to clear the bar before release.",
    icon: "gauge",
    tags: ["Golden sets", "Regression gates", "Human review"],
  },
  {
    title: "MLOps and Deployment",
    body: "Reproducible pipelines, versioned prompts and models, staged rollouts and a rollback that has been tested rather than assumed.",
    icon: "layers",
    tags: ["CI/CD", "Versioning", "Staged Rollout"],
  },
  {
    title: "Observability and Cost Control",
    body: "Traces for every call, quality and latency dashboards your team reads, and per-feature cost telemetry with alarms before the invoice arrives.",
    icon: "radar",
    tags: ["Tracing", "Dashboards", "Budget alarms"],
  },
  {
    title: "Governance and Access",
    body: "Role-based access, redaction at ingestion, data residency decided deliberately, and an audit trail that answers the question an auditor will actually ask.",
    icon: "shield",
    tags: ["RBAC", "Redaction", "Audit trail"],
  },
];

export const demoPhases: Phase[] = [
  {
    title: "Discovery",
    body: "We sit with the people doing the work, map the workflow end to end, and agree what a good outcome looks like in numbers you already track.",
    output: "Workflow map, success measures and a named owner per data source.",
    duration: "1–2 weeks",
  },
  {
    title: "Architecture and Evaluation Design",
    body: "The system is designed on paper first: data flow, tool boundaries, access model and the graded question set that will decide whether it works.",
    output: "Architecture decision record and a signed-off evaluation set.",
    duration: "1–2 weeks",
  },
  {
    title: "Prototype on the Real Path",
    body: "A narrow slice is built on the infrastructure it will ship through, tested against real scenarios, and judged against the evaluation set rather than a demo script.",
    output: "Working slice, evaluation results and a revised estimate.",
    duration: "3–5 weeks",
  },
  {
    title: "Build and Harden",
    body: "Iterative delivery in short cycles: integration, access control, tracing, cost telemetry and the failure handling that production actually needs.",
    output: "Release candidate with tests, dashboards and runbooks.",
    duration: "6–12 weeks",
  },
  {
    title: "Staged Rollout",
    body: "Release to a small group behind a flag, watch the traces and the evaluation scores, then widen the audience once the numbers hold.",
    output: "Production system, monitoring in place and a tested rollback.",
    duration: "2–4 weeks",
  },
  {
    title: "Handover and Operation",
    body: "Your team operates the system while we pair with them: tuning prompts, reading traces, running an evaluation cycle and extending a tool.",
    output: "Runbooks, training sessions and an agreed support model.",
    duration: "2–3 weeks",
  },
];

export const demoFaqs: FaqEntry[] = [
  {
    q: "What does ASNEXA build?",
    a: "Production AI systems: agentic workflows, retrieval assistants that answer from your own approved sources, voice agents, and the MLOps around them — pipelines, evaluations, observability and access control. We also build the web and mobile products those systems live inside.",
  },
  {
    q: "How is an agentic system different from a chatbot?",
    a: "A chatbot answers. An agentic system decides and acts: it chooses which tool to call, carries state across steps, and stops to ask a person when a step is outside its remit. The engineering difference is mostly in the guardrails — tool schemas, handoff rules and audit trails.",
  },
  {
    q: "Do you work with our existing cloud and data stack?",
    a: "Yes. We build against what you already run — your cloud, your warehouse, your identity provider — and confirm the constraints during discovery rather than designing around assumptions.",
  },
  {
    q: "How do you measure whether the system is any good?",
    a: "With a graded evaluation set written with your own subject-matter experts before the build starts. It runs on every change in CI, so a prompt edit or a model upgrade has to clear an agreed bar before it reaches users.",
  },
  {
    q: "Who owns the models, prompts and code?",
    a: "You do. Prompts, evaluation sets, infrastructure code and application code are delivered in your repositories, and the architecture decisions are written down in documents you keep.",
  },
  {
    q: "What happens after launch?",
    a: "Handover is a delivery phase, not an email. Your team operates the system while we pair with them on tuning, evaluation cycles and reading traces, and the support model after that is agreed in writing.",
  },
  {
    q: "Can you work with regulated data?",
    a: "We design for it: redaction at ingestion, role-based access, deliberate data-residency choices and a retained audit trail. The specific controls depend on your regime, and we agree them with your compliance team during discovery.",
  },
  {
    q: "How quickly can we see something working?",
    a: "A narrow prototype on the real deployment path is typically the third phase of the engagement. We give a timeline after discovery rather than quoting one before we understand the workflow.",
  },
];

export const demoShowcase: ShowcaseItem[] = [
  {
    index: "01",
    title: "Intake Triage for a Clinical Network",
    body: "Referral documents arrive as PDFs and faxes. The system extracts the fields the scheduler needs, flags anything incomplete, and routes the rest for human confirmation.",
    image: { photoKey: "industry-healthcare", alt: "Reception desk in a bright modern clinic" },
    tags: ["Document AI", "Human-in-the-loop"],
  },
  {
    index: "02",
    title: "Claims Assistant for an Insurer",
    body: "Adjusters ask questions in plain language and get answers cited to the policy wording, with the clause shown alongside so the reasoning can be checked.",
    image: { photoKey: "industry-insurance", alt: "An insurance adviser going through documents with a client" },
    tags: ["RAG", "Citations", "Audit trail"],
  },
  {
    index: "03",
    title: "Shipment Exception Agent",
    body: "When a delivery slips, the agent gathers the carrier status, decides whether the customer needs telling, drafts the message and hands borderline cases to a person.",
    image: { photoKey: "industry-transportation", alt: "Freight trucks on a highway at dusk" },
    tags: ["Agentic workflow", "Escalation"],
  },
  {
    index: "04",
    title: "Plant Maintenance Copilot",
    body: "Technicians query decades of maintenance logs from the floor and get the procedure, the part number and the last three times the same fault appeared.",
    image: { photoKey: "industry-manufacturing", alt: "Production line inside a manufacturing plant" },
    tags: ["Retrieval", "Mobile"],
  },
];

export const demoTiles: BentoTile[] = [
  {
    title: "Reference Architecture",
    body: "The shape every engagement starts from: retrieval, tools, evaluation and observability as first-class layers.",
    icon: "network",
    span: "2x1",
    href: "/design-system",
  },
  {
    title: "Evaluation First",
    body: "A graded question set before the build, wired into CI after it.",
    icon: "gauge",
  },
  {
    title: "Governance Built In",
    body: "Access, redaction and audit decided in design, not retrofitted.",
    icon: "lock",
  },
  {
    title: "Operating Model",
    body: "Runbooks, dashboards and paired operation, so your team can run what we built.",
    icon: "compass",
    span: "2x1",
  },
  {
    title: "Phases, each with one output",
    icon: "layers",
    stat: { value: 6, label: "Delivery phases", note: "Each with a named output." },
  },
  {
    title: "Platform Integrations",
    image: { photoKey: "service-mcp-integrations", alt: "Network cabling in a server rack" },
    body: "Built against the systems you already run.",
  },
];

export const demoQuote: PullQuote = {
  text: "Enterprise AI rarely fails on the model. It fails on the foundations underneath it — ownership, evaluation, integration and the operating model for the day after launch.",
  attribution: "ASNEXA engineering principles",
};

/** One hero per archetype, so the demo page shows six genuinely different pages. */
export const demoHeroes: Record<"A" | "B" | "C" | "D" | "E" | "F", HeroContent> = {
  A: {
    eyebrow: "Agentic systems",
    titleLines: ["Agents That Act", "Inside Your"],
    accentLine: "Actual Systems.",
    lead: "We design the decision first and the model second: which tools the agent may call, what it may do alone, and the point at which it has to stop and ask a person.",
    primary: { label: "Request a Consultancy Session", href: "/contact" },
    secondary: { label: "See the architecture", href: "/design-system" },
    chips: ["Tool schemas", "Handoff rules", "Audit trails"],
    image: { photoKey: "service-ai-automation", alt: "Team mapping a workflow with sticky notes on a glass wall" },
  },
  B: {
    eyebrow: "Platform overview",
    titleLines: ["One Platform,"],
    accentLine: "Four Load-Bearing Layers.",
    lead: "Retrieval, tools, evaluation and observability are designed together. Leave one out and the system works in the demo and fails in the quarter.",
    primary: { label: "Explore the platform", href: "/design-system" },
    secondary: { label: "Talk to an engineer", href: "/contact" },
  },
  C: {
    eyebrow: "Case snapshots",
    titleLines: ["Work, in the Order"],
    accentLine: "It Actually Happened.",
    lead: "Four engagements, each described by the workflow it changed rather than the technology it used.",
    primary: { label: "Discuss your workflow", href: "/contact" },
  },
  D: {
    eyebrow: "Enterprise AI, engineered",
    titleLines: ["AI Systems Built", "to Survive"],
    accentLine: "Contact With Production.",
    lead: "ASNEXA designs, ships and hands over agentic AI for teams who have to answer for what it does — with evaluation, tracing and governance in the architecture from day one.",
    primary: { label: "Book an assessment", href: "/contact" },
    secondary: { label: "How we deliver", href: "/design-system" },
    chips: ["Evaluated before release", "Traced end to end", "Handover is a phase"],
  },
  E: {
    eyebrow: "Point of view",
    titleLines: ["The Model Is the", "Easy Part of"],
    accentLine: "Enterprise AI.",
    lead: "Every stalled AI programme we have been called into had a working model and a missing foundation. The interesting engineering is almost never in the prompt.",
    primary: { label: "Read how we work", href: "/design-system" },
    secondary: { label: "Start a conversation", href: "/contact" },
  },
  F: {
    eyebrow: "How we deliver",
    titleLines: ["Six Phases.", "One Output"],
    accentLine: "Each.",
    lead: "Every phase hands over something you keep — a map, a decision record, an evaluation set, a runbook — so progress is visible without a status meeting.",
    primary: { label: "See a sample plan", href: "/contact" },
    secondary: { label: "Ask a question", href: "/contact" },
    image: { photoKey: "service-ai-consulting", alt: "Strategy workshop with notes across a whiteboard" },
  },
};
