/**
 * Copy and media for the bespoke /industries/finance page.
 *
 * Images: every slot is used exactly once on the page. Local files live in
 * public/industries/finance/; `photo` keys resolve through src/content/photos.json
 * (synced from Unsplash by scripts/unsplash-sync.mjs, credited on the page).
 *
 * No invented market statistics or testimonials: every number here describes
 * how we work, not a claim about the industry.
 */

const LOCAL = "/industries/finance";

export type FinanceMedia = { src: string; alt: string } | { photo: string; alt: string };

export const financeHero = {
  eyebrow: "AI for financial services",
  title: "AI Software for Finance Teams That Can't Afford a Wrong Number",
  lead:
    "We build AI agents, document intelligence and reconciliation systems for banks, fintechs, lenders and finance teams. They read the documents, match the ledgers and flag the exceptions. Your people approve every decision that matters, and every step leaves an audit trail.",
  shapeNote:
    "Built around your ledger, your controls and your regulator, not a template.",
  media: { src: `${LOCAL}/reconciliation-ledger.webp`, alt: "A reconciliation dashboard matching ledger lines and listing open exceptions" },
  inset: { src: `${LOCAL}/ap-three-way-match.webp`, alt: "An accounts-payable screen running a three-way match between invoice, purchase order and receipt" },
  chips: ["KYC packet · 4 of 5 verified", "Three-way match · 142 cleared", "Exception routed to reviewer"],
};

export const financeIntro = {
  eyebrow: "What you get",
  title: "Software That Does the Reading, Matching and Chasing",
  highlight: "Reading, Matching and Chasing",
  paragraphs: [
    "Most of the work in finance operations is careful repetition: opening statements, keying invoices, matching lines, chasing a client for the fifth document. We build AI systems that take that work on and do it the same way every time.",
    "Every system starts from your process, not ours. We map the controls you already run, connect to the core systems you already trust, and add AI only where it removes real effort. Anything that needs judgement goes to a person, with the evidence already gathered.",
  ],
  media: { src: `${LOCAL}/market-chart-monitor.webp`, alt: "A trading monitor showing candlestick charts beside a live log of matched and flagged items" } as FinanceMedia,
};

/** How we work: process facts, not market statistics. */
export const financeSignal = {
  eyebrow: "Signal over noise",
  title: "A Finance System Is Only as Good as the Signal It Can Act On",
  lead:
    "We design every pipeline in four stages, so each decision can be traced back to the data that produced it.",
  stages: [
    { k: "01", title: "Ingest", body: "Statements, invoices, IDs and feeds arrive as they happen, not in a nightly batch." },
    { k: "02", title: "Understand", body: "Models extract fields, classify documents and score risk against your own rules." },
    { k: "03", title: "Decide", body: "Clear cases clear automatically. Anything uncertain goes to a reviewer with the evidence attached." },
    { k: "04", title: "Record", body: "Every step is logged: input, model version, rule and reviewer. An auditor can follow it." },
  ],
  facts: [
    { value: "24/7", label: "Intake and monitoring" },
    { value: "100%", label: "Of decisions logged" },
    { value: "Human", label: "Sign-off on judgement calls" },
  ],
};

export const financeChallenges = {
  eyebrow: "The problems we solve",
  title: "Where Finance Operations Lose the Most Time",
  items: [
    {
      title: "Compliance and Regulatory Pressure",
      body: "Rules change faster than manual checklists. We build monitoring that checks transactions and records against the controls your compliance team defines, and keeps evidence ready all year instead of rebuilding it at quarter end.",
      media: { photo: "fin-ch-compliance", alt: "Compliance documents and a checklist on a desk" } as FinanceMedia,
    },
    {
      title: "Fraud and transaction risk",
      body: "Fixed rules miss new patterns and flood analysts with false positives. We add models that score each transaction in context and explain why something was flagged, so analysts spend time on the cases that matter.",
      media: { photo: "fin-ch-fraud", alt: "A payment card beside a padlock" } as FinanceMedia,
    },
    {
      title: "Slow client onboarding",
      body: "KYC packets stall on missing documents and back-and-forth email. An onboarding agent collects, reads and checks documents, chases what is missing, and hands a complete file to your team.",
      media: { photo: "fin-ch-onboarding", alt: "Passports and identity documents" } as FinanceMedia,
    },
    {
      title: "Legacy core systems",
      body: "The core ledger works and nobody wants to replace it. We connect AI around it through APIs, file drops or RPA, so you gain automation without a risky migration.",
      media: { photo: "fin-ch-legacy", alt: "Rows of servers in a data centre" } as FinanceMedia,
    },
    {
      title: "Scattered, inconsistent data",
      body: "The same customer lives in five systems with five spellings. We build pipelines that clean, match and reconcile records, so reports and models work from one trusted version.",
      media: { photo: "fin-ch-data", alt: "A spreadsheet of records on a computer screen" } as FinanceMedia,
    },
    {
      title: "Manual reconciliation",
      body: "Teams spend days at month end ticking lines between bank, ledger and sub-ledger. Matching engines clear the obvious lines automatically and queue only true exceptions for review.",
      media: { photo: "fin-accounting", alt: "Calculator and papers in a folder on a dark surface" } as FinanceMedia,
    },
  ],
};

export const financeSolutions = {
  eyebrow: "What we build",
  title: "AI Financial Software for the Work That Repeats",
  lead:
    "Each solution is built for your stack and your controls. Start with one workflow, prove it, then extend.",
  items: [
    {
      title: "Accounting and AP Automation",
      body: "Invoice capture, three-way matching, coding suggestions and approval routing, with every exception explained.",
      media: { photo: "fin-tax", alt: "Tax forms and a calculator on a dark desk" } as FinanceMedia,
    },
    {
      title: "Reconciliation Engines",
      body: "Bank, card and ledger matching that clears high-confidence lines and queues the rest with the evidence attached.",
      media: { src: `${LOCAL}/robot-laptop-insights.webp`, alt: "An AI interface surfacing charts above a laptop" } as FinanceMedia,
    },
    {
      title: "Risk and Fraud Scoring",
      body: "Transaction monitoring that scores in context, explains each alert and learns from analyst decisions.",
      media: { photo: "fin-trading", alt: "A candlestick chart on a dark trading screen" } as FinanceMedia,
    },
    {
      title: "Payments and Collections",
      body: "Payment status agents, dunning that adapts to each customer and automatic matching of incoming funds.",
      media: { photo: "fin-payments", alt: "A customer paying by card at a payment terminal" } as FinanceMedia,
    },
    {
      title: "Digital Banking Assistants",
      body: "Chat and voice assistants that answer from approved product information and hand off to staff with context.",
      media: { photo: "fin-mobile-banking", alt: "A person checking a banking app on a smartphone" } as FinanceMedia,
    },
    {
      title: "Wealth and Portfolio Tools",
      body: "Client reporting, portfolio summaries and meeting prep generated from your data, reviewed by the advisor.",
      media: { photo: "fin-wealth", alt: "Stacks of coins rising in height from left to right" } as FinanceMedia,
    },
    {
      title: "Lending Workflows",
      body: "Application intake, document checks and credit memo drafts, with transparent criteria and human approval.",
      media: { photo: "fin-lending", alt: "Two people reviewing and signing loan documents" } as FinanceMedia,
    },
    {
      title: "KYC and Document Intelligence",
      body: "Reads IDs, statements and corporate documents, checks them against your policy and flags what is missing.",
      media: { src: `${LOCAL}/document-ai-scan.webp`, alt: "Hands on a keyboard with an AI scan of a document projected above" } as FinanceMedia,
    },
  ],
};

export const financeClients = {
  eyebrow: "Who we build for",
  title: "Teams That Own the Numbers",
  items: [
    {
      title: "Finance and Accounting Teams",
      body: "Controllers and CFO offices closing faster with fewer manual hand-offs.",
      media: { photo: "fin-smb", alt: "A calculator and printed charts beside a laptop" } as FinanceMedia,
    },
    {
      title: "Operations and Compliance",
      body: "Teams who run onboarding, monitoring and reporting every day.",
      media: { photo: "fin-onboarding", alt: "A person signing a document at a desk" } as FinanceMedia,
    },
    {
      title: "Founders and Product Leaders",
      body: "Fintech teams putting AI into the product their customers use.",
      media: { src: `${LOCAL}/humanoid-ai-console.webp`, alt: "A humanoid AI working at a laptop beside floating interface panels" } as FinanceMedia,
    },
  ],
};

export const financeSectors = {
  eyebrow: "Sub-sectors",
  title: "Each Part of Finance Has Its Own Rules, Data and Risk",
  items: [
    {
      title: "Banking",
      body: "Onboarding, servicing assistants, dispute handling and AML case preparation.",
      media: { photo: "fin-sec-banking", alt: "The columns of a bank building" } as FinanceMedia,
    },
    {
      title: "Fintech",
      body: "In-product assistants, automated support and risk scoring that scales with growth.",
      media: { photo: "fin-sec-fintech", alt: "A payment app open on a smartphone" } as FinanceMedia,
    },
    {
      title: "Lending",
      body: "Intake, document verification, affordability checks and servicing automation.",
      media: { photo: "fin-sec-lending", alt: "House keys resting on a signed mortgage contract" } as FinanceMedia,
    },
    {
      title: "Wealth and asset management",
      body: "Client reporting, research summaries and advisor meeting prep.",
      media: { photo: "fin-sec-wealth", alt: "A financial advisor meeting a client" } as FinanceMedia,
    },
    {
      title: "Corporate finance",
      body: "AP and AR automation, close support, spend analysis and forecasting.",
      media: { photo: "fin-sec-corporate", alt: "A finance team reviewing charts in a meeting" } as FinanceMedia,
    },
  ],
};

export const financeBenefits = {
  eyebrow: "Why it pays off",
  title: "What Changes When the Repetitive Work Runs Itself",
  items: [
    { title: "Faster Close", body: "Matching and exception queues replace days of manual ticking at month end." },
    { title: "Fewer Errors", body: "Extraction and checks run the same way every time, with confidence scores you can act on." },
    { title: "Better Risk Coverage", body: "Every transaction is checked, not a sample, and each alert comes with its reason." },
    { title: "Audit-Ready by Default", body: "Inputs, versions, rules and approvals are logged as the work happens." },
    { title: "Happier Clients", body: "Onboarding and support answers arrive in minutes instead of days." },
    { title: "Room to Grow", body: "Volume rises without the same rise in headcount or overtime." },
  ],
};

export const financeSegments = {
  eyebrow: "Company size",
  title: "From First Licence to Enterprise Scale",
  items: [
    { title: "Start-Ups", body: "Launch with onboarding, support and reporting built to pass review from day one." },
    { title: "Scale-Ups", body: "Replace spreadsheet controls with automation before the next jump in volume." },
    { title: "Small and Mid-Sized Firms", body: "Enterprise-grade automation sized for a lean team and a sensible budget." },
    { title: "Enterprises", body: "Governed AI that fits your security review, model risk policy and existing core systems." },
  ],
};

export const financeStack = {
  eyebrow: "Technology",
  title: "A Production Toolchain Under Every Build",
  tabs: [
    { label: "AI and ML", items: ["Claude", "GPT", "Gemini", "Llama", "LangGraph", "OpenAI Agents SDK", "XGBoost", "scikit-learn", "PyTorch", "Guardrails"] },
    { label: "Data and retrieval", items: ["PostgreSQL", "pgvector", "MongoDB", "Redis", "Pinecone", "Kafka", "dbt", "Airflow"] },
    { label: "Backend", items: ["Python", "FastAPI", "Node.js", "TypeScript", "GraphQL", "REST", "Webhooks"] },
    { label: "Frontend", items: ["Next.js", "React", "Tailwind CSS", "React Native"] },
    { label: "Cloud and security", items: ["AWS", "Azure", "Google Cloud", "Cloudflare", "Docker", "Kubernetes", "SSO / SAML", "Encryption at rest"] },
  ],
};

export const financeCta = {
  mid: {
    eyebrow: "Ready when you are",
    title: "Precision, Built Around Your Ledger",
    body: "Tell us the workflow that costs your team the most time. We will map it, show where AI helps and where it should not, and propose a first phase you can measure.",
    media: { src: `${LOCAL}/assistant-chat-laptop.webp`, alt: "" } as FinanceMedia,
  },
  final: {
    title: "Get a Free AI Consultation for Your Finance Workflow",
    body: "Talk to the engineers who will build it. No sales script, just a clear plan.",
    media: { src: `${LOCAL}/api-model-core.webp`, alt: "" } as FinanceMedia,
  },
};

export const financeFaq = [
  {
    q: "How can AI improve banking and fintech operations?",
    a: "By taking on the slow, repetitive parts of the work: document checks, transaction monitoring, reconciliation and routine customer questions. Controls run continuously instead of at month end, so problems surface while they are still cheap to fix.",
  },
  {
    q: "Will the AI make financial decisions on its own?",
    a: "Only where you decide it should. Clear, low-risk cases can clear automatically under rules you set. Anything uncertain or high-impact goes to a person, with the evidence and the model's reasoning attached.",
  },
  {
    q: "Can you work with our existing core banking or ERP system?",
    a: "Yes. We integrate through APIs where they exist, and through file exchange or RPA where they do not. We do not ask you to replace a core system to add AI.",
  },
  {
    q: "How do you handle data security and compliance?",
    a: "Data stays in your cloud or region where required, is encrypted in transit and at rest, and access follows least privilege. Every model call and decision is logged so it can be reviewed and audited.",
  },
  {
    q: "Can AI help reduce fraud and chargebacks?",
    a: "Yes. Models score each transaction against behaviour and context, explain why something is flagged, and learn from analyst decisions, which reduces false positives as well as missed fraud.",
  },
  {
    q: "How long does a first project take?",
    a: "A focused first workflow, such as invoice matching or KYC document checks, usually reaches a working pilot in a few weeks. We agree the scope and success measures before we start.",
  },
  {
    q: "How much does custom AI financial software cost?",
    a: "It depends on the workflow, the integrations and the review steps you need. We scope a fixed first phase after a free consultation, so you know the cost before you commit.",
  },
];
