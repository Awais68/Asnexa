import type { IndustryPageContent } from "./types";

export const insurance: IndustryPageContent = {
  slug: "insurance",
  noun: "insurance",
  heroEyebrow: "AI for insurers and brokers",
  heroLead:
    "Assistants that capture claim details, answer coverage questions from approved policy documents and escalate complex cases to licensed agents.",
  heroAlt: "An insurance agent with a client",
  intro: {
    title: "Insurance software that speeds up claims and",
    highlight: "keeps licensed agents in charge",
    paragraphs: [
      "First notice of loss, policy questions and claim status calls take up most of an insurer's service capacity. We build assistants that take a claim report by chat, voice or app, collect photos and documents, and answer coverage questions from the exact policy wording.",
      "Coverage decisions and settlements stay with licensed people. The assistant explains what a policy document says, never what a claim will pay, and passes complex or sensitive cases to an agent with everything already collected.",
    ],
    alt: "An insurance agent consulting a client",
  },
  impact: {
    title: "What an insurance assistant is",
    highlight: "built to deliver",
    intro: "Targets we design and test against, measured against your own claims data in the pilot.",
    stats: [
      { value: "24/7", label: "First notice of loss", note: "Claims reported at any hour, with photos and documents, by design." },
      { value: 100, suffix: "%", label: "Answers cite the policy", note: "Coverage answers quote the policy wording they come from." },
      { value: 100, suffix: "%", label: "Licensed review of decisions", note: "Coverage and settlement decisions stay with licensed staff." },
    ],
  },
  solutions: [
    {
      title: "Claims intake",
      body: "First notice of loss taken by chat, voice or app: what happened, when and where, with photos and documents collected in the same conversation.",
      points: [
        { title: "Guided reporting", body: "The right questions per claim type" },
        { title: "Photo capture", body: "Damage photos uploaded in chat" },
        { title: "Document collection", body: "Reports and receipts gathered" },
        { title: "Claim file created", body: "Written to your claims system" },
      ],
      alt: "A phone photographing damage after a car accident",
    },
    {
      title: "Policy and coverage questions",
      body: "Policyholders ask what their policy covers and get an answer that quotes the exact policy wording, with the document linked.",
      points: [
        { title: "Policy-specific answers", body: "From the customer's own policy" },
        { title: "Quoted wording", body: "Every answer cites the clause" },
        { title: "Plain language", body: "Explained without jargon" },
        { title: "Agent handoff", body: "Complex questions to a person" },
      ],
      alt: "Insurance policy documents being signed",
    },
    {
      title: "Claims triage and assessment support",
      body: "New claims sorted by type, severity and fraud indicators, with a summary ready for the adjuster and missing information already requested.",
      points: [
        { title: "Severity scoring", body: "Urgent claims surface first" },
        { title: "Fraud indicators", body: "Flagged for human review" },
        { title: "Adjuster summary", body: "One page per claim" },
        { title: "Status updates", body: "Claimants kept informed" },
      ],
      alt: "An inspector assessing damage to a home",
    },
    {
      title: "Voice service desk",
      body: "A voice agent that answers the service line, handles policy changes and status questions, and transfers to an agent with a summary.",
      points: [
        { title: "Call answering", body: "No queue at peak times" },
        { title: "Policy changes", body: "Addresses, vehicles and drivers" },
        { title: "Claim status", body: "From the claims system" },
        { title: "Warm transfer", body: "Summary passed to the agent" },
      ],
      alt: "A call centre agent wearing a headset",
    },
  ],
  builds: [
    { label: "Claims queue", title: "Every new claim, triaged and assigned", body: "New claims matched to adjusters by type and severity, with the summary and missing items on one screen.", bullets: ["Severity-based routing", "Owner per claim", "Fraud flags for review"], screen: "matching" },
    { label: "Dashboard", title: "Claims operations at a glance", body: "Claim volumes, cycle times, backlog and service metrics on one dashboard for claims leaders.", bullets: ["Backlog by stage", "Cycle time tracking", "Weekly summary"], screen: "dashboard" },
    { label: "Integrations", title: "Connected to policy and claims systems", body: "Policy administration, claims and CRM systems connected through logged APIs and webhooks.", bullets: ["Policy lookups", "Claim file creation", "Delivery log and retries"], screen: "api" },
    { label: "Policy content", title: "Policy wording the assistant can quote", body: "Policy documents and FAQs managed in an editor, versioned, so the assistant always quotes the wording in force.", bullets: ["Version per policy form", "Approval before publishing", "History kept"], screen: "cms" },
  ],
  benefits: [
    { title: "Faster first notice of loss", body: "Claims are reported the moment they happen, with evidence attached." },
    { title: "Shorter cycle times", body: "Adjusters start with a complete file, not a phone call." },
    { title: "Fewer service calls", body: "Policy and status questions are answered automatically." },
    { title: "Earlier fraud signals", body: "Indicators are flagged for review at intake." },
    { title: "Consistent answers", body: "Every coverage answer quotes the same policy wording." },
    { title: "Better retention", body: "Policyholders who are kept informed stay longer." },
  ],
  who: [
    { title: "Claims teams", body: "Complete files and triaged queues from day one.", alt: "A claims adjuster on an inspection" },
    { title: "Brokers and agencies", body: "Client questions answered around the clock.", alt: "An insurance broker in an office" },
    { title: "Insurance leaders", body: "Claims, service and retention data in one view.", alt: "An insurance team meeting" },
  ],
  faqs: [
    { q: "Does the assistant decide whether a claim is covered?", a: "No. It explains what the policy wording says and collects the claim. Coverage and settlement decisions stay with licensed staff." },
    { q: "Can it handle photos and documents?", a: "Yes. Claimants upload photos and documents in the conversation, and they're attached to the claim file." },
    { q: "How do you handle fraud?", a: "The system flags indicators for human review. It never accuses a claimant or denies a claim on its own." },
    { q: "Which claims systems do you integrate with?", a: "Any system with a usable API. We confirm the integration path during scoping." },
    { q: "How long does a first release take?", a: "A claims intake assistant for one product line typically takes six to eight weeks from the approved spec." },
  ],
  projects: ["customer-support-agent", "ronin-e-warranty-management-dashboard", "ksor-knowledge-system-of-record", "digital-fte-dashboard"],
  cta: { title: "Take the first claim call off your team's plate", body: "Tell us which product line drives the most claims calls. We'll come back with a spec and a first release." },
};
