import type { IndustryPageContent } from "./types";

export const sports: IndustryPageContent = {
  slug: "sports",
  noun: "sports",
  heroEyebrow: "AI for sports venues and clubs",
  heroLead:
    "Event-day assistants that answer fan questions on gates, parking and bag policy straight from your published guides, so stewards can get on with the crowd.",
  heroAlt: "A stadium crowd at night",
  localPhotos: {
    hero: "/industries/sports/hero-crowd-network.jpg",
    organic: "/industries/sports/organic-team.jpg",
    who: [null, "/industries/sports/who-analytics.jpg", null],
  },
  intro: {
    title: "Sports Software That Answers Every Fan and",
    highlight: "Keeps Match Day Moving",
    paragraphs: [
      "On match day the same questions arrive thousands of times: which gate, where to park, what bag is allowed, how to get a refund. We build assistants that answer them instantly from your published venue guides and ticketing data, on your app, website and messaging channels.",
      "Answers come only from sources your team approves, and every reply links to its source. Anything about safety, accessibility needs or a ticket dispute goes straight to a person on your operations team.",
    ],
    alt: "Fans in the seats of a sports stadium",
  },
  impact: {
    title: "What a Fan Assistant Is",
    highlight: "Built to Deliver",
    intro: "Targets we design and load-test against before match day, then measure live.",
    stats: [
      { value: "< 3s", label: "Answer time at peak", note: "Design target during gate opening, load-tested before launch." },
      { value: 100, suffix: "%", label: "Answers with a source", note: "Every reply links to the venue guide it came from, by design." },
      { value: "24/7", label: "Fan support", note: "Questions answered before, during and after events." },
    ],
  },
  solutions: [
    {
      title: "Event-Day Fan Support",
      body: "Gates, seats, parking, bag policy, food and transport, answered in seconds from your venue guides, on every channel fans already use.",
      points: [
        { title: "Gate and seat lookup", body: "From the ticket or section number" },
        { title: "Bag and entry policy", body: "Always the current version" },
        { title: "Live updates", body: "Delays and gate changes pushed" },
        { title: "Multilingual", body: "Visiting fans answered in their language" },
      ],
      alt: "A crowd queuing at a stadium entrance gate",
    },
    {
      title: "Ticketing and Membership Help",
      body: "Transfers, refunds, membership renewals and seat upgrades handled from your ticketing system, with disputes passed to the box office.",
      points: [
        { title: "Ticket transfers", body: "Guided step by step" },
        { title: "Refund status", body: "Checked against the order" },
        { title: "Membership renewals", body: "Reminders and renewal links" },
        { title: "Box office handoff", body: "Disputes go to a person" },
      ],
      alt: "A fan using a smartphone in a stadium",
    },
    {
      title: "Venue Operations",
      body: "Steward reports, incident logs and facilities requests collected by voice or chat and routed to the right control-room team.",
      points: [
        { title: "Incident capture", body: "Reported by voice in seconds" },
        { title: "Facilities requests", body: "Routed to the right team" },
        { title: "Shift briefings", body: "Generated from the event plan" },
        { title: "Post-event report", body: "Compiled automatically" },
      ],
      alt: "Cars parked at a sports venue",
    },
    {
      title: "Fan Engagement and Commerce",
      body: "Personalised offers for merchandise, food and future fixtures, based on what each fan actually buys and attends.",
      points: [
        { title: "Personalised offers", body: "Based on attendance and purchases" },
        { title: "Merch assistant", body: "Sizes, stock and delivery questions" },
        { title: "Fixture reminders", body: "Sent to fans who attend" },
        { title: "Feedback capture", body: "Post-match surveys summarised" },
      ],
      alt: "Tickets being scanned on match day",
    },
  ],
  builds: [
    { label: "Ops dashboard", title: "Match Day at a Glance", body: "Question volumes, top topics, escalations and incidents on one live screen for the operations room.", bullets: ["Live question volume", "Escalations by type", "Post-event summary"], screen: "dashboard" },
    { label: "Integrations", title: "Connected to ticketing and venue systems", body: "Ticketing, membership and CRM systems connected through their APIs, with every call logged and retried on failure.", bullets: ["Ticketing lookups", "Webhook delivery log", "Failure alerts"], screen: "api" },
    { label: "Venue guide", title: "One editable source of truth", body: "Gate maps, policies and FAQs kept in an editor your operations team controls. The assistant answers from the new version at once.", bullets: ["Edit without a developer", "Approval before publishing", "Version history"], screen: "cms" },
    { label: "Merch store", title: "Merchandise that sells on match day", body: "A storefront with stock, sizing and delivery questions answered by the assistant, and click-and-collect at the venue.", bullets: ["Size guidance", "Click-and-collect", "Stock alerts"], screen: "storefront" },
  ],
  benefits: [
    { title: "Shorter queues at help points", body: "Fans get answers on their phone instead of queuing for a steward." },
    { title: "Fewer wrong-gate arrivals", body: "Clear directions before fans leave home reduce crowding at the wrong entrance." },
    { title: "Consistent information", body: "Every channel gives the same, current answer." },
    { title: "Operations insight", body: "See which questions spike, and fix the signage or guide behind them." },
    { title: "More secondary revenue", body: "Relevant offers for food, merchandise and fixtures." },
    { title: "Staff freed for the crowd", body: "Stewards focus on safety, not repeated questions." },
  ],
  who: [
    { title: "Venue Operations Teams", body: "Fewer repeated questions and a live picture of what fans need.", alt: "Stadium operations staff at work" },
    { title: "Clubs and Franchises", body: "Better fan experience and membership retention.", alt: "Football club staff in an office" },
    { title: "Commercial Leaders", body: "Attendance, engagement and spend data in one place.", alt: "Sports executives in a meeting" },
  ],
  faqs: [
    { q: "Can it handle match-day traffic?", a: "We load-test against your expected peak before launch and size the infrastructure for it. Answers come from a pre-indexed guide, so they stay fast under load." },
    { q: "What if the guide doesn't cover a question?", a: "The assistant says it doesn't know and points the fan to the right help point or contact. It never guesses." },
    { q: "Does it work in our app?", a: "Yes. We can embed it in your app and website and connect it to messaging channels such as WhatsApp." },
    { q: "How are safety issues handled?", a: "Anything about safety, medical needs or accessibility is passed to your operations team immediately, with the fan's location if they share it." },
    { q: "How long does a first release take?", a: "An event-day assistant on one channel typically takes four to six weeks, timed to launch before a fixture with lower attendance." },
  ],
  projects: ["movie-ticket-booking", "ksor-knowledge-system-of-record", "customer-support-agent", "e-commerce-storefront"],
  cta: { title: "Answer Every Fan Before They Reach the Gate", body: "Send us your venue guide and your busiest questions. We'll come back with a spec and a launch plan for your next fixture." },
};
