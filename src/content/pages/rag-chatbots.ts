/**
 * RAG Chatbots service page content — the bespoke /services/rag-chatbots page.
 *
 * House rules this file keeps to (same as voice-agents.ts):
 *  - every figure carries a `note`, and anything we cannot independently
 *    verify is phrased as a target or an engagement term, never as a measured
 *    result
 *  - no invented client, logo, testimonial or named person
 *  - the hero conversation and the retrieval trace are labelled as
 *    illustrative where they appear
 *
 * Images: each slot is used exactly once on the page. `photoKey` slots resolve
 * through src/content/photos.json (Unsplash, via scripts/unsplash-sync.mjs);
 * `src` slots are local files in public/services/rag-chatbots: two renders from
 * public/agentic-ai/new, and the rest picked from public/set and checked by
 * perceptual hash against every other image under public/ (none reused).
 */
import type { FaqEntry, Phase, Stat } from "@/content/ds/kit-types";

/** A photo slot: either an Unsplash manifest key or a local file. */
export type RagMedia = { photoKey: string; alt: string } | { src: string; alt: string };

const LOCAL = "/services/rag-chatbots";

/* ──────────────────────────────── 1 · hero ──────────────────────────────── */

export const ragHero = {
  eyebrow: "Applied AI · Retrieval-augmented chatbots",
  titleLines: ["Chatbots That Answer", "From Your Documents"],
  accentLine: "and Show Where It Came From.",
  lead:
    "We build RAG chatbots that read your policies, manuals, help centre and contracts, answer in plain language, link the exact passage they used, and say so when the answer isn't there. For customers and for your own team, on your website, in Slack or Teams, or inside your product.",
  primary: { label: "Scope a RAG chatbot", href: "/contact" },
  secondary: { label: "See how retrieval works", href: "#retrieval-loop" },
  chips: ["Cites the source passage", "Refuses when unsure", "Permission-aware answers"],
};

/** The scripted conversation the hero widget plays. Illustrative. */
export interface DemoTurn {
  from: "user" | "bot";
  text: string;
  /** Source chips shown under a bot answer. */
  sources?: { doc: string; where: string }[];
}

export const ragDemo: DemoTurn[] = [
  { from: "user", text: "Can I return a jacket I bought on sale six weeks ago?" },
  {
    from: "bot",
    text: "Sale items can be returned within 30 days, so a purchase from six weeks ago is outside the window. You can still request store credit if the item is unworn.",
    sources: [
      { doc: "Returns Policy v4.2", where: "§3.1 Sale items" },
      { doc: "Store Credit FAQ", where: "Q7" },
    ],
  },
  { from: "user", text: "Do you ship to Norway?" },
  {
    from: "bot",
    text: "I can't find shipping rules for Norway in the documents I have access to, so I won't guess. I've passed this to the support team, and they'll reply by email.",
  },
];

/* ─────────────────────────────── 2 · sub-nav ────────────────────────────── */

export const ragSubnav = [
  { label: "Services", href: "#services" },
  { label: "Challenges", href: "#challenges" },
  { label: "How it works", href: "#retrieval-loop" },
  { label: "Industries", href: "#industries" },
  { label: "Process", href: "#process" },
  { label: "Tech stack", href: "#stack" },
  { label: "FAQ", href: "#rag-faq" },
];

/* ───────────────────────────── 3 · what we build ────────────────────────── */

export interface RagService {
  title: string;
  body: string;
  tags: string[];
  media: RagMedia;
  /** Floated figure side: the angled clip mirrors with it. */
  side: "left" | "right";
  stat?: { value: string; label: string };
}

export const ragServices: RagService[] = [
  {
    title: "RAG chatbot development",
    body:
      "A complete assistant built around your approved content. It covers retrieval, the answer prompt, citations, refusal rules, escalation to a person and the chat interface. We start with one audience and one body of documents, such as support articles for customers or HR policy for staff, and get that to a measured quality bar before adding a second.",
    tags: ["Customer-facing", "Internal knowledge", "Citations", "Human handoff"],
    media: { src: `${LOCAL}/design-chat-sketch.webp`, alt: "A person taking notes beside a phone showing a chat assistant screen" },
    side: "left",
    stat: { value: "24/7", label: "Answers outside office hours" },
  },
  {
    title: "Knowledge base and ingestion pipeline",
    body:
      "Most bad RAG answers come from bad source data, not from the model. We audit what you have: duplicates, outdated versions, scanned PDFs and tables that lose their meaning when flattened. Then we build the pipeline that cleans, chunks and tags each source with owner, version and audience, and re-syncs it whenever the source changes.",
    tags: ["PDF and OCR", "SharePoint, Drive, Confluence", "Versioning", "Scheduled re-sync"],
    media: { src: `${LOCAL}/corpus-document-review.webp`, alt: "A man reviewing a long document on a large office monitor" },
    side: "right",
  },
  {
    title: "Multilingual RAG chatbots",
    body:
      "Your documents can stay in one language while your users ask in theirs. Cross-lingual retrieval finds the right English passage for an Arabic, Urdu or Spanish question, and the answer comes back in the user's language with the original citation intact. Every language you launch is tested against its own question set.",
    tags: ["English", "Arabic", "Urdu", "Spanish", "French", "German"],
    media: { src: `${LOCAL}/multilingual-chat.webp`, alt: "A woman reaching towards floating chat bubbles around an AI assistant" },
    side: "left",
  },
  {
    title: "Chatbot integration",
    body:
      "The assistant goes where the question is asked: a website widget, WhatsApp, Slack, Microsoft Teams, your help desk or an API your own product calls. It can also look things up in your live systems, like an order status in the CRM or a ticket in Zendesk, behind the same access rules a person on your team would have.",
    tags: ["Web widget", "WhatsApp", "Slack and Teams", "Zendesk, HubSpot, Salesforce", "REST API"],
    media: {
      src: `${LOCAL}/integration-api-console.webp`,
      alt: "An API delivery console showing a webhook payload and its delivery log",
    },
    side: "right",
  },
  {
    title: "Retrieval and language tuning",
    body:
      "Embedding search alone misses product codes, clause numbers and acronyms. We combine it with keyword search, rerank the results, rewrite vague follow-up questions so they stand on their own, and tune chunk sizes against your real queries. This is the layer where an assistant that is \"mostly right\" becomes one your team actually trusts.",
    tags: ["Hybrid search", "Reranking", "Query rewriting", "Metadata filters"],
    media: { src: `${LOCAL}/nlp-typing-question.webp`, alt: "Hands typing a question into an AI search bar on a laptop" },
    side: "left",
  },
  {
    title: "Evaluation, maintenance and support",
    body:
      "After launch we track answer accuracy, citation quality, refusals and unanswered questions every week. Unanswered questions show you where your documentation has gaps, so you know exactly what to write next. Model upgrades are run against your evaluation set before they reach users, never after.",
    tags: ["Evaluation suite", "Drift alerts", "Gap reports", "Model upgrades"],
    media: { src: `${LOCAL}/maintenance-team-review.webp`, alt: "A team gathered around a monitor reviewing results together" },
    side: "right",
  },
];

/* ─────────────────────────── 4 · business challenges ────────────────────── */

export interface RagChallenge {
  problem: string;
  body: string;
  answer: string;
  icon: "database" | "shield" | "network" | "gauge" | "layers" | "lock";
}

export const ragChallenges: RagChallenge[] = [
  {
    problem: "The same questions, all day",
    body: "Support and HR answer the same fifty questions on repeat, and every answer is already written down somewhere.",
    answer: "The assistant answers them from the source and hands over only what's genuinely new.",
    icon: "layers",
  },
  {
    problem: "Answers nobody can verify",
    body: "A generic chatbot sounds confident whether it's right or not. Your compliance team can't sign off on that.",
    answer: "Every answer links the passage it came from, and if it can't find one, it doesn't answer.",
    icon: "shield",
  },
  {
    problem: "Knowledge scattered across tools",
    body: "Policies in SharePoint, procedures in Confluence, product specs in Drive, and the latest version is anyone's guess.",
    answer: "One index across every source, each chunk tagged with its version, owner and audience.",
    icon: "network",
  },
  {
    problem: "Slow onboarding",
    body: "New hires spend weeks asking colleagues where things are, and pull senior people away from their own work.",
    answer: "An internal assistant answers \"how do we do X here\" with a link to the procedure, on day one.",
    icon: "gauge",
  },
  {
    problem: "Sensitive content, wrong audience",
    body: "Salary bands, legal advice and draft policies can't leak into a customer chat or another department.",
    answer: "Retrieval respects the same permissions as the source system, checked on every query.",
    icon: "lock",
  },
  {
    problem: "Stale answers after an update",
    body: "The policy changed last month. The chatbot is still quoting the old version.",
    answer: "Sources re-sync automatically, and superseded versions are removed from retrieval.",
    icon: "database",
  },
];

/* ─────────────────────── 5 · the retrieval loop (3D + GSAP) ─────────────── */

export interface RetrievalStage {
  key: string;
  step: string;
  title: string;
  lead: string;
  body: string;
  points: string[];
  trace: string[];
}

export const retrievalStages: RetrievalStage[] = [
  {
    key: "ingest",
    step: "Stage 01",
    title: "Ingest",
    lead: "read every approved source",
    body:
      "Connectors pull documents from where they live. Each one is cleaned, split into passages that keep their headings and tables intact, and tagged with its source, version, owner and the audience allowed to see it.",
    points: ["PDF, Word, HTML, Markdown, OCR scans", "Structure-aware chunking", "Version and owner metadata", "Duplicate and stale detection"],
    trace: [
      "sync  sharepoint://policies   412 docs",
      "parse returns-policy-v4.2.pdf  38 chunks",
      "tag   audience=public owner=cx-ops",
      "skip  returns-policy-v4.1.pdf  superseded",
    ],
  },
  {
    key: "embed",
    step: "Stage 02",
    title: "Embed and index",
    lead: "turn passages into searchable meaning",
    body:
      "Each passage becomes a vector that captures its meaning, plus a keyword index for exact terms such as SKUs and clause numbers. Both are stored in a vector database you own, in the region your data has to stay in.",
    points: ["Embeddings chosen per language", "Keyword index alongside", "Region-pinned vector store", "Incremental re-indexing"],
    trace: [
      "embed 18,240 chunks   dim=1024",
      "index bm25 + hnsw     eu-west-1",
      "delta +38 / -36 since last sync",
      "ready p95 lookup 42ms",
    ],
  },
  {
    key: "retrieve",
    step: "Stage 03",
    title: "Retrieve and rerank",
    lead: "find the few passages that matter",
    body:
      "The question is rewritten so it stands on its own, filtered by what this user may see, and matched against both indexes. A reranker then keeps only the handful of passages that actually answer it.",
    points: ["Follow-up questions rewritten", "Permission filter first", "Hybrid search", "Cross-encoder reranking"],
    trace: [
      "query \"return jacket sale six weeks\"",
      "acl   role=customer  → 9,812 eligible",
      "hits  24 hybrid  → rerank → top 3",
      "best  Returns Policy §3.1  score .91",
    ],
  },
  {
    key: "answer",
    step: "Stage 04",
    title: "Answer and cite",
    lead: "say it plainly, or don't say it",
    body:
      "The model answers only from the retrieved passages and links each claim to its source. If the evidence is weak, it says it can't find the answer and hands over to a person. Every question, passage and answer is logged.",
    points: ["Grounded-only generation", "Inline citations", "Refusal under a confidence bar", "Full audit log"],
    trace: [
      "gen   grounded on 2 passages",
      "cite  [Returns Policy §3.1] [Credit FAQ Q7]",
      "check faithfulness .96  ≥ .85 ✓",
      "log   conv_7f3a  stored 90d",
    ],
  },
];

/* ───────────────────────────── 6 · industries ───────────────────────────── */

export interface RagIndustry {
  name: string;
  body: string;
  examples: string[];
  media: RagMedia;
}

export const ragIndustries: RagIndustry[] = [
  {
    name: "Healthcare",
    body: "Patient-facing answers from approved leaflets and clinic policies, and staff answers from clinical protocols. No diagnosis, and clear escalation rules.",
    examples: ["Appointment and prep questions", "Protocol lookup for staff", "Insurance and billing FAQs"],
    media: { src: `${LOCAL}/industry-healthcare.webp`, alt: "A doctor using a phone with medical assistant icons floating above it" },
  },
  {
    name: "Legal",
    body: "Search across precedents, clause libraries and internal memos, with every answer pinned to a paragraph a lawyer can check in one click.",
    examples: ["Clause and precedent search", "Contract Q&A", "Knowledge for junior associates"],
    media: { src: `${LOCAL}/industry-legal.webp`, alt: "A magnifying glass resting on a printed policy document" },
  },
  {
    name: "Finance",
    body: "Product terms, fee schedules and compliance manuals answered precisely, with the version date shown so nobody quotes last year's rate.",
    examples: ["Product and fee questions", "Compliance manual lookup", "Analyst research assistant"],
    media: { src: `${LOCAL}/industry-finance.webp`, alt: "Market price charts rising over a glowing circuit board" },
  },
  {
    name: "Retail and e-commerce",
    body: "Shoppers ask about sizing, returns, delivery and stock, and get answers grounded in your catalogue and policies rather than generic replies.",
    examples: ["Product and sizing Q&A", "Returns and delivery policy", "Order status via your API"],
    media: { src: `${LOCAL}/retail-catalogue.webp`, alt: "A storefront catalogue page listing coats with size, colour and price filters" },
  },
  {
    name: "Education",
    body: "Students and staff get answers from handbooks, course pages and admissions rules, in their own language and at any hour.",
    examples: ["Admissions and fees", "Course and timetable questions", "Staff policy assistant"],
    media: { src: `${LOCAL}/industry-education.webp`, alt: "A student asking a chat assistant on a phone while doing homework" },
  },
  {
    name: "SaaS and support",
    body: "Deflect repetitive tickets with answers from your docs and changelog, and give agents a copilot that drafts replies with sources attached.",
    examples: ["Docs-grounded support bot", "Agent reply copilot", "Release-note Q&A"],
    media: { src: `${LOCAL}/industry-support.webp`, alt: "A support agent with a headset beside a holographic chat assistant" },
  },
  {
    name: "HR and people teams",
    body: "Leave, benefits, expenses and onboarding answered from the current handbook, with sensitive policies visible only to the roles allowed to see them.",
    examples: ["Benefits and leave", "Onboarding assistant", "Policy lookup by role"],
    media: { src: `${LOCAL}/industry-hr.webp`, alt: "Colleagues working together at a shared table in a bright office" },
  },
];

/* ─────────────────────────────── 7 · process ────────────────────────────── */

export const ragPhases: Phase[] = [
  {
    title: "Define",
    body: "We look at the questions people really ask (tickets, chat logs, inbox) and the documents that should answer them, then pick one audience and one source set to start with.",
    output: "A scoped use case, a source inventory and a 100-question evaluation set",
    duration: "Week 1",
  },
  {
    title: "Prepare the knowledge",
    body: "Sources are cleaned, de-duplicated and connected. Owners are named for each document set, so someone is responsible when the content changes.",
    output: "A live ingestion pipeline and a source-quality report",
    duration: "Weeks 1–2",
  },
  {
    title: "Build retrieval and answers",
    body: "Indexing, hybrid search, reranking, the grounded answer prompt, citations and refusal rules, tuned against the evaluation set rather than by eye.",
    output: "A working assistant with an accuracy and faithfulness baseline",
    duration: "Weeks 2–4",
  },
  {
    title: "Integrate and secure",
    body: "The chosen channel, single sign-on, permission filters, escalation to a person, logging and retention, all reviewed with your security team.",
    output: "A security review pack and a staging deployment",
    duration: "Weeks 4–5",
  },
  {
    title: "Pilot",
    body: "A limited group uses it on real questions. We review the logs with you each week, fix retrieval misses and fill documentation gaps.",
    output: "A pilot report with measured accuracy, coverage and handoff rate",
    duration: "Weeks 5–7",
  },
  {
    title: "Launch and improve",
    body: "A gradual rollout with monitoring, then monthly evaluation runs, gap reports and model upgrades tested before they ship.",
    output: "A production assistant, dashboards and a run-book your team owns",
    duration: "Week 8 onward",
  },
];

/* ─────────────────────────────── 8 · tech stack ─────────────────────────── */

export const ragStack: { id: string; label: string; items: { name: string; note: string }[] }[] = [
  {
    id: "models",
    label: "Language models",
    items: [
      { name: "Claude", note: "Long context, strong grounding" },
      { name: "GPT-4.1 / GPT-5", note: "Broad tool ecosystem" },
      { name: "Gemini", note: "Multimodal documents" },
      { name: "Llama", note: "Self-hosted option" },
      { name: "Mistral", note: "EU-hosted option" },
      { name: "Cohere Command", note: "Retrieval-tuned" },
    ],
  },
  {
    id: "retrieval",
    label: "Retrieval and vector DBs",
    items: [
      { name: "pgvector", note: "Inside your Postgres" },
      { name: "Pinecone", note: "Managed, serverless" },
      { name: "Weaviate", note: "Hybrid search built in" },
      { name: "Qdrant", note: "Fast, self-hostable" },
      { name: "Elasticsearch", note: "Keyword + vector" },
      { name: "Cohere Rerank", note: "Cross-encoder reranking" },
    ],
  },
  {
    id: "orchestration",
    label: "Orchestration and evals",
    items: [
      { name: "LlamaIndex", note: "Ingestion and indexing" },
      { name: "LangChain / LangGraph", note: "Multi-step flows" },
      { name: "Unstructured", note: "PDF and table parsing" },
      { name: "Ragas", note: "Faithfulness metrics" },
      { name: "Langfuse", note: "Tracing and evals" },
      { name: "Hugging Face", note: "Open embedding models" },
    ],
  },
  {
    id: "channels",
    label: "Channels and integrations",
    items: [
      { name: "Web widget", note: "React, any CMS" },
      { name: "WhatsApp Business", note: "Customer messaging" },
      { name: "Slack and Teams", note: "Internal assistants" },
      { name: "Zendesk / Intercom", note: "Help-desk handoff" },
      { name: "Salesforce / HubSpot", note: "CRM lookups" },
      { name: "SharePoint / Confluence", note: "Source connectors" },
    ],
  },
  {
    id: "cloud",
    label: "Cloud and security",
    items: [
      { name: "AWS Bedrock", note: "Private model access" },
      { name: "Azure OpenAI", note: "Enterprise tenancy" },
      { name: "Google Vertex AI", note: "Regional hosting" },
      { name: "Cloudflare Workers", note: "Edge delivery" },
      { name: "SSO / SAML", note: "Identity-aware answers" },
      { name: "PII redaction", note: "Before anything is logged" },
    ],
  },
];

/* ──────────────────────────────── 9 · outcomes ──────────────────────────── */

export const ragOutcomes: { title: string; body: string; icon: "chart" | "gauge" | "radar" | "sparkles" | "activity" }[] = [
  {
    title: "Lower cost per answer",
    body: "Routine questions are answered without a person. Your team's time goes to the conversations that need judgement.",
    icon: "chart",
  },
  {
    title: "Faster, consistent answers",
    body: "Everyone gets the same answer from the same current source, in seconds, at 3am or during a launch-day spike.",
    icon: "gauge",
  },
  {
    title: "A map of your documentation gaps",
    body: "Every question the assistant couldn't answer is logged and grouped. That's your writing backlog, ranked by demand.",
    icon: "radar",
  },
  {
    title: "Answers you can defend",
    body: "Citations and audit logs mean compliance and legal can review exactly what was said, and why.",
    icon: "activity",
  },
  {
    title: "Knowledge that outlasts people",
    body: "What used to live in a few experts' heads becomes searchable, cited and available to the whole organisation.",
    icon: "sparkles",
  },
];

/* ──────────────────────────── 10 · every stage ──────────────────────────── */

export const ragStageMedia: RagMedia = {
  src: `${LOCAL}/stage-team-meeting.webp`,
  alt: "A team around a conference table with laptops, listening to a presenter",
};

/** The hero's decorative photo, behind the live chat widget. */
export const ragHeroMedia: RagMedia = {
  src: `${LOCAL}/hero-chat-assistant.webp`,
  alt: "A person at a laptop using a chatbot shown as floating glass message panels",
};

export const ragStages = [
  {
    title: "Startups",
    body: "A focused assistant on your docs or help centre, live in weeks, on a managed stack that keeps running costs predictable while you find out what users actually ask.",
  },
  {
    title: "Scale-Ups",
    body: "Multiple sources and channels, help-desk handoff, analytics and multilingual support, built so a second and third assistant reuse the same pipeline.",
  },
  {
    title: "Enterprises",
    body: "Permission-aware retrieval across SharePoint, Confluence and line-of-business systems, private model hosting, data residency and a review pack for your security board.",
  },
];

/* ────────────────────────────── 11 · why us ─────────────────────────────── */

export const ragWhy = [
  {
    title: "Evaluation before opinion",
    body: "We agree a question set with you in week one and report against it. \"It seems good\" is never the acceptance test.",
    icon: "gauge" as const,
  },
  {
    title: "Security from day one",
    body: "Permission filters, PII redaction, region-pinned storage and retention rules are designed in from the start, not bolted on before launch.",
    icon: "shield" as const,
  },
  {
    title: "You own everything",
    body: "Code, prompts, indexes and evaluation data live in your accounts. No lock-in to us or to a single model vendor.",
    icon: "lock" as const,
  },
];

export const ragStats: Stat[] = [
  {
    value: 100,
    suffix: "%",
    label: "Answers cited or refused",
    note: "By design. The assistant either links the passage it used or says it can't find one. It doesn't answer from memory.",
  },
  {
    value: 85,
    prefix: "≥",
    suffix: "%",
    label: "Faithfulness bar, targeted",
    note: "The share of answer claims supported by the retrieved passages, measured on your evaluation set. The exact bar is agreed per engagement.",
  },
  {
    value: 8,
    suffix: " wks",
    label: "Typical path to production",
    note: "For one audience and one source set. Larger estates take longer, and the timeline is written into the proposal.",
  },
  {
    value: "5+",
    label: "Years shipping software",
    note: "The team's track record building production web and AI systems for clients.",
  },
];

/* ──────────────────────────────── 12 · FAQ ──────────────────────────────── */

export const ragFaqs: FaqEntry[] = [
  {
    q: "What is a RAG chatbot?",
    a: "RAG stands for retrieval-augmented generation. Before answering, the chatbot searches your approved documents for the passages relevant to the question, then writes its answer only from those passages and cites them. That's what keeps it accurate to your content rather than to whatever the model learned on the open internet.",
  },
  {
    q: "How is it different from a regular AI chatbot?",
    a: "A regular chatbot follows scripted flows or answers from the model's general knowledge. A RAG chatbot answers from your own sources, shows where each answer came from, and refuses when the sources don't cover the question. Many deployments combine both: scripted flows for actions like booking, and RAG for questions.",
  },
  {
    q: "Will it make things up?",
    a: "It's built not to. Answers are generated only from retrieved passages, a faithfulness check runs before a reply is shown, and when the evidence is weak it says it doesn't know and offers a person. No system is perfect, which is why we measure this on your own question set and report it, rather than promise zero.",
  },
  {
    q: "What happens to our data?",
    a: "Your documents and indexes stay in your cloud account, in the region you choose. We use model providers' enterprise terms, under which your data isn't used for training, or host open models privately if you'd rather. Personal data can be redacted before anything is logged, and retention periods are set by you.",
  },
  {
    q: "Can different users see different information?",
    a: "Yes. Retrieval checks the same permissions as the source system (SharePoint groups, Confluence spaces, your own roles) on every query, so a customer, an employee and a manager can ask the same question and get answers from different documents.",
  },
  {
    q: "Which document types and systems can it use?",
    a: "PDF (including scanned files via OCR), Word, PowerPoint, HTML, Markdown, spreadsheets, help-centre articles, wikis, and systems such as SharePoint, Google Drive, Confluence, Notion, Zendesk and Salesforce. Anything with an export or an API can usually be connected.",
  },
  {
    q: "How much does a RAG chatbot cost?",
    a: "It depends mainly on the number and messiness of sources, the channels and the security requirements. A focused first assistant is a fixed-scope project, and larger rollouts are phased. Running costs (model usage, vector storage, hosting) are estimated from your expected volume before you commit, and we design to keep them predictable.",
  },
  {
    q: "How long does it take?",
    a: "A pilot on one audience and one source set typically takes six to eight weeks from kickoff, including evaluation. Connecting more sources, languages or channels after that is usually faster, because the pipeline already exists.",
  },
];

/* ──────────────────────────────── 13 · CTA ──────────────────────────────── */

export const ragCta = {
  title: "Bring Us Your Documents",
  accent: "and the Questions People Keep Asking.",
  body:
    "Send us a sample of your sources and a week of real questions. We'll tell you how well a RAG chatbot could answer them, where the gaps in your content are, and what a first eight weeks would look like.",
  primary: { label: "Scope a RAG chatbot", href: "/contact" },
  secondary: { label: "See every service", href: "/services" },
  footnote: "No deck, no sales sequence. A straight answer on fit within two working days.",
};
