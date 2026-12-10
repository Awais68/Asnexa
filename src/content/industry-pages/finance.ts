import type { IndustryPageContent } from "./types";

/**
 * Finance currently renders its own bespoke page (src/app/industries/finance),
 * which wins over the shared [slug] route. This entry lets that folder be
 * removed at any time and the vertical fall back to the shared template.
 */
export const finance: IndustryPageContent = {
  slug: "finance",
  noun: "finance",
  heroEyebrow: "AI for financial services",
  heroLead:
    "AI that automates client onboarding, collects missing documents, answers policy questions from approved sources and routes sensitive cases to advisors.",
  heroAlt: "A financial analyst reviewing charts",
  intro: {
    title: "Finance software that does the reading, matching and chasing,",
    highlight: "with a full audit trail",
    paragraphs: [
      "Finance teams spend their days on work that repeats: reading documents, matching transactions and chasing missing paperwork. We build AI systems that take that on, from KYC packets and invoice matching to reconciliation and client questions.",
      "Every decision that matters still has a named human approver. The system shows its reasoning, logs every step and runs on infrastructure your risk and compliance teams sign off.",
    ],
    alt: "A financial analyst reviewing charts in an office",
  },
  impact: {
    title: "What a finance AI system is",
    highlight: "Built to Deliver",
    intro: "Targets we design and test against, measured against your own process data in the pilot.",
    stats: [
      { value: 100, suffix: "%", label: "Human sign-off on decisions", note: "Credit, payment and onboarding decisions always have a named approver." },
      { value: "24/7", label: "Client document collection", note: "Missing documents requested and chased at any hour, by design." },
      { value: "Full", label: "Audit trail", note: "Every automated step logged with its inputs and outcome." },
    ],
  },
  solutions: [
    {
      title: "Client onboarding and KYC",
      body: "Onboarding packets collected, read and checked automatically, with missing items chased and complete files passed to compliance.",
      points: [
        { title: "Document capture", body: "IDs, statements and forms read" },
        { title: "Completeness checks", body: "Missing items chased" },
        { title: "Risk flags", body: "Raised for compliance review" },
        { title: "Audit trail", body: "Every step logged" },
      ],
      alt: "Documents being reviewed for bank onboarding",
    },
    {
      title: "Invoice matching and reconciliation",
      body: "Invoices, purchase orders and receipts matched automatically, ledgers reconciled daily and exceptions routed to a reviewer.",
      points: [
        { title: "Three-way match", body: "Invoice, PO and receipt" },
        { title: "Daily reconciliation", body: "Ledger lines matched" },
        { title: "Exception queue", body: "Mismatches to a reviewer" },
        { title: "Approval logged", body: "Named approver per exception" },
      ],
      alt: "An accountant working through invoices",
    },
    {
      title: "Client service assistants",
      body: "Account, product and policy questions answered from approved sources, on web, app and phone, with sensitive cases routed to advisors.",
      points: [
        { title: "Approved answers", body: "From your policy documents" },
        { title: "Account lookups", body: "With verified identity" },
        { title: "Advisor handoff", body: "Sensitive cases to a person" },
        { title: "Every channel", body: "Web, app, chat and voice" },
      ],
      alt: "A mobile banking app on a phone",
    },
    {
      title: "Advisor and analyst support",
      body: "Meeting prep, portfolio summaries and research digests drafted from your data, ready for an advisor to review.",
      points: [
        { title: "Meeting prep", body: "Client summaries drafted" },
        { title: "Research digests", body: "From approved sources" },
        { title: "Report drafts", body: "In your house format" },
        { title: "Citations kept", body: "Every figure linked to its source" },
      ],
      alt: "A financial advisor meeting a client",
    },
  ],
  builds: [
    { label: "Matching", title: "Invoices matched before they're paid", body: "A three-way match screen that clears the routine lines and queues exceptions with the reason shown.", bullets: ["Automatic matching", "Exceptions with reasons", "Named approver"], screen: "matching" },
    { label: "Ledger", title: "Reconciliation that runs every night", body: "Ledger lines matched against bank and processor data overnight, with unmatched items ready for the morning.", bullets: ["Nightly reconciliation", "Unmatched queue", "Full change history"], screen: "ledger" },
    { label: "Dashboard", title: "Operations at a glance", body: "Onboarding status, exception volumes and service metrics on one dashboard for operations leaders.", bullets: ["Onboarding pipeline", "Exception ageing", "Weekly summary"], screen: "dashboard" },
    { label: "Integrations", title: "Connected to core systems", body: "Core banking, ERP, payment processors and CRM connected through logged APIs and webhooks.", bullets: ["Core and ERP sync", "Delivery log", "Retries and alerts"], screen: "api" },
  ],
  benefits: [
    { title: "Faster onboarding", body: "Complete files reach compliance sooner, so clients start sooner." },
    { title: "Fewer manual matches", body: "Routine lines clear automatically; people handle exceptions." },
    { title: "Stronger audit position", body: "Every automated step is logged with its inputs and outcome." },
    { title: "Better client service", body: "Questions answered at any hour from approved sources." },
    { title: "Advisor time protected", body: "Prep and summaries are drafted before the meeting." },
    { title: "Clear operational data", body: "Backlogs and exceptions visible every morning." },
  ],
  who: [
    { title: "Banks and credit unions", body: "Onboarding and service at scale, with compliance in the loop.", alt: "Staff in a bank branch" },
    { title: "Fintech companies", body: "Automation built into the product from day one.", alt: "A fintech startup team" },
    { title: "Finance leaders", body: "Process, exception and service data in one view.", alt: "Finance executives in a boardroom" },
  ],
  faqs: [
    { q: "Does the AI make credit or payment decisions?", a: "No. It prepares, checks and recommends. A named person approves every decision, and the approval is logged." },
    { q: "How is financial data protected?", a: "Data stays in infrastructure and regions you approve, access is role-based and logged, and model providers are configured with their no-training options." },
    { q: "Can it integrate with our core systems?", a: "We integrate through APIs, approved middleware or secure file exchange. We confirm the path during scoping." },
    { q: "How do you test accuracy?", a: "We build an evaluation set from your own historical cases and measure against it before launch, then monitor in production." },
    { q: "How long does a first release take?", a: "A focused first release, such as invoice matching or onboarding document collection, typically takes eight to ten weeks." },
  ],
  projects: ["odoo-integration-hub", "digital-fte-dashboard", "one-sight-analytics-dashboard", "ksor-knowledge-system-of-record"],
  cta: { title: "Let the software do the reading and matching", body: "Tell us which finance workflow repeats the most. We'll come back with a spec and a first release." },
};
