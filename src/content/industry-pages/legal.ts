import type { IndustryPageContent } from "./types";

export const legal: IndustryPageContent = {
  slug: "legal",
  noun: "legal",
  heroEyebrow: "AI for law firms and legal teams",
  heroLead:
    "AI intake that collects matter details, sorts inquiries by practice area and queues each one for an attorney, so no promising client waits until Monday.",
  heroAlt: "Law books and papers on an office desk",
  intro: {
    title: "Legal software that captures every inquiry and",
    highlight: "keeps attorneys in control",
    paragraphs: [
      "New inquiries arrive by web form, phone and email at all hours, and most firms answer them in the order someone gets to them. We build intake that responds at once, asks the questions your attorneys would ask, checks for conflicts and urgency, and turns each inquiry into a structured matter summary.",
      "The system gives no legal advice. It collects, sorts and summarises; an attorney reviews every matter and decides what happens next. Documents stay in your environment, access is logged, and the summaries follow the format your team already uses.",
    ],
    alt: "A lawyer reviewing documents at a desk",
  },
  impact: {
    title: "What legal intake is",
    highlight: "built to deliver",
    intro: "Targets we design and test against, measured against your own intake data during the pilot.",
    stats: [
      { value: "24/7", label: "Inquiry response", note: "Every new inquiry acknowledged and questioned at once, by design." },
      { value: "2x", label: "Faster initial intake", note: "Design target versus your current intake time, measured in the pilot." },
      { value: 100, suffix: "%", label: "Attorney review", note: "No matter is accepted or declined without an attorney. By design." },
    ],
  },
  solutions: [
    {
      title: "Client intake and qualification",
      body: "Guided conversations that collect the facts of a matter, the parties involved and the deadlines, and qualify the inquiry against your firm's criteria.",
      points: [
        { title: "Guided questions", body: "Practice-specific intake flows" },
        { title: "Deadline capture", body: "Limitation dates flagged early" },
        { title: "Qualification", body: "Fit checked against your criteria" },
        { title: "Matter summary", body: "A clean brief for the attorney" },
      ],
      alt: "An attorney meeting a client for a consultation",
    },
    {
      title: "Practice-area routing",
      body: "Each inquiry sorted by practice area, urgency and value, and placed in the right attorney's queue with the reason shown.",
      points: [
        { title: "Area tagging", body: "Employment, family, property and more" },
        { title: "Urgency scoring", body: "Time-critical matters surface first" },
        { title: "Queue assignment", body: "The right attorney, every time" },
        { title: "Conflict prompts", body: "Parties checked against your records" },
      ],
      alt: "A laptop showing a contract in a law firm",
    },
    {
      title: "Document review and drafting support",
      body: "First-pass review of contracts and correspondence: key clauses extracted, unusual terms highlighted and drafts prepared for an attorney to edit.",
      points: [
        { title: "Clause extraction", body: "Key terms pulled into a table" },
        { title: "Risk highlights", body: "Unusual terms flagged for review" },
        { title: "Draft letters", body: "First drafts in your house style" },
        { title: "Citations kept", body: "Every point links to its source" },
      ],
      alt: "A paralegal organising files",
    },
    {
      title: "Client communication",
      body: "Status updates, document requests and appointment scheduling handled automatically, so clients stay informed without extra calls to the office.",
      points: [
        { title: "Status updates", body: "Clients told where their matter stands" },
        { title: "Document requests", body: "Missing papers chased automatically" },
        { title: "Scheduling", body: "Consultations booked into calendars" },
        { title: "Secure portal", body: "Files shared over an encrypted link" },
      ],
      alt: "The columns of a courthouse",
    },
  ],
  builds: [
    { label: "Intake queue", title: "Every new matter, sorted and summarised", body: "A queue of new inquiries matched to practice areas and attorneys, with the summary and the open questions on one screen.", bullets: ["Matter summaries", "Owner per inquiry", "Nothing closed without review"], screen: "matching" },
    { label: "Firm dashboard", title: "Intake performance at a glance", body: "Inquiry volumes, response times, conversion by practice area and source, all in one dashboard for the managing partner.", bullets: ["Volume by practice area", "Response time tracking", "Weekly partner summary"], screen: "dashboard" },
    { label: "Integrations", title: "Connected to your practice management", body: "Matters, contacts and documents written to your practice-management and document systems through their APIs, with every call logged.", bullets: ["PMS and DMS sync", "Delivery log and retries", "Audit trail per matter"], screen: "api" },
    { label: "Knowledge", title: "Firm guidance in one editable place", body: "Intake scripts, practice FAQs and engagement terms kept in an editor your team controls, with approval before anything goes live.", bullets: ["Edit without a developer", "Approval workflow", "Version history"], screen: "cms" },
  ],
  benefits: [
    { title: "More matters won", body: "Fast, thorough responses reach good clients before they call the next firm." },
    { title: "Cleaner intake data", body: "Every matter arrives with the same fields complete, ready for conflict checks." },
    { title: "Attorney time protected", body: "Lawyers review summaries instead of running first calls." },
    { title: "Consistent experience", body: "Every prospective client gets the same professional first contact." },
    { title: "Fewer missed deadlines", body: "Limitation dates are captured and flagged at intake." },
    { title: "Clear reporting", body: "Partners see which practice areas and sources bring the best work." },
  ],
  who: [
    { title: "Attorneys", body: "Matter summaries ready to review instead of first calls to run.", alt: "An attorney in an office" },
    { title: "Small and mid-sized firms", body: "Big-firm responsiveness without hiring an intake team.", alt: "A small law firm team" },
    { title: "Legal operations leaders", body: "Intake, routing and conversion data across every office.", alt: "A legal operations meeting" },
  ],
  faqs: [
    { q: "Does the system give legal advice?", a: "No. It collects facts, sorts inquiries and drafts summaries. An attorney reviews every matter and makes every decision." },
    { q: "Can it check for conflicts?", a: "It can compare parties named in an inquiry against your client and matter records and flag possible conflicts for review. The conflict decision stays with your team." },
    { q: "Where are our documents stored?", a: "In your environment or a region you approve. Access is role-based and logged, and model providers are configured with their no-training options." },
    { q: "Which practice-management systems do you support?", a: "We integrate through the system's API. We confirm the integration path during scoping and tell you early if a system can't support it." },
    { q: "How long does a first release take?", a: "An intake assistant for one or two practice areas typically takes six to eight weeks from the approved spec." },
  ],
  projects: ["ksor-knowledge-system-of-record", "customer-support-agent", "openai-workflow-automation", "digital-fte-dashboard"],
  cta: { title: "Answer every new inquiry while it's still warm", body: "Tell us how inquiries reach your firm today. We'll come back with an intake design and a first release for one practice area." },
};
