import type { IndustryPageContent } from "./types";

export const construction: IndustryPageContent = {
  slug: "construction",
  noun: "construction",
  heroEyebrow: "AI for construction teams",
  heroLead:
    "AI that collects site updates from crews by form or voice note and compiles a daily report for the project lead, before the evening call.",
  heroAlt: "A construction site",
  localPhotos: {
    hero: "/industries/construction/hero-site-skyline.jpg",
    organic: "/industries/construction/organic-crane.jpg",
    intro: "/industries/construction/intro-crew.jpg",
    solutions: [
      "/industries/construction/sol-reports.jpg",
      "/industries/construction/sol-tracking.jpg",
      "/industries/construction/sol-materials.jpg",
      "/industries/construction/sol-safety.jpg",
    ],
    who: [
      "/industries/construction/who-foreman.jpg",
      "/industries/construction/who-manager.jpg",
      "/industries/construction/who-leader.jpg",
    ],
  },
  intro: {
    title: "Construction Software That Captures What Happened on Site and",
    highlight: "Gets It to the People Who Need It",
    paragraphs: [
      "Site updates arrive as voice notes, photos and messages scattered across a dozen phones. We build tools that collect them from crews, structure them by project, trade and task, and compile the daily report your project lead would otherwise write at night.",
      "Project managers stay in charge. The system drafts reports, flags delays, safety observations and material issues, and nothing goes to a client until someone on your team has reviewed it.",
    ],
    alt: "A construction crew in helmets on site",
  },
  impact: {
    title: "What a Site Reporting System Is",
    highlight: "Built to Deliver",
    intro: "Targets we design and test against, measured against your own reporting during the pilot.",
    stats: [
      { value: "Daily", label: "Site report, compiled", note: "Drafted from crew updates every day, by design." },
      { value: "< 2 min", label: "Voice note to structured update", note: "Design target per update, measured in the pilot." },
      { value: 100, suffix: "%", label: "Reviewed before sending", note: "A project manager approves every client report." },
    ],
  },
  solutions: [
    {
      title: "Daily Site Reports",
      body: "Crews send voice notes, photos and short forms; the system compiles them into a daily report by project, trade and task.",
      points: [
        { title: "Voice notes", body: "Updates without typing on site" },
        { title: "Photo capture", body: "Tagged to task and location" },
        { title: "Daily compilation", body: "One report per project" },
        { title: "PM review", body: "Approved before it's sent" },
      ],
      alt: "A construction worker using a phone on site",
    },
    {
      title: "Project Tracking and Delays",
      body: "Progress compared with the programme, delays flagged with their cause, and look-ahead summaries written for weekly meetings.",
      points: [
        { title: "Progress vs plan", body: "By task and trade" },
        { title: "Delay flags", body: "With the reason recorded" },
        { title: "Look-ahead summaries", body: "For the weekly meeting" },
        { title: "Client updates", body: "Drafted for PM approval" },
      ],
      alt: "A site manager reviewing blueprints on a tablet",
    },
    {
      title: "Materials and Deliveries",
      body: "Deliveries logged against orders, shortages flagged early and supplier follow-ups sent automatically.",
      points: [
        { title: "Delivery logging", body: "Photo of the docket, done" },
        { title: "Order matching", body: "Against purchase orders" },
        { title: "Shortage alerts", body: "Before they stop work" },
        { title: "Supplier follow-up", body: "Late deliveries chased" },
      ],
      alt: "Building materials delivered to a site",
    },
    {
      title: "Safety and Compliance",
      body: "Safety observations, toolbox talks and inspections recorded with photos, and incidents routed to the safety lead at once.",
      points: [
        { title: "Observations", body: "Reported by voice or photo" },
        { title: "Toolbox talks", body: "Attendance recorded" },
        { title: "Inspections", body: "Checklists on a phone" },
        { title: "Incident routing", body: "Straight to the safety lead" },
      ],
      alt: "A construction safety inspection",
    },
  ],
  builds: [
    { label: "Project dashboard", title: "Every Site at a Glance", body: "Progress, delays, deliveries and safety observations across every project on one dashboard.", bullets: ["Progress by project", "Open delays and issues", "Daily summary"], screen: "dashboard" },
    { label: "Procurement", title: "Deliveries matched to orders", body: "Delivery dockets matched against purchase orders and invoices, with discrepancies queued for approval.", bullets: ["Docket matching", "Exceptions to review", "Approval logged"], screen: "matching" },
    { label: "Materials", title: "Materials tracked across sites", body: "Stock on site and in the yard synced with orders, so shortages show up before they stop work.", bullets: ["Stock by site", "Shortage alerts", "Change history"], screen: "inventory" },
    { label: "Integrations", title: "Connected to your project tools", body: "Project management, accounting and document systems connected through logged APIs and webhooks.", bullets: ["PM tool sync", "Delivery log", "Retries and alerts"], screen: "api" },
  ],
  benefits: [
    { title: "Reports without the late nights", body: "Daily reports are drafted from crew updates automatically." },
    { title: "Earlier warning of delays", body: "Issues are flagged the day they happen." },
    { title: "Fewer material shortages", body: "Deliveries and stock are tracked against need." },
    { title: "Better safety records", body: "Observations and inspections are logged with evidence." },
    { title: "Happier Clients", body: "Regular, accurate updates build trust." },
    { title: "A clear project record", body: "Every update is stored by date, task and location." },
  ],
  who: [
    { title: "Site Foremen", body: "Updates by voice note, no paperwork at the end of the day.", alt: "A construction foreman on site" },
    { title: "Project Managers", body: "Daily reports drafted and delays flagged automatically.", alt: "A project manager in a construction office" },
    { title: "Construction Leaders", body: "Progress and risk across every project.", alt: "A construction company meeting" },
  ],
  faqs: [
    { q: "Do crews need to install an app?", a: "Not necessarily. Updates can be sent by WhatsApp, SMS or a simple web form, whichever your crews already use." },
    { q: "Does the report go to the client automatically?", a: "No. A project manager reviews and approves every report before it's sent." },
    { q: "Which project tools do you integrate with?", a: "Any tool with a usable API. We confirm the integration path during scoping." },
    { q: "Does it work without signal on site?", a: "Updates queue on the phone and send when a connection returns." },
    { q: "How long does a first release take?", a: "A daily site reporting system for one project typically takes four to six weeks from the approved spec." },
  ],
  projects: ["digital-fte-dashboard", "task-automation-engine", "one-sight-analytics-dashboard", "odoo-integration-hub"],
  cta: { title: "Get the Daily Report Written Before the Crew Leaves Site", body: "Tell us how site updates reach you today. We'll come back with a spec and a first release for one project." },
};
