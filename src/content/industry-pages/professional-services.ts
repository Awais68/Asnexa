import type { IndustryPageContent } from "./types";

export const professionalServices: IndustryPageContent = {
  slug: "professional-services",
  noun: "professional services",
  heroEyebrow: "AI for agencies and consultancies",
  heroLead:
    "AI onboarding that sends welcome steps, collects kickoff details and sets up project records across your tools, so a new client starts on day one.",
  heroAlt: "Consultants in a meeting",
  localPhotos: {
    hero: "/industries/professional-services/hero-team.jpg",
    organic: "/industries/professional-services/organic-team.jpg",
    intro: "/industries/professional-services/intro-brainstorm.jpg",
    solutions: [
      "/industries/professional-services/sol-kickoff.jpg",
      "/industries/professional-services/sol-pmboard.jpg",
      "/industries/professional-services/sol-consulting.jpg",
      "/industries/professional-services/sol-handshake.jpg",
    ],
    who: [
      "/industries/professional-services/who-founder.jpg",
      "/industries/professional-services/who-team.jpg",
      "/industries/professional-services/who-partners.jpg",
    ],
  },
  intro: {
    title: "Professional Services Software That Onboards Clients and",
    highlight: "Keeps Delivery on Track",
    paragraphs: [
      "Every new client means the same setup: welcome emails, kickoff questionnaires, contracts, a project in the PM tool, a channel in Slack and a folder in Drive. We build automations that do it in minutes and agents that collect what's missing without anyone chasing.",
      "Partners and account leads stay in charge of the relationship. The system handles the admin, drafts the status updates and flags risks, and every client-facing message can be reviewed before it goes out.",
    ],
    alt: "Consultants meeting in an office",
  },
  impact: {
    title: "What a Services Automation Is",
    highlight: "Built to Deliver",
    intro: "Targets we design and test against, measured against your own onboarding data in the pilot.",
    stats: [
      { value: "< 1 day", label: "Signed contract to kickoff-ready", note: "Design target for full project setup, measured in the pilot." },
      { value: 100, suffix: "%", label: "Projects set up the same way", note: "Every client gets the same records, folders and steps, by design." },
      { value: "24/7", label: "Client questions answered", note: "From your engagement documents, with handoff to the account lead." },
    ],
  },
  solutions: [
    {
      title: "Client Onboarding Automation",
      body: "Welcome steps, kickoff questionnaires and contracts sent automatically, and missing details chased until the file is complete.",
      points: [
        { title: "Welcome sequence", body: "Sent the moment a deal closes" },
        { title: "Kickoff questionnaire", body: "Answers collected conversationally" },
        { title: "Contract tracking", body: "Signatures chased politely" },
        { title: "Completeness checks", body: "Nothing missing at kickoff" },
      ],
      alt: "A client kickoff meeting at an agency",
    },
    {
      title: "Project Setup Across Your Tools",
      body: "Projects, channels, folders and billing records created across your stack from one trigger, named and structured the same way every time.",
      points: [
        { title: "PM tool setup", body: "Projects and tasks from a template" },
        { title: "Workspace setup", body: "Slack channels and Drive folders" },
        { title: "Billing records", body: "Created in your accounting tool" },
        { title: "MCP integrations", body: "Agents work inside your tools" },
      ],
      alt: "A project management board on a laptop",
    },
    {
      title: "Status Reporting",
      body: "Weekly status updates drafted from your PM tool, time tracking and messages, ready for the account lead to review and send.",
      points: [
        { title: "Drafted updates", body: "From real project data" },
        { title: "Risk flags", body: "Overruns and blockers surfaced" },
        { title: "Lead review", body: "Approved before sending" },
        { title: "Client portal", body: "History in one place" },
      ],
      alt: "An accountant consulting with a client",
    },
    {
      title: "Knowledge and Proposals",
      body: "Past proposals, case studies and methods searchable in seconds, with first drafts of new proposals written from your own material.",
      points: [
        { title: "Searchable knowledge", body: "Across proposals and methods" },
        { title: "Proposal drafts", body: "From your past work" },
        { title: "Citations kept", body: "Every claim linked to a source" },
        { title: "House style", body: "Your voice, consistently" },
      ],
      alt: "A welcome handshake in an office",
    },
  ],
  builds: [
    { label: "Ops dashboard", title: "Every Client and Project at a Glance", body: "Onboarding status, project health, utilisation and open risks on one dashboard for partners.", bullets: ["Onboarding pipeline", "Project health", "Weekly summary"], screen: "dashboard" },
    { label: "Integrations", title: "Connected to the tools you already use", body: "CRM, PM tools, Slack, Drive and accounting connected through logged APIs, webhooks and MCP servers.", bullets: ["CRM-triggered setup", "Delivery log", "Retries and alerts"], screen: "api" },
    { label: "Knowledge", title: "Your methods in one editable place", body: "Playbooks, templates and case studies managed in an editor, so proposals and answers always use the current version.", bullets: ["Edit without a developer", "Approval before publishing", "Version history"], screen: "cms" },
    { label: "Billing", title: "Invoices matched to the work", body: "Invoices checked against contracts and time records, with mismatches queued for the account lead.", bullets: ["Contract matching", "Exceptions to review", "Approval logged"], screen: "matching" },
  ],
  benefits: [
    { title: "Faster time to kickoff", body: "Clients are set up and ready in hours, not weeks." },
    { title: "A consistent first impression", body: "Every client gets the same professional onboarding." },
    { title: "Less admin for delivery teams", body: "Setup and status reports are handled automatically." },
    { title: "Earlier risk warnings", body: "Overruns and blockers are flagged from real project data." },
    { title: "Better proposals, faster", body: "First drafts are built from your best past work." },
    { title: "Knowledge that stays", body: "Methods and lessons are kept, not lost when people leave." },
  ],
  who: [
    { title: "Agency Founders", body: "A business that scales without more admin staff.", alt: "An agency founder in an office" },
    { title: "Consulting Teams", body: "More time on client work, less on setup and reporting.", alt: "A consulting team workshop" },
    { title: "Partners and Practice Leads", body: "Pipeline, delivery and utilisation data in one view.", alt: "Professional services partners meeting" },
  ],
  faqs: [
    { q: "Which tools do you integrate with?", a: "Common CRMs, PM tools, Slack, Google Workspace, Microsoft 365 and accounting systems, through their APIs or MCP servers we write for them." },
    { q: "Will clients receive messages without review?", a: "Only the ones you choose, such as welcome steps. Status updates and anything sensitive can require approval before sending." },
    { q: "Can it learn our methods?", a: "It retrieves from your own playbooks and past work at request time. Your material isn't used to train a model." },
    { q: "Is this a template or custom build?", a: "Custom. We map your onboarding and delivery steps first, then build around them." },
    { q: "How long does a first release take?", a: "An onboarding automation typically takes three to five weeks from the approved spec." },
  ],
  projects: ["upwork-automation", "gtm100-campaign-manager", "ksor-knowledge-system-of-record", "openai-workflow-automation"],
  cta: { title: "Start Every Client on Day One", body: "Walk us through your onboarding checklist. We'll come back with a spec and a first release." },
};
