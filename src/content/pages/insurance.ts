/**
 * Copy and media for the bespoke /industries/insurance page.
 *
 * Images: every slot is a distinct `in-*` key in scripts/unsplash-queries.json,
 * resolved by the Unsplash sync (which never hands one photo to two slots
 * anywhere on the site) and credited at the foot of the page. None of them
 * repeats a photo or local file used on another page.
 *
 * No invented market statistics, case studies or testimonials: every number
 * here describes how we build, not a claim about the industry.
 */

export type InsuranceMedia = { photo: string; alt: string } | { src: string; alt: string };

export const insuranceHero = {
  eyebrow: "AI for insurance",
  title: "Custom AI Insurance Software for Carriers That Decide Faster",
  accentWords: 3, // "that decide faster"
  lead:
    "We build the systems behind faster underwriting, cleaner claims and fewer surprises: intake that reads every document, triage that routes each claim to the right adjuster, fraud signals investigators can act on, and policy platforms that ship new products without a core rewrite. Every automated decision arrives with its reason attached.",
  note: "Built around your policy admin system, your appetite and your regulator.",
  media: { src: "/industries/insurance/hero-risk.jpg", alt: "" } as InsuranceMedia,
  inset: { photo: "in-hero-inset", alt: "" } as InsuranceMedia,
  chips: [
    "Claim CL-20931 · severity low · fast-track",
    "Submission scored · within appetite",
    "Referral sent to SIU with evidence pack",
  ],
};

export const insuranceIntro = {
  eyebrow: "What you get",
  title: "Cover That Settles at the Speed of Custom AI Insurance Software",
  highlight: "Custom AI Insurance Software",
  paragraphs: [
    "Insurance margin is decided in a handful of places: how a risk is priced, how a claim is triaged and how much of either still needs a person. We design and build the software for exactly those moments, on top of the policy administration and claims systems you already run.",
    "Document intelligence, fraud scoring and portfolio analytics come with the governance a supervisor will ask about: feature lineage, bias testing, challenger models and a written reason for every automated outcome. Your adjusters clear a queue that is sorted by what matters, and your underwriters price with confidence.",
  ],
  media: { photo: "in-intro", alt: "An insurance adviser walking a client through a policy document" } as InsuranceMedia,
};

/** How a claim moves through what we build: process, not market statistics. */
export const insuranceFlow = {
  eyebrow: "One claim, end to end",
  title: "From First Notice to Settlement, Every Step Explained",
  lead:
    "Insurance has always been a data business. The difference now is that photos, reports and policy wording can be read the moment they arrive, so each claim is understood before a person opens it.",
  stops: [
    { k: "01", title: "Notify", body: "Loss reported by app, web, chat, voice or broker. Photos and documents are collected in the same session." },
    { k: "02", title: "Understand", body: "Documents and images are read, policy and cover are checked, and a severity and complexity score is set." },
    { k: "03", title: "Route", body: "Simple claims go to fast-track. Everything else goes to the adjuster whose skills and licence fit it." },
    { k: "04", title: "Decide", body: "Reserves, coverage and fraud signals are surfaced with their reasons. A person approves every material decision." },
    { k: "05", title: "Settle", body: "Payment, recovery and customer updates go out, and the full decision trail is kept for audit." },
  ],
  facts: [
    { value: "Every", label: "Automated outcome stored with its reason" },
    { value: "100%", label: "Of coverage decisions signed off by a person" },
    { value: "24/7", label: "First notice of loss, any channel" },
  ],
};

/** The promise band: three short lines that sit inside an inverted cut-out. */
export const insurancePromise = {
  eyebrow: "What we actually promise",
  lines: [
    "Every automated decision arrives with its reason attached.",
    "Every model is tested for drift and bias before it prices a risk.",
    "Every claim your team still touches is one the machine could not justify closing alone.",
  ],
  footnote: "That is the whole contract. Everything below is how we build it.",
  media: { photo: "in-promise", alt: "" } as InsuranceMedia,
};

export const insuranceChallenges = {
  eyebrow: "The problems we solve",
  title: "Operational Challenges We Solve With Simple, Secure AI",
  items: [
    {
      title: "Claims Cycle Times Measured in Weeks",
      body: "First notice of loss arrives as a call, a form and a folder of photos, then waits for an adjuster with capacity. We build intake that reads the documents and images on arrival, scores severity and complexity, fast-tracks the simple claims and routes the rest to the adjuster whose caseload and licence fit. The queue is sorted by what matters, not by when it arrived.",
      media: { photo: "in-ch-cycle", alt: "A stack of paper claim files waiting on a desk" } as InsuranceMedia,
    },
    {
      title: "Fraud detection that only catches yesterday's pattern",
      body: "Fixed rule sets catch the schemes someone already wrote down. We add behavioural and network scoring across claimants, repairers, providers and devices, at intake and again before payment, so investigators get ranked referrals with the evidence already assembled.",
      media: { photo: "in-ch-fraud", alt: "An analyst reviewing data on several screens in a dark room" } as InsuranceMedia,
    },
    {
      title: "Underwriting stuck in manual review",
      body: "Underwriters spend their day rekeying broker submissions instead of judging risk. Submission ingestion reads schedules, loss runs and broker packs, enriches them with exposure data and applies your appetite, so each underwriter opens a triaged risk instead of an inbox.",
      media: { photo: "in-ch-underwriting", alt: "An underwriter reading through printed documents with a pen" } as InsuranceMedia,
    },
    {
      title: "Pricing built on stale tables",
      body: "Rating tables refreshed once a year miss the drift in your book until the loss ratio shows it. We build pricing and monitoring tools that watch experience by segment continuously and flag the moves worth an actuary's attention.",
      media: { photo: "in-ch-pricing", alt: "Printed charts and financial reports spread across a table" } as InsuranceMedia,
    },
    {
      title: "Policy administration that blocks every new product",
      body: "Each new cover or channel waits for a core release. A configuration-driven product layer and an event bus around your system of record let you launch products and endorsements without touching the core.",
      media: { photo: "in-ch-policy", alt: "Rows of archive boxes on office shelving" } as InsuranceMedia,
    },
    {
      title: "Regulatory exposure on automated decisions",
      body: "An automated decline that nobody can explain is a complaint, a finding or worse. Decision reasons, feature lineage, bias testing and challenger comparisons are part of the build, so any outcome can be explained to a policyholder, an ombudsman or a supervisor.",
      media: { photo: "in-ch-regulatory", alt: "A judge's gavel resting on a wooden desk" } as InsuranceMedia,
    },
    {
      title: "Customer service running on hold music",
      body: "Most calls ask the same things: is my claim moving, what does my policy cover, when will I be paid. Assistants grounded in the policy wording and the live claim record answer those at any hour and hand off to a person, with the context, the moment advice is needed.",
      media: { photo: "in-ch-service", alt: "A customer service agent wearing a headset at a desk" } as InsuranceMedia,
    },
  ],
};

export const insuranceSolutions = {
  eyebrow: "What we build",
  title: "Custom AI Insurance Solutions Across the Value Chain",
  lead:
    "We build across the whole policy lifecycle rather than dropping one model into one step. Each system connects to your core, is governed from day one and is measured on the number it was built to move.",
  items: [
    {
      title: "Quote, Bind and Digital Distribution",
      body: "Direct and embedded quote journeys that price in real time, pre-fill from trusted data sources and bind without a callback. Broker and partner channels run on the same rating service.",
      tag: "Quote to bind in one session",
      media: { photo: "in-sol-quote", alt: "A person comparing insurance quotes on a laptop at home" } as InsuranceMedia,
    },
    {
      title: "AI-Assisted Underwriting and Risk Selection",
      body: "Submission ingestion that reads broker packs, schedules and loss runs, enriches them with exposure data and applies appetite rules, so underwriters open a ranked risk, not an email.",
      tag: "Straight-through on clean risks",
      media: { photo: "in-sol-underwriting", alt: "An underwriter reviewing a risk report on a tablet" } as InsuranceMedia,
    },
    {
      title: "Policy Administration and Servicing",
      body: "Configuration-driven products, endorsements and renewals over your system of record, with an event layer that keeps billing, documents and reporting in step without a nightly batch.",
      tag: "New product, no core release",
      media: { photo: "in-sol-policy", alt: "A team planning product changes on a glass wall" } as InsuranceMedia,
    },
    {
      title: "FNOL Intake and Claims Triage",
      body: "Loss notification through any channel, with documents and images read on arrival. Severity, complexity and coverage are scored before a person opens the file.",
      tag: "Worst first, not first in, first out",
      media: { photo: "in-sol-fnol", alt: "A driver photographing a dented car bumper with a phone" } as InsuranceMedia,
    },
    {
      title: "Damage Assessment and Estimating",
      body: "Computer vision on claim photos that produces a first estimate and a repair-or-total-loss call, benchmarked against your own past settlements.",
      tag: "Consistent estimates across adjusters",
      media: { photo: "in-sol-damage", alt: "A loss adjuster inspecting storm damage to a roof" } as InsuranceMedia,
    },
    {
      title: "Fraud, SIU and Claims Integrity",
      body: "Network analytics across claimants, repairers, providers and devices, with behavioural scoring at intake and at payment. Investigators get ranked referrals with the evidence attached.",
      tag: "Better hit rate, shorter SIU queue",
      media: { photo: "in-sol-fraud", alt: "Lines of code and network data on a dark monitor" } as InsuranceMedia,
    },
    {
      title: "Recovery, Subrogation and Litigation",
      body: "Recovery potential is spotted at first notice, not at close. Litigation propensity is scored early, so reserves and settlement authority reflect the real exposure.",
      tag: "Recovery spotted at FNOL",
      media: { photo: "in-sol-recovery", alt: "Two people signing a settlement agreement at a table" } as InsuranceMedia,
    },
    {
      title: "Policyholder Service and Retention",
      body: "Assistants grounded in the policy wording and live claim status, plus renewal models that tell your team which customers are worth a call this week.",
      tag: "Fewer status calls, better renewals",
      media: { photo: "in-sol-service", alt: "A smiling support agent talking to a customer on a headset" } as InsuranceMedia,
    },
  ],
};

export const insuranceCta = {
  mid: {
    eyebrow: "Ready to move?",
    title: "Settle Faster, Price Sharper, Explain Everything",
    body: "Bring us the workflow that costs your team the most time. We will show you where AI pays back and where it should stay out.",
    media: { photo: "in-mid-bg", alt: "" } as InsuranceMedia,
    inset: { photo: "in-mid-inset", alt: "" } as InsuranceMedia,
  },
  roadmap: {
    eyebrow: "Where to start",
    title: "Plan Your Insurance AI Roadmap",
    // Short, decorative statement: the only copy that wraps between the two
    // shaped floats. Body paragraphs below it stay in an ordinary column.
    statement: "One session, your process map and an honest read on what automation moves and what it does not.",
    paragraphs: [
      "Bring the parts that hurt: the claims your adjusters argue about, the submissions that sit unread for a week, the renewals priced on instinct. We trace where the data already lives, where it is missing and which decisions a model should be allowed near.",
      "No slide deck at the end. You leave with a sequenced plan, a cost range and a plain list of the things we would leave to your people, whether or not you build it with us.",
    ],
    media: { photo: "in-roadmap", alt: "A consultant presenting a plan on a whiteboard to a small team" } as InsuranceMedia,
  },
  final: {
    title: "Start Your Insurance AI Project",
    body: "Talk to the engineers who will build it about claims automation, underwriting intelligence or the governance layer underneath both. No sales desk in the middle.",
    media: { photo: "in-final", alt: "" } as InsuranceMedia,
    inset: { photo: "in-final-inset", alt: "" } as InsuranceMedia,
  },
};

export const insuranceServices = {
  eyebrow: "How we deliver",
  title: "Our Custom Insurance Software Development Services",
  lead: "End-to-end delivery, from the first workshop to the model monitoring dashboard your risk function signs off on. We work alongside your underwriting, claims, actuarial and compliance teams.",
  items: [
    {
      title: "Custom Insurance Platform Development",
      body: "Quote-and-bind journeys, broker portals, claims workbenches and policyholder apps, designed with the people who will use them every day and built to run around the clock.",
      points: ["Discovery with underwriters and adjusters", "Web, mobile and back-office apps", "Monitoring and alerting from day one"],
      media: { photo: "in-svc-platform", alt: "A product team mapping a customer journey with sticky notes" } as InsuranceMedia,
    },
    {
      title: "Underwriting and Pricing Analytics",
      body: "Risk scoring, appetite engines and portfolio dashboards that show drift by segment while it is still small, with explainability your actuaries can test.",
      points: ["Explainable scoring (SHAP, reason codes)", "Challenger models in shadow mode", "Segment drift alerts"],
      media: { photo: "in-svc-analytics", alt: "Analytics charts on a laptop screen on a desk" } as InsuranceMedia,
    },
    {
      title: "Core System Integration and APIs",
      body: "Guidewire, Duck Creek, Sapiens or a legacy core nobody wants to touch: we integrate through an event layer that isolates the system of record, so new products ship without a core release.",
      points: ["Event-driven integration", "Logged, retried, monitored APIs", "Old and new run side by side"],
      media: { photo: "in-svc-integration", alt: "A developer writing code across several monitors" } as InsuranceMedia,
    },
    {
      title: "Intelligent Document and Workflow Automation",
      body: "Document understanding across submissions, medical records, loss runs and claim evidence, wired into workflows with human checkpoints where the stakes justify one. Every automated step writes its own audit trail.",
      points: ["Human-in-the-loop checkpoints", "Field-level confidence scores", "Full audit trail per document"],
      media: { photo: "in-svc-documents", alt: "A robotic arm working in a modern automated facility" } as InsuranceMedia,
    },
  ],
};

export const insuranceBand = {
  eyebrow: "Motor, property, life, health and commercial",
  title: "One Governed Platform for Every Line You Write",
  body: "Each line has its own regulator, its own data and its own idea of an acceptable loss. The architecture underneath stays the same: read the evidence, explain the decision, keep a person in charge.",
  media: { photo: "in-circle", alt: "" } as InsuranceMedia,
};

/** Who we build for: roles, shown as arch-topped portrait cards. */
export const insuranceRoles = {
  eyebrow: "Who we build for",
  title: "Software for Insurance Leaders Driving Claims, Underwriting and Risk Change",
  items: [
    { title: "Brokers and MGAs", media: { photo: "in-role-broker", alt: "A broker in glasses in a modern office" } as InsuranceMedia },
    { title: "Underwriting Leaders", media: { photo: "in-role-underwriting", alt: "A businesswoman seated at a meeting table" } as InsuranceMedia },
    { title: "Claims Directors", media: { photo: "in-role-claims", alt: "An inspector in a hard hat checking a building" } as InsuranceMedia },
    { title: "Actuarial and Pricing Teams", media: { photo: "in-role-actuarial", alt: "Bar charts printed on a report beside a keyboard" } as InsuranceMedia },
    { title: "Insurtech Founders", media: { photo: "in-role-founder", alt: "A founder presenting ideas to a team at a whiteboard" } as InsuranceMedia },
    { title: "Carrier Executives", media: { photo: "in-role-exec", alt: "An executive in a boardroom with a city view" } as InsuranceMedia },
  ],
};

export const insuranceLines = {
  eyebrow: "Lines of business",
  title: "AI Insurance Solutions Across Every Line of Business",
  lead: "Hover or focus a line to see what we build for it.",
  items: [
    {
      title: "Motor and auto",
      body: "Telematics pricing, photo-based damage estimates, total-loss calls and repairer network fraud signals.",
      media: { photo: "in-line-motor", alt: "A hand holding car keys" } as InsuranceMedia,
    },
    {
      title: "Property and home",
      body: "Exposure enrichment from address data, catastrophe-aware pricing and fast-track for low-severity escape-of-water claims.",
      media: { photo: "in-line-property", alt: "House keys handed over in front of a home" } as InsuranceMedia,
    },
    {
      title: "Life and pensions",
      body: "Accelerated underwriting from medical evidence, beneficiary servicing and retention models for lapsing policies.",
      media: { photo: "in-line-life", alt: "A family smiling together at home" } as InsuranceMedia,
    },
    {
      title: "Health and protection",
      body: "Pre-authorisation intake, medical record summarisation and provider billing anomaly detection.",
      media: { photo: "in-line-health", alt: "A doctor holding a stethoscope" } as InsuranceMedia,
    },
    {
      title: "Commercial and SME",
      body: "Submission ingestion from broker packs, appetite scoring and bordereaux automation for delegated authority.",
      media: { photo: "in-line-commercial", alt: "A worker walking through a large warehouse" } as InsuranceMedia,
    },
    {
      title: "Specialty and marine",
      body: "Voyage and cargo exposure tracking, sanctions screening and document-heavy placement workflows.",
      media: { photo: "in-line-specialty", alt: "A container ship at sea" } as InsuranceMedia,
    },
  ],
};

export const insuranceBenefits = {
  eyebrow: "What changes once it is live",
  title: "Business Outcomes From Custom AI Insurance Software",
  items: [
    { title: "Shorter Claims Cycles", body: "Triage at intake and fast-track settlement on clean claims take the waiting out of most files, so adjuster time goes to the claims that need judgement." },
    { title: "Less Leakage and Fraud", body: "Behavioural and network scoring catches what rule sets never described, and referrals arrive ready to investigate instead of ready to triage again." },
    { title: "Sharper Risk Selection", body: "Enriched submissions and continuously monitored experience let underwriters see segment drift early instead of in next year's loss ratio." },
    { title: "Faster Product Launches", body: "Configuration over code and an integration layer that isolates the core turn a new cover into a product decision, not a vendor release slot." },
    { title: "Defensible Automation", body: "Decision reasons, lineage, bias testing and challenger comparisons are built in, so automated outcomes can be explained to anyone who asks." },
    { title: "Service That Stops Chasing", body: "Assistants grounded in policy wording and live claim records answer status questions at once and escalate cleanly when advice is needed." },
  ],
};

export const insuranceSegments = {
  eyebrow: "Who we work with",
  title: "Explore the Range of Insurance Businesses We Support",
  items: [
    {
      title: "Insurtech Start-Ups",
      body: "Get a licensed product live: a rating service, a ledger built to your regulator's rules, a claims flow that scales past the first surge, and the reporting a capacity partner will ask for in due diligence.",
    },
    {
      title: "MGAs and Brokers",
      body: "Delegated authority runs on evidence. We automate bordereaux, binder compliance and submission handling, so the carrier relationship is governed by data rather than a monthly spreadsheet exchange.",
    },
    {
      title: "Regional and Mutual Carriers",
      body: "Modern claims and underwriting tools around the core you already trust, delivered in phases a smaller IT team can run and maintain after we leave.",
    },
    {
      title: "Global Insurers and Reinsurers",
      body: "Governed data layers, core integration and AI systems that pass security, model risk and procurement review before production, and keep passing them afterwards.",
    },
  ],
};

export const insuranceStack = {
  eyebrow: "Technologies we work with",
  title: "Expertise in Advanced Insurance Development Technologies",
  tabs: [
    { label: "Artificial intelligence", items: ["Claude", "GPT", "Gemini", "Llama", "Mistral", "LangGraph", "XGBoost", "LightGBM", "scikit-learn", "PyTorch"] },
    { label: "Document and vision", items: ["LayoutLM", "Donut", "Tesseract", "Azure Document Intelligence", "AWS Textract", "YOLO", "OpenCV", "Segment Anything"] },
    { label: "Data and analytics", items: ["PostgreSQL", "Snowflake", "Databricks", "dbt", "Airflow", "Kafka", "Neo4j", "Power BI"] },
    { label: "Core and integration", items: ["Guidewire", "Duck Creek", "Sapiens", "ACORD", "REST", "GraphQL", "Webhooks", "Event bus"] },
    { label: "Governance and cloud", items: ["SHAP", "Fairlearn", "MLflow", "Evidently", "AWS", "Azure", "Google Cloud", "Kubernetes"] },
  ],
};

export const insurancePillars = {
  eyebrow: "Why work with us",
  title: "Why Partner With Us for Intelligent Insurance Software",
  items: [
    {
      title: "We Solve Problems, Not Ship Features",
      body: "Every system is scoped against a number it has to move: cycle time, leakage, loss ratio or straight-through rate. If a piece of work cannot name its number, we will say so rather than build it.",
    },
    {
      title: "Built Around Your Core, Not Against It",
      body: "We integrate through an event layer that isolates your system of record, so new products and workflows ship without a risky core replacement.",
    },
    {
      title: "Governance Is Part of the Build",
      body: "Decision reasons, feature lineage, bias testing and challenger models arrive with the model, not retrofitted when a supervisor asks. Support and team training continue after go-live.",
    },
  ],
};

export const insuranceFaq = [
  {
    q: "How does AI insurance software shorten claims cycle times?",
    a: "By deciding what a claim is before a person opens it. Document and image understanding at first notice produce a severity and complexity score; clean low-value claims are fast-tracked and everything else is routed to the adjuster whose caseload and licence fit. Most of the saving is queueing time, not handling time.",
  },
  {
    q: "Can AI realistically reduce fraud and claims leakage?",
    a: "Yes, when it adds to your rules rather than replacing them. Behavioural and network scoring finds patterns no one has written down, and ranked referrals with the evidence attached let investigators spend time on the cases most likely to matter. We measure hit rate against your historical referrals during the pilot.",
  },
  {
    q: "Will an automated underwriting decision stand up to a regulator?",
    a: "That is a design requirement, not an afterthought. Each automated outcome is stored with its reason codes, the data it used and the model version. Bias testing and challenger comparisons run before a model prices a risk, and adverse decisions can always be routed to a person.",
  },
  {
    q: "Do we have to replace our policy administration system first?",
    a: "No. We integrate with Guidewire, Duck Creek, Sapiens and legacy cores through APIs and an event layer, so new capabilities run alongside the system of record. Replacement, if it ever makes sense, can happen later and in phases.",
  },
  {
    q: "How accurate is computer vision for damage assessment?",
    a: "It depends on the line, the photo quality and your own settlement history, which is why we benchmark against your past claims during the pilot and report accuracy honestly. Estimates outside a confidence threshold go to an adjuster automatically.",
  },
  {
    q: "What data do you need to start, and how is it protected?",
    a: "Usually a sample of historical claims or submissions, the documents attached to them and the outcomes. Data stays in your cloud tenancy or an environment you approve, personal data is minimised and masked where possible, and access is logged.",
  },
  {
    q: "How long before an insurance AI project shows a measurable result?",
    a: "A focused first workflow, such as FNOL triage or submission ingestion, usually reaches a working pilot in a few weeks. We agree the success measure and the baseline before we start, so the result is clear either way.",
  },
  {
    q: "How much does custom insurance software development cost?",
    a: "It depends on the workflows, integrations and governance involved. After a free consultation we scope a fixed first phase, so you know the cost before you commit.",
  },
];
