/**
 * Homepage content. Archetype D (full-bleed 3D scene hero) — one of the two
 * pages allowed a WebGL scene.
 *
 * Twelve sections: hero, platform strip, eight services, the principle,
 * industries rail, interactive demo, ROI calculator, process, figures,
 * testimonials, FAQ, CTA.
 *
 * Every figure on this page is a design target or an input to the visitor's
 * own arithmetic, never a measured client result — we have no delivered
 * engagements to quote yet, and the copy says so where it matters.
 */
import type {
  BentoTile,
  FaqEntry,
  LogoItem,
  Phase,
  ShowcaseItem,
  Stat,
  Testimonial,
} from "@/content/ds/kit-types";
import type { HeroContent } from "@/components/archetypes/types";
import { pageHeroes } from "../hero";

export const homeHero: HeroContent = {
  eyebrow: "Applied AI studio",
  titleLines: ["Software That", "Decides, Drafts"],
  accentLine: "and Hands Back.",
  lead:
    "We build the unglamorous half of applied AI: the retrieval that cites its source, the agent that knows when to stop, the audit trail that survives a review. Then the web and mobile products that put it in front of people.",
  primary: { label: "Request a Consultancy Session", href: "/contact" },
  secondary: { label: "See it working", href: "#demo" },
  chips: ["Evaluated before release", "Your data stays yours", "Built to hand over"],
  media: pageHeroes.home,
};

export const orbitLabels = [
  "Retrieval",
  "Tool calls",
  "Evaluation",
  "Audit trail",
  "Handover",
];

/** Platforms we build against. Not customers, not partners, not endorsements. */
export const platformLogos: LogoItem[] = [
  { name: "PostgreSQL", logo: "siPostgresql" },
  { name: "Kubernetes", logo: "siKubernetes" },
  { name: "Twilio", logo: "siTwilio" },
  { name: "Salesforce", logo: "siSalesforce" },
  { name: "Snowflake", logo: "siSnowflake" },
  { name: "Redis", logo: "siRedis" },
  { name: "Docker", logo: "siDocker" },
  { name: "Grafana", logo: "siGrafana" },
  { name: "Apache Kafka", logo: "siApachekafka" },
  { name: "GitHub Actions", logo: "siGithubactions" },
  { name: "Terraform", logo: "siTerraform" },
  { name: "Vercel", logo: "siVercel" },
];

/**
 * Eight services, as a bento grid. Spans are chosen so the grid never resolves
 * to four identical rows, and every tile carries a photograph so the grid is
 * not eight icons on eight identical panels.
 *
 * A tile only carries an `href` when that service page actually exists. The
 * three without one render as labelled cards with a "Page soon" chip — the
 * same rule the navigation follows, so nothing on this site links into a 404.
 */
export const serviceTiles: BentoTile[] = [
  {
    title: "AI voice agents",
    image: { photoKey: "service-ai-voice-agents", alt: "A headset resting beside a laptop on a desk" },
    body: "Inbound and outbound calls with a scripted escalation path, so the agent hands to a person on the turn it should.",
    icon: "mic",
    span: "2x1",
    href: "/services/ai-voice-agents",
  },
  {
    title: "RAG assistants",
    image: { photoKey: "chat-vs-rag", alt: "Rows of labelled ring binders on an office shelf" },
    body: "Answers drawn only from sources you approved, each one returned with the passage it came from.",
    icon: "database",
    href: "/services/rag-chatbots",
  },
  {
    title: "AI chatbots",
    image: { photoKey: "service-ai-chatbots", alt: "A person holding a smartphone mid-conversation" },
    body: "Narrow conversational flows for a job with a known shape — booking, triage, status, renewal.",
    icon: "bot",
    href: "/services/ai-chatbots",
  },
  {
    title: "Multi-Agent Orchestration",
    image: { photoKey: "service-mcp-integrations", alt: "Bundled network cables patched between ports" },
    body: "A planner, a tool list and explicit handoff rules. Fewer agents than the diagram suggests, deliberately.",
    icon: "network",
    span: "1x2",
    // No page for this service yet — no href, so the tile renders as a
    // labelled card rather than a link into a 404.
  },
  {
    title: "Workflow automation",
    image: { photoKey: "service-ai-automation", alt: "A person mapping a process on a whiteboard" },
    body: "The back-office path between four systems that currently runs on a spreadsheet and a reminder.",
    icon: "workflow",
    href: "/services/ai-automation",
  },
  {
    title: "MLOps & evaluation",
    image: { photoKey: "insights-evals", alt: "A close-up of an analogue gauge" },
    body: "An evaluation set before a prompt, a regression gate before a release, drift watched after one.",
    icon: "gauge",
    span: "2x1",
    // No page for this service yet — no href, so the tile renders as a
    // labelled card rather than a link into a 404.
  },
  {
    title: "Data & retrieval engineering",
    image: { photoKey: "insights-retrieval", alt: "A wooden card-index drawer pulled open" },
    body: "Ingestion, chunking and the vector store that decides whether any of the above can work at all.",
    icon: "layers",
    // No page for this service yet — no href, so the tile renders as a
    // labelled card rather than a link into a 404.
  },
  {
    title: "Web & mobile product",
    image: { photoKey: "service-web-development", alt: "A laptop open on a wooden desk" },
    body: "The interface, the admin, the permissions and the onboarding — the part users actually touch.",
    icon: "boxes",
    href: "/services/web-development",
  },
];

/** The principle the whole studio is organised around. */
export const principle = {
  eyebrow: "How we think about it",
  title: "Machine-Read.",
  accent: "Human-Signed.",
  body: [
    "A model is very good at reading everything and very bad at being accountable for any of it. So we split the work along that line. The machine reads, retrieves, drafts, ranks and flags — at a volume no team would attempt by hand. A person signs.",
    "In practice that means every system we ship has a named point where a human decision is recorded: an approval, an override, a rejection with a reason. The output is not the end of the process. The signature is.",
    "It also means we would rather ship a narrow system that defers often than a broad one that guesses confidently. A system that escalates is annoying for a week. A system that invents is a liability for a year.",
  ],
  figure: {
    photoKey: "home-principle",
    alt: "A person at a desk reviewing printed documents and signing one of them",
  },
  pillars: [
    {
      title: "The Machine Reads",
      body: "Retrieval over your approved sources, extraction from the documents nobody has time to open, a first draft in seconds.",
      icon: "radar" as const,
    },
    {
      title: "The Human Signs",
      body: "An explicit approval step, recorded with who, when and on what version — not a checkbox buried in a log.",
      icon: "shield" as const,
    },
    {
      title: "Both Are Legible",
      body: "Every answer carries its sources, every action its trace. If you cannot explain an output, you cannot defend it.",
      icon: "activity" as const,
    },
  ],
};

/** Industries rail (archetype C). Each one names a workflow, not a market. */
export const industryRail: ShowcaseItem[] = [
  {
    index: "01",
    title: "Healthcare",
    body: "After-hours booking calls answered, triaged against your rules and summarised for the front desk before the morning shift.",
    tags: ["Intake", "Scheduling", "Clinical escalation"],
    image: { photoKey: "industry-healthcare", alt: "A hospital corridor with waiting benches" },
    href: "/industries/healthcare",
  },
  {
    index: "02",
    title: "Financial services",
    body: "Document-heavy onboarding: extract, cross-check against policy, and route the exceptions to the person who can decide.",
    tags: ["KYC packs", "Policy checks", "Exception routing"],
    image: { photoKey: "industry-finance", alt: "A person reviewing financial documents beside a laptop" },
    href: "/industries/finance",
  },
  {
    index: "03",
    title: "Insurance",
    body: "First-notice-of-loss captured in one call, enriched from the policy record, and handed to adjusters pre-sorted.",
    tags: ["FNOL", "Policy lookup", "Adjuster handover"],
    image: { photoKey: "industry-insurance", alt: "Two people shaking hands across a desk during a consultation" },
    href: "/industries/insurance",
  },
  {
    index: "04",
    title: "Manufacturing",
    body: "Maintenance logs, shift notes and supplier emails turned into one searchable record a planner can actually query.",
    tags: ["Shift handover", "Maintenance history", "Supplier email"],
    image: { photoKey: "industry-manufacturing", alt: "Industrial machinery on a factory floor" },
    href: "/industries/manufacturing",
  },
  {
    index: "05",
    title: "Transportation & logistics",
    body: "Where-is-my-load answered from the telematics feed, with the exceptions a dispatcher needs surfaced first.",
    tags: ["Track and trace", "Exception queues", "Driver comms"],
    image: { photoKey: "industry-transportation", alt: "Two freight trucks on a motorway" },
    href: "/industries/transportation",
  },
  {
    index: "06",
    title: "Retail & E-Commerce",
    body: "Order, returns and stock questions handled end to end, with a hard stop before anything touches a refund.",
    tags: ["Order status", "Returns", "Refund guardrails"],
    image: { photoKey: "industry-retail", alt: "The interior of a department store with clothing displays" },
    href: "/industries/retail",
  },
];

/** Delivery process. Durations are ranges because every engagement differs. */
export const processPhases: Phase[] = [
  {
    title: "Map the Workflow",
    body: "We sit with the people doing the work and write down what actually happens, including the steps that are not in any process document.",
    output: "A workflow map with the decision points marked, and an agreed definition of done.",
    duration: "1–2 weeks",
  },
  {
    title: "Build the Evaluation Set",
    body: "Before any prompt: fifty to two hundred real cases with the right answer attached, including the awkward ones. This is the part most projects skip and later regret.",
    output: "A versioned evaluation set and a baseline score to beat.",
    duration: "1–2 weeks",
  },
  {
    title: "Narrow Prototype",
    body: "One workflow, one channel, real data, no integrations yet. The goal is to find out whether the approach works before anything is wired in.",
    output: "A working prototype scored against the evaluation set, and a go / no-go recommendation.",
    duration: "2–4 weeks",
  },
  {
    title: "Integrate and Guard",
    body: "Connect the systems of record, add the approval steps, the rate limits and the refusal paths. Decide what the system is not allowed to do alone.",
    output: "A staged environment with audit logging and the guardrail list signed off.",
    duration: "3–6 weeks",
  },
  {
    title: "Staged Rollout",
    body: "A share of traffic, watched. We compare against the baseline, keep the human in the loop, and widen only when the numbers hold.",
    output: "Production rollout plan, monitoring dashboards and an agreed rollback trigger.",
    duration: "2–4 weeks",
  },
  {
    title: "Hand Over",
    body: "Documentation, runbooks and a working session with your team on how to change prompts, re-run evaluations and read the traces.",
    output: "Runbook, architecture notes and a team that can operate it without us.",
    duration: "1–2 weeks",
  },
];

/**
 * Figures. Each is a design target or a stated intent — not a measurement of
 * past client work, which is why every `note` says what the number is.
 */
export const homeStats: Stat[] = [
  {
    value: 6,
    suffix: " weeks",
    label: "To a scored prototype",
    note: "Typical target from kick-off to a prototype measured against a real evaluation set. Agreed per engagement.",
  },
  {
    value: 200,
    label: "Cases in a starting eval set",
    note: "Upper end of the range we aim for before writing a prompt. Smaller workflows need fewer.",
  },
  {
    value: 100,
    suffix: "%",
    label: "Of answers carry sources",
    note: "A design rule in every retrieval system we build, enforced in the response schema — not an uptime or accuracy claim.",
  },
  {
    value: 1,
    label: "Named human approver",
    note: "Minimum per automated decision path, by design. Some workflows need several.",
  },
];

/**
 * Testimonials. All placeholder: AsNexa has no approved client quotes yet, and
 * the `status` field makes the card say so on screen rather than leaving a
 * reader to assume otherwise.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      "The evaluation set was the uncomfortable part. Writing down the right answer for two hundred cases showed us we disagreed internally about half of them.",
    attribution: "Operations lead · regulated services",
    status: "placeholder",
  },
  {
    quote:
      "It escalates more than we expected and we have stopped seeing that as a defect. The calls it does finish, it finishes properly.",
    attribution: "Head of customer service · multi-site retail",
    status: "placeholder",
  },
  {
    quote:
      "The handover was real. Our own engineers changed the retrieval configuration in the second month without calling anyone.",
    attribution: "Engineering manager · logistics",
    status: "placeholder",
  },
];

export const homeFaqs: FaqEntry[] = [
  {
    q: "What size of engagement do you take on?",
    a: "From a two-week assessment of one workflow up to a multi-quarter build with an embedded team. The common thread is a workflow specific enough to write an evaluation set for. If a brief is 'add AI to our product', the first piece of work is narrowing it.",
  },
  {
    q: "Do you need our data to start?",
    a: "Not to scope the work. We can map the workflow and design the evaluation set from redacted examples and conversations with the people doing the job. We need real data to build against it, under whatever handling terms you require, and we prefer a limited extract over a full copy.",
  },
  {
    q: "Will the model be trained on our information?",
    a: "No. We build retrieval systems: your content is indexed and retrieved at request time, not folded into model weights. Where we use third-party model providers, we configure the no-training options their terms offer and record which provider sees what in the architecture notes.",
  },
  {
    q: "What happens if the AI gets something wrong?",
    a: "The question is answered during design, not after an incident. Every automated path gets a refusal condition, an escalation route and a human approval step for anything consequential. We also keep the traces, so a wrong answer can be traced back to the retrieved source and the prompt version that produced it.",
  },
  {
    q: "Can you work with our existing stack?",
    a: "That is usually most of the work. We integrate against the systems of record you already have — CRM, telephony, ticketing, ERP, data warehouse — through their APIs, webhooks or an MCP server we write for them. We will tell you early if a system has no sane integration path.",
  },
  {
    q: "What does the handover actually include?",
    a: "Source code and infrastructure definitions in your repositories, the evaluation set and its history, runbooks for the operational tasks, architecture notes explaining the decisions, and a working session with your engineers. The test of a good handover is that your team can change the system without us.",
  },
  {
    q: "Are the figures on this site measured results?",
    a: "No, and they are labelled. The numbers here are design targets and engagement intents; the calculator works from the numbers you type in. We will not publish a client outcome until a client has agreed to it in writing.",
  },
];

export const homeCta = {
  title: "Tell Us About the Workflow,",
  accent: "Not the Technology.",
  body:
    "Describe the job you want done and who is doing it today. We will come back with whether AI is the right tool for it, and what the first narrow slice should be.",
  primary: { label: "Request a Consultancy Session", href: "/contact" },
  secondary: { label: "Read how we work", href: "/about" },
  footnote: "No sales sequence. One conversation, and an honest answer about fit.",
};
