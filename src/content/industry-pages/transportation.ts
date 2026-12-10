import type { IndustryPageContent } from "./types";

export const transportation: IndustryPageContent = {
  slug: "transportation",
  noun: "transportation",
  heroEyebrow: "AI for transportation and logistics",
  heroLead:
    "Assistants that look up shipment status, flag delays to dispatch and send customers clear updates by voice and chat, before they have to ask.",
  heroAlt: "Trucks at a logistics yard",
  intro: {
    title: "Logistics software that keeps shipments visible and",
    highlight: "customers informed",
    paragraphs: [
      "Where is my shipment? is the most expensive question in logistics, because someone has to stop and look it up. We build assistants that answer it from your TMS and carrier data, on the phone and in chat, and that warn dispatch about delays before the customer notices.",
      "Dispatchers stay in control of every decision that moves a truck. The system suggests, summarises and notifies; your team approves changes to routes, schedules and charges.",
    ],
    alt: "Trucks loading at a logistics warehouse",
  },
  impact: {
    title: "What a logistics assistant is",
    highlight: "Built to Deliver",
    intro: "Targets we design and test against, measured against your own call and ticket data in the pilot.",
    stats: [
      { value: "24/7", label: "Shipment status answers", note: "From live TMS and carrier data, by design." },
      { value: "< 30s", label: "Delay alert to dispatch", note: "Design target from a missed milestone to an alert, measured in the pilot." },
      { value: 100, suffix: "%", label: "Dispatcher-approved changes", note: "Routes and schedules change only with dispatcher approval." },
    ],
  },
  solutions: [
    {
      title: "Dispatch coordination",
      body: "Driver check-ins, delays and exceptions collected by voice or app and summarised for dispatchers, with suggested actions ready to approve.",
      points: [
        { title: "Driver check-ins", body: "By voice, without stopping to type" },
        { title: "Exception alerts", body: "Missed milestones flagged at once" },
        { title: "Suggested actions", body: "Ready for a dispatcher to approve" },
        { title: "Shift handover", body: "Summaries written automatically" },
      ],
      alt: "A truck driver using a dispatch tablet",
    },
    {
      title: "Customer shipment updates",
      body: "Proactive updates by SMS, email or voice when a shipment moves, slips or arrives, and instant answers when a customer asks.",
      points: [
        { title: "Status lookups", body: "By tracking or order number" },
        { title: "Proactive alerts", body: "Delays shared before the call" },
        { title: "Delivery windows", body: "Updated as ETAs change" },
        { title: "Proof of delivery", body: "Sent on request" },
      ],
      alt: "A courier delivering a parcel from a van",
    },
    {
      title: "Freight documents and billing",
      body: "Bills of lading, PODs and invoices read, matched and checked automatically, with discrepancies queued for review.",
      points: [
        { title: "Document capture", body: "BOLs and PODs read automatically" },
        { title: "Invoice matching", body: "Charges checked against rates" },
        { title: "Discrepancy queue", body: "Mismatches sent for review" },
        { title: "Audit trail", body: "Every check logged" },
      ],
      alt: "Shipping containers stacked at a port",
    },
    {
      title: "Fleet and capacity insight",
      body: "Utilisation, on-time performance and lane profitability reported daily, with the AI's notes on what changed and why.",
      points: [
        { title: "On-time tracking", body: "By lane, customer and carrier" },
        { title: "Utilisation", body: "Empty miles and idle time" },
        { title: "Daily summary", body: "Written for operations leads" },
        { title: "Forecasts", body: "Volume expected next week" },
      ],
      alt: "A fleet of trucks on a highway",
    },
  ],
  builds: [
    { label: "Ops dashboard", title: "The network at a glance", body: "Shipments, exceptions, on-time rates and customer questions on one dashboard, with notes beside anything unusual.", bullets: ["Live exception queue", "On-time by lane", "Daily operations summary"], screen: "dashboard" },
    { label: "Integrations", title: "Connected to TMS and carriers", body: "Your TMS, carrier APIs, telematics and messaging connected through logged calls and webhooks, retried on failure.", bullets: ["TMS and carrier sync", "Webhook delivery log", "Failure alerts"], screen: "api" },
    { label: "Freight audit", title: "Invoices matched before they're paid", body: "Carrier invoices matched against rates, PODs and orders, with exceptions queued for an approver.", bullets: ["Three-way matching", "Exceptions to review", "Approval logged"], screen: "matching" },
    { label: "Inventory sync", title: "Stock and shipments in step", body: "Warehouse stock and in-transit inventory synced across systems, with mismatches flagged before they cause a short shipment.", bullets: ["In-transit visibility", "Mismatch alerts", "Change history"], screen: "inventory" },
  ],
  benefits: [
    { title: "Fewer Status Calls", body: "Customers get updates before they think to ask." },
    { title: "Faster Exception Handling", body: "Dispatch hears about delays in seconds, not at the next check call." },
    { title: "Cleaner Billing", body: "Invoice discrepancies are caught before payment." },
    { title: "Better customer retention", body: "Shippers stay with carriers who keep them informed." },
    { title: "Dispatcher time protected", body: "Less typing and chasing, more planning." },
    { title: "Clear performance data", body: "On-time and utilisation reported by lane and customer." },
  ],
  who: [
    { title: "Dispatchers", body: "Exceptions surfaced early, with actions ready to approve.", alt: "A dispatcher in a control room with screens" },
    { title: "Warehouse and fleet managers", body: "Stock, shipments and drivers visible in one place.", alt: "A warehouse manager beside a forklift" },
    { title: "Logistics leaders", body: "Service levels and margins reported weekly by lane.", alt: "A logistics team meeting" },
  ],
  faqs: [
    { q: "Which TMS platforms do you integrate with?", a: "Any TMS with a usable API or data export. We confirm the integration path during scoping." },
    { q: "Can the assistant reroute a truck?", a: "No. It can suggest a change and explain why; a dispatcher approves every route or schedule change." },
    { q: "Does it work by phone?", a: "Yes. We build voice agents that answer status calls and take driver check-ins, alongside chat and SMS." },
    { q: "How accurate are the ETAs?", a: "ETAs come from your carrier and telematics data. We measure accuracy during the pilot and report it honestly." },
    { q: "How long does a first release take?", a: "A shipment status assistant on one channel typically takes six to eight weeks from the approved spec." },
  ],
  projects: ["digital-fte-dashboard", "odoo-integration-hub", "openai-workflow-automation", "one-sight-analytics-dashboard"],
  cta: { title: "Answer 'where is my shipment?' before it's asked", body: "Tell us which systems hold your shipment data. We'll come back with a spec and a first release for one customer segment." },
};
