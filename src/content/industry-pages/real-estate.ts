import type { IndustryPageContent } from "./types";

export const realEstate: IndustryPageContent = {
  slug: "real-estate",
  noun: "real estate",
  heroEyebrow: "AI for real estate teams",
  heroLead:
    "AI follow-up that replies to listing inquiries out of hours, qualifies the lead and offers viewing slots for an agent to confirm.",
  heroAlt: "The exterior of a modern house",
  intro: {
    title: "Real estate software that answers every lead and",
    highlight: "books the viewing",
    paragraphs: [
      "Most listing inquiries arrive in the evening and at weekends, when agents are showing properties or off the clock. We build assistants that reply within seconds, answer questions from the listing, ask the qualifying questions your agents care about and offer viewing times from their calendars.",
      "Agents stay in charge of every relationship. The assistant hands over a qualified lead with the conversation attached, never quotes prices beyond the listing and never commits to anything an agent hasn't approved.",
    ],
    alt: "An agent showing a house to buyers",
  },
  impact: {
    title: "What real estate follow-up is",
    highlight: "Built to Deliver",
    intro: "Targets we design and test against, then measure against your own lead data in the pilot.",
    stats: [
      { value: "< 60s", label: "First reply to a new lead", note: "Design target at any hour, measured in the pilot." },
      { value: "24/7", label: "Viewing requests captured", note: "Slots offered from agents' calendars, by design." },
      { value: 100, suffix: "%", label: "Agent-confirmed viewings", note: "Every viewing is confirmed by an agent before it's final." },
    ],
  },
  solutions: [
    {
      title: "Listing inquiry assistant",
      body: "Answers questions about a property from the listing and your approved details: size, features, availability, nearby schools and transport.",
      points: [
        { title: "Listing answers", body: "From your listing data only" },
        { title: "Every channel", body: "Portals, website, WhatsApp and SMS" },
        { title: "Multilingual", body: "Buyers answered in their language" },
        { title: "Photo and floorplan links", body: "Sent on request" },
      ],
      alt: "A bright modern apartment living room",
    },
    {
      title: "Lead Qualification",
      body: "A short, friendly set of questions on budget, timing, financing and must-haves, so agents know which leads to call first.",
      points: [
        { title: "Budget and timing", body: "Captured in the first conversation" },
        { title: "Financing status", body: "Pre-approval asked, not assumed" },
        { title: "Lead scoring", body: "Hot leads surface first" },
        { title: "CRM update", body: "Written to the lead record" },
      ],
      alt: "A couple holding the keys to a new home",
    },
    {
      title: "Viewing scheduling",
      body: "Viewing times offered from agents' calendars, confirmed by the agent, with reminders sent to the buyer before the appointment.",
      points: [
        { title: "Calendar sync", body: "Only real availability offered" },
        { title: "Agent confirmation", body: "Nothing booked without approval" },
        { title: "Reminders", body: "Fewer missed viewings" },
        { title: "Reschedules", body: "Handled without phone tag" },
      ],
      alt: "An agent working on a property listing at a laptop",
    },
    {
      title: "Nurture and follow-up",
      body: "Leads that aren't ready yet get useful, well-timed follow-up: new matching listings, price changes and open-house invitations.",
      points: [
        { title: "Matching alerts", body: "New listings that fit the brief" },
        { title: "Price changes", body: "Buyers told when a price moves" },
        { title: "Open homes", body: "Invitations to nearby viewings" },
        { title: "Re-engagement", body: "Quiet leads checked in on" },
      ],
      alt: "Buyers at an open house viewing",
    },
  ],
  builds: [
    { label: "Lead dashboard", title: "Every lead and viewing in one view", body: "New leads, qualification scores, upcoming viewings and agent response times, all on one dashboard for the principal.", bullets: ["Leads by source and score", "Upcoming viewings", "Agent response tracking"], screen: "dashboard" },
    { label: "CRM sync", title: "Connected to your CRM and portals", body: "Leads from every portal and channel land in your CRM with the conversation attached, through logged API calls and webhooks.", bullets: ["Portal lead capture", "CRM write-back", "Retries and alerts"], screen: "api" },
    { label: "Listing content", title: "Listings written and published faster", body: "AI drafts listing descriptions from property details and photos, and an agent edits and publishes with a live preview.", bullets: ["Drafts from property data", "Brand tone kept", "Agent approval"], screen: "cms" },
    { label: "Handoff queue", title: "Qualified leads matched to the right agent", body: "Leads matched to agents by area, property type and availability, with the reason shown and the conversation attached.", bullets: ["Routing by area", "Owner per lead", "No lead left unassigned"], screen: "matching" },
  ],
  benefits: [
    { title: "More viewings booked", body: "Leads answered in seconds are far more likely to book than leads answered tomorrow." },
    { title: "Agents focus on closing", body: "Time moves from first replies to viewings and negotiations." },
    { title: "No lost weekend leads", body: "Evening and weekend inquiries get the same attention as weekday ones." },
    { title: "Better data in the CRM", body: "Budget, timing and preferences are recorded for every lead." },
    { title: "Consistent service", body: "Every buyer gets a prompt, professional first contact." },
    { title: "Clear pipeline reporting", body: "Principals see which listings and sources produce real buyers." },
  ],
  who: [
    { title: "Agents", body: "Qualified leads with viewings already proposed, not cold inquiries.", alt: "A real estate agent on the phone in an office" },
    { title: "Property managers", body: "Tenant inquiries and viewing requests handled around the clock.", alt: "A property manager outside a building" },
    { title: "Brokerage leaders", body: "Lead response and conversion data across every office.", alt: "A brokerage team meeting" },
  ],
  faqs: [
    { q: "Will the assistant negotiate on price?", a: "No. It shares listed information only and passes any offer or price discussion to an agent." },
    { q: "Does it work with property portals?", a: "Yes, where the portal forwards leads by email, API or webhook. We confirm each source during scoping." },
    { q: "Can it book viewings directly?", a: "It offers real slots from agents' calendars and holds them. The agent confirms before the viewing is final." },
    { q: "Which CRMs do you integrate with?", a: "Any CRM with a usable API. We confirm the integration path before the build starts." },
    { q: "How long does a first release take?", a: "A lead reply and qualification assistant on one channel typically takes four to six weeks from the approved spec." },
  ],
  projects: ["customer-support-agent", "upwork-automation", "gtm100-campaign-manager", "ai-chatbot-builder"],
  cta: { title: "Reply to every lead before your competitors do", body: "Tell us where your leads come from and how you follow up today. We'll come back with a spec and a first release." },
};
