/**
 * Copy and media for the bespoke /industries/legal page.
 *
 * Images: every slot is used exactly once on the page. The one local file
 * lives in public/industries/legal/ (converted from public/agentic-ai/new, the
 * only image there no other page uses, cropped clear of third-party logos);
 * `photo` keys are `lg-*` slots in scripts/unsplash-queries.json, resolved by
 * the Unsplash sync (which never hands one photo to two slots anywhere on the
 * site) and credited at the foot of the page.
 *
 * No invented market statistics, case studies or testimonials: every number
 * here describes how we build, not a claim about the legal industry.
 */

const LOCAL = "/industries/legal";

export type LegalMedia = { src: string; alt: string } | { photo: string; alt: string };

export const legalHero = {
  eyebrow: "AI for the legal industry",
  title: "Custom Legal Software That Reads the Paper, So Your Lawyers Can Think",
  accentWords: 4, // "your lawyers can think"
  lead:
    "Legal work is document work, and most of it repeats. We build contract, matter and client systems that read the paper, track the deadline and hold the privilege line, so your lawyers spend their hours on the judgement calls only they can make.",
  note: "Built around your DMS, your matters and your professional duties, not a template.",
  media: { src: `${LOCAL}/hero-justice.jpg`, alt: "" } as LegalMedia,
  inset: { photo: "lg-hero-inset", alt: "" } as LegalMedia,
  chips: [
    "MSA v7 · 3 clauses off playbook",
    "Privilege check · 41 docs held back",
    "Partner review · summary attached",
  ],
};

export const legalIntro = {
  eyebrow: "What you get",
  title: "Building the Future of Legal Workflows, One Matter at a Time",
  highlight: "Legal Workflows",
  paragraphs: [
    "We turn document-heavy legal operations into governed, searchable systems. Law firms, in-house legal teams, alternative legal service providers and compliance functions use what we build to review faster without putting client confidentiality at risk.",
    "We start from the way your practice already runs. We connect to the document management, billing and practice systems you trust, then add automation and AI only where they remove real effort. Every system leaves an evidence trail: who saw what, which clause a model flagged and why, so a partner, a regulator or opposing counsel can follow it.",
  ],
  media: { photo: "lg-intro", alt: "A lawyer showing a document to a client across a desk" } as LegalMedia,
};

/** The principle, as a matter's life: process, not market statistics. */
export const legalPrinciple = {
  eyebrow: "The principle we build on",
  title: "Automate the Reading. Never the Judgement.",
  lead:
    "Every legal system we ship follows one rule: software does the first pass, a qualified person makes the call, and the record shows both.",
  stages: [
    { k: "01", title: "Intake", body: "New matters, contracts and productions arrive by email, portal or DMS and are logged with their source." },
    { k: "02", title: "First Pass", body: "Models classify documents, extract clauses, dates and parties, and compare terms to your playbook." },
    { k: "03", title: "Privilege", body: "Potentially privileged or confidential material is held back and routed to a lawyer before anything leaves." },
    { k: "04", title: "Review", body: "A lawyer sees the flagged items with the evidence beside them and accepts, edits or rejects each one." },
    { k: "05", title: "Record", body: "Inputs, model version, reviewer and decision are logged, so the matter file can be audited later." },
  ],
  facts: [
    { value: "1st pass", label: "Done by software" },
    { value: "100%", label: "Of legal calls made by a lawyer" },
    { value: "Every", label: "Decision logged with its evidence" },
  ],
};

export const legalChallenges = {
  eyebrow: "Overcoming the barriers",
  title: "Challenges Slowing Down Digital Transformation in Legal",
  items: [
    {
      title: "Fragmented Data and Documents",
      body: "Case files live across a document management system, shared drives, email and a partner's inbox. We bring them behind one governed index with full-text and semantic search, version history and per-matter permissions, so the document you need is one query away.",
      signal: "4 sources · 1 index",
    },
    {
      title: "Inefficient case and workflow management",
      body: "Matters move on spreadsheets, sticky notes and memory. We build matter workflows with owners, due dates and status that update themselves from the documents and emails that arrive, so nothing waits on a reminder.",
      signal: "Matter 2291 · next step assigned",
    },
    {
      title: "Compliance and risk management gaps",
      body: "Conflict checks, retention rules and regulatory obligations are tracked by hand. We turn them into rules the system runs every time, with exceptions routed to the person who owns them.",
      signal: "Conflict check · 2 possible matches",
    },
    {
      title: "Time-consuming contract review",
      body: "Associates read the same clauses in every NDA and MSA. Contract AI extracts terms, compares them to your playbook and highlights what is missing or unusual, so review starts at the exceptions.",
      signal: "Limitation of liability · off playbook",
    },
    {
      title: "Lack of business intelligence",
      body: "Leaders cannot see matter profitability, realisation or workload without a week of spreadsheet work. We build reporting on live billing and matter data that answers those questions in minutes.",
      signal: "Realisation by practice · live",
    },
    {
      title: "Disconnected client communication",
      body: "Clients chase updates by email and phone. We build secure portals and assistants that answer status questions from the matter record, and hand anything substantive to a lawyer.",
      signal: "Client asked for status · answered",
    },
    {
      title: "Security and data privacy concerns",
      body: "Privileged material cannot leak into a public model. We design for tenant isolation, private model endpoints, encryption, access control and audit logs from day one, and put it in the contract.",
      signal: "Private endpoint · zero retention",
    },
  ],
};

export const legalSolutions = {
  eyebrow: "What we build",
  title: "Transforming Legal Operations With AI-Powered Software",
  lead:
    "Each system is built for your practice and your data. Start with the workflow that costs your team the most hours, prove it, then extend.",
  items: [
    {
      title: "Document Management and Automation",
      body: "Search, version control and template-driven drafting that pulls matter data into documents without retyping.",
      media: { photo: "lg-sol-docs", alt: "A stack of thick document binders" } as LegalMedia,
    },
    {
      title: "Legal Practice Management",
      body: "Matters, tasks, calendars and deadlines in one place, with court and limitation dates calculated and tracked.",
      media: { photo: "lg-sol-practice", alt: "An open monthly planner on a wooden desk" } as LegalMedia,
    },
    {
      title: "Case Management Software",
      body: "Litigation timelines, chronologies, exhibits and court filings organised around each case and its people.",
      media: { photo: "lg-sol-case", alt: "An open filing cabinet drawer packed with case files" } as LegalMedia,
    },
    {
      title: "Client CRM and Intake",
      body: "Inquiry capture, conflict checks and engagement letters that move a prospect to a matter in one flow.",
      media: { photo: "lg-sol-crm", alt: "Two people shaking hands over a laptop" } as LegalMedia,
    },
    {
      title: "Billing and Time Capture",
      body: "Time suggested from calendars, emails and documents, checked against billing guidelines before the invoice goes out.",
      media: { photo: "lg-sol-billing", alt: "A calculator and a pen resting on printed figures" } as LegalMedia,
    },
    {
      title: "Legal Hold and eDiscovery",
      body: "Hold notices, custodian tracking, collection and AI-assisted review with defensible logs at every step.",
      media: { photo: "lg-sol-ediscovery", alt: "A corridor lined with blue storage racks" } as LegalMedia,
    },
    {
      title: "Contract Lifecycle Management",
      body: "Request, draft, negotiate, sign and renew, with clause extraction and obligation tracking after signature.",
      media: { photo: "lg-sol-clm", alt: "A person signing paperwork at a table" } as LegalMedia,
    },
    {
      title: "Legal Accounting Software",
      body: "Trust and client account ledgers, disbursements and reconciliations kept in line with your accounting rules.",
      media: { photo: "lg-sol-accounting", alt: "A laptop showing an accounts dashboard" } as LegalMedia,
    },
    {
      title: "Legal Compliance Software",
      body: "Regulatory obligations, policy attestations and retention schedules monitored, with exceptions routed to an owner.",
      media: { photo: "lg-sol-compliance", alt: "A hand holding a pen while reviewing a checklist" } as LegalMedia,
    },
    {
      title: "Legal Analytics",
      body: "Matter profitability, workload, cycle times and outcome trends on dashboards built from your own data.",
      media: { photo: "lg-sol-analytics", alt: "A laptop showing an analytics dashboard with bar charts" } as LegalMedia,
    },
  ],
};

export const legalServices = {
  eyebrow: "How we deliver",
  title: "Legal Software Development Services Tailored for Modern Law Firms",
  items: [
    {
      title: "Legal Software Consulting",
      body: "We map your current workflows, find where automation genuinely saves hours, and recommend AI that fits the systems you already run. We will also tell you which processes are not worth automating.",
      points: ["Workflow and data audit", "Build, buy or integrate advice", "A first phase you can measure"],
      media: { photo: "lg-svc-consulting", alt: "A boardroom with a long table and white chairs" } as LegalMedia,
    },
    {
      title: "Legal App Development",
      body: "Secure web and mobile apps for client communication, matter tracking and document sharing, with access controls that stay accountable to the matter.",
      points: ["Client portals and intake apps", "Role and matter-level permissions", "Built for iOS, Android and the web"],
      media: { photo: "lg-svc-app", alt: "A tablet showing a secure app with a lock icon" } as LegalMedia,
    },
    {
      title: "AI and Legal Software Integration",
      body: "We connect AI to your DMS, billing and practice systems, such as iManage, NetDocuments, Clio and Elite, so documents, time and matter data flow through one governed pipeline.",
      points: ["Private model endpoints", "Logged, retried integrations", "Retrieval over your own precedents"],
      media: { src: `${LOCAL}/ai-brain-laptop.webp`, alt: "A laptop with an AI model and connected app panels floating above it" } as LegalMedia,
    },
    {
      title: "Legal Software Modernisation",
      body: "We move ageing on-premise systems to secure, scalable platforms in stages. Old and new run side by side until the new one has proved itself on real matters.",
      points: ["No big-bang cutover", "Data migrated and reconciled", "Security and audit kept intact"],
      media: { photo: "lg-svc-modern", alt: "A modern office workstation with a monitor" } as LegalMedia,
    },
  ],
};

export const legalBand = {
  eyebrow: "Firms, departments, courts and providers",
  title: "Every Legal Stakeholder We Partner With",
  body: "Lawyers and partners, in-house legal teams, legal operations, compliance officers and the IT teams who keep it all secure. Different seats, the same need: less reading, clearer records, faster answers.",
  media: { photo: "lg-band", alt: "" } as LegalMedia,
};

export const legalBenefits = {
  eyebrow: "What you can optimise",
  title: "Transform Legal Operations With Intelligent, Automated Solutions",
  items: [
    { title: "Accelerated Legal Workflows", body: "Manual review and document handling shrink, so the firm takes on more matters without adding headcount." },
    { title: "Improved Compliance Confidence", body: "Rules run every time and exceptions reach an owner, cutting the risk of an oversight or missed deadline." },
    { title: "Smarter Decision Intelligence", body: "Partners see profitability, workload and risk on live data instead of last quarter's spreadsheet." },
    { title: "Faster Contract Turnaround", body: "Review starts at the clauses that are off playbook, not at page one." },
    { title: "Cleaner, Fuller Billing", body: "Time captured from real work and checked against guidelines before the client sees it." },
    { title: "A Record You Can Defend", body: "Every flag, suggestion and approval is logged with the evidence behind it." },
  ],
};

export const legalCta = {
  mid: {
    eyebrow: "Ready to rebuild?",
    title: "Bring Us the Legal Workflow You Want Fixed",
    body: "We help law firms and legal departments modernise their operations through custom AI software designed for accuracy, compliance and scale. Tell us the workflow that costs your team the most time.",
    media: { photo: "lg-mid", alt: "" } as LegalMedia,
  },
  final: {
    title: "Get Your Free AI Legal Software Consultation",
    body: "Talk to the engineers who will build it about cutting document turnaround, strengthening compliance and giving your fee earners their week back. No sales script, just a clear plan and a first phase you can measure.",
    media: { photo: "lg-final", alt: "" } as LegalMedia,
  },
};

export const legalSectors = {
  eyebrow: "Legal sectors we serve",
  title: "AI-Powered Legal Solutions for Every Legal Sector",
  items: [
    {
      title: "Law firms and chambers",
      body: "Matter, document and billing systems for firms of every size, from boutique practices to multi-office firms.",
      media: { photo: "lg-sec-firms", alt: "Lawyers meeting a client across a table" } as LegalMedia,
    },
    {
      title: "Corporate legal departments",
      body: "Contract lifecycle, request intake, spend tracking and outside counsel management for in-house teams.",
      media: { photo: "lg-sec-corporate", alt: "Three colleagues in discussion at a table" } as LegalMedia,
    },
    {
      title: "Government and public sector",
      body: "Records, case and policy systems built for transparency, accessibility and strict retention rules.",
      media: { photo: "lg-sec-gov", alt: "A white public building with columns" } as LegalMedia,
    },
    {
      title: "Courts and judiciary",
      body: "Filing, scheduling and case-flow tools that cut backlogs while keeping every step on the record.",
      media: { photo: "lg-sec-courts", alt: "Wooden benches inside a courtroom" } as LegalMedia,
    },
    {
      title: "Legal service providers",
      body: "Review platforms, managed services tooling and client reporting for ALSPs and legal process outsourcers.",
      media: { photo: "lg-sec-alsp", alt: "A laptop open on a wooden desk" } as LegalMedia,
    },
  ],
};

export const legalSizes = {
  eyebrow: "Who we build with",
  title: "Explore the Range of Legal Businesses We Support",
  items: [
    {
      k: "01",
      title: "Start-Ups",
      body: "We help legal tech founders get to a defensible product: multi-tenant architecture, an evaluation harness for the model, and the security posture enterprise legal buyers will interrogate before they pilot anything.",
    },
    {
      k: "02",
      title: "Scale-Ups",
      body: "Growth exposes every manual corner. We automate intake, conflicts and document workflows, and harden the platform so the next hundred clients do not need the next ten hires.",
    },
    {
      k: "03",
      title: "Small and Medium-Sized Businesses",
      body: "Boutique firms and small legal departments carry the same obligations as the largest practices with a fraction of the headcount. We automate the busywork without an enterprise budget or a year-long rollout.",
    },
    {
      k: "04",
      title: "Enterprises",
      body: "We partner with large firms and corporate legal functions on governed document layers, legacy integration and AI systems that clear security, records management and procurement before they reach production.",
    },
  ],
};

export const legalStack = {
  eyebrow: "Technology",
  title: "Expertise in Advanced Development Technologies",
  tabs: [
    { label: "Artificial intelligence", items: ["Claude", "GPT", "Gemini", "Llama", "Mistral", "LangGraph", "LlamaIndex", "spaCy", "Hugging Face Transformers", "RAG pipelines"] },
    { label: "Legal data and integrations", items: ["iManage", "NetDocuments", "Clio", "Elite 3E", "Relativity", "DocuSign", "Microsoft 365", "LEDES"] },
    { label: "Backend and databases", items: ["Python", "FastAPI", "Node.js", "TypeScript", "PostgreSQL", "pgvector", "Elasticsearch", "Redis"] },
    { label: "Frontend and apps", items: ["Next.js", "React", "React Native", "Tailwind CSS", "Word add-ins", "Outlook add-ins"] },
    { label: "Cloud and security", items: ["AWS", "Azure", "Google Cloud", "Private model endpoints", "SSO and SAML", "Encryption at rest", "Audit logging", "SOC 2 controls"] },
  ],
};

export const legalFaq = [
  {
    q: "How can AI legal software improve a law firm's operations?",
    a: "By taking the first pass off human hands: document review, clause extraction, intake triage, time capture and status reporting. The goal is not only speed. When review runs continuously rather than in a pre-deadline scramble, problem clauses surface while there is still time to negotiate them.",
  },
  {
    q: "Is it safe to put privileged client documents through an AI system?",
    a: "It can be, when it is designed for it. We use private model endpoints with zero data retention, tenant isolation, encryption, matter-level access control and full audit logs, and we put those commitments in the contract. Nothing is used to train a public model.",
  },
  {
    q: "Will AI replace the lawyers in my firm?",
    a: "No. It does the reading, sorting and drafting groundwork. Every legal judgement, from accepting a clause to sending advice, stays with a qualified lawyer, and the system records who made each call.",
  },
  {
    q: "Can you integrate with iManage, NetDocuments or our existing case system?",
    a: "Yes. We integrate through official APIs where they exist and through connectors, file exchange or add-ins where they do not. We confirm the integration path for each system during scoping, before any build starts.",
  },
  {
    q: "How do you handle hallucination risk in legal AI?",
    a: "Answers are grounded in your own documents and cite the passage they came from, low-confidence results are flagged rather than guessed, and we measure accuracy on your matters during the pilot before anything goes live.",
  },
  {
    q: "How long does it take to build custom legal software?",
    a: "A focused first workflow, such as contract review against a playbook or intake triage, usually reaches a working pilot in a few weeks. Larger platforms are delivered in phases, each one usable on its own.",
  },
  {
    q: "How much does custom legal software cost?",
    a: "It depends on the workflows, integrations and security requirements involved. We scope a fixed first phase after a free consultation, so you know the cost before you commit.",
  },
];
