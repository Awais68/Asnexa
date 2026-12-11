import type { IndustryPageContent } from "./types";

export const manufacturing: IndustryPageContent = {
  slug: "manufacturing",
  noun: "manufacturing",
  heroEyebrow: "AI for manufacturers",
  heroLead:
    "AI that turns floor reports into structured maintenance tickets, looks up part numbers from your catalogue and keeps production data moving.",
  heroAlt: "Machinery on a factory floor",
  localPhotos: {
    hero: "/industries/manufacturing/hero-automation.jpg",
    organic: "/industries/manufacturing/organic-automation.jpg",
    who: [null, "/industries/manufacturing/who-automation.jpg", "/industries/manufacturing/who-predictive.jpg"],
  },
  intro: {
    title: "Manufacturing Software That Keeps Lines Running and",
    highlight: "Data Flowing From the Floor",
    paragraphs: [
      "On most factory floors the useful information lives in people's heads, paper logs and a radio. We build tools that capture it: maintenance requests by voice, part lookups from the catalogue, shift reports written automatically and production data your planners can trust.",
      "Engineers and supervisors approve what matters. The system structures and routes requests, suggests parts and summarises shifts, and every action is logged against the asset and the person.",
    ],
    alt: "Workers and machinery on a factory floor",
  },
  impact: {
    title: "What a Manufacturing AI System Is",
    highlight: "Built to Deliver",
    intro: "Targets we design and test against, measured against your own maintenance and production data in the pilot.",
    stats: [
      { value: "< 1 min", label: "Floor report to ticket", note: "Design target for a voice report becoming a structured ticket." },
      { value: 100, suffix: "%", label: "Tickets linked to an asset", note: "Every request recorded against the right machine, by design." },
      { value: "24/7", label: "Part lookups", note: "Catalogue and stock answers on every shift." },
    ],
  },
  solutions: [
    {
      title: "Maintenance Request Intake",
      body: "Operators report a fault by voice or tablet; the system turns it into a structured ticket with the asset, symptom and priority filled in.",
      points: [
        { title: "Voice reporting", body: "Hands-free on the floor" },
        { title: "Structured tickets", body: "Asset, symptom and priority" },
        { title: "Priority routing", body: "Line-stopping faults first" },
        { title: "CMMS update", body: "Written to your maintenance system" },
      ],
      alt: "A technician repairing a machine",
    },
    {
      title: "Parts and Catalogue Lookup",
      body: "Part numbers, stock levels and bin locations found from a description or photo, with substitutes suggested when a part is out.",
      points: [
        { title: "Lookup by description", body: "No part number needed" },
        { title: "Stock and location", body: "Bin and warehouse shown" },
        { title: "Substitutes", body: "Approved alternatives suggested" },
        { title: "Reorder prompts", body: "Before critical spares run out" },
      ],
      alt: "Shelves of industrial spare parts",
    },
    {
      title: "Production Reporting",
      body: "Shift reports, downtime reasons and output figures collected and summarised automatically for supervisors and planners.",
      points: [
        { title: "Shift summaries", body: "Written at the end of each shift" },
        { title: "Downtime reasons", body: "Captured as they happen" },
        { title: "Output tracking", body: "Against plan, by line" },
        { title: "Planner view", body: "One source for the morning meeting" },
      ],
      alt: "A worker with a tablet on a production line",
    },
    {
      title: "Quality and Compliance",
      body: "Inspection results, non-conformances and work instructions managed in one place, with deviations routed to quality engineers.",
      points: [
        { title: "Digital inspections", body: "Checklists on a tablet" },
        { title: "Non-conformance capture", body: "With photos and lot numbers" },
        { title: "Work instructions", body: "Always the current revision" },
        { title: "Audit trail", body: "Every check logged" },
      ],
      alt: "A quality inspection in a manufacturing plant",
    },
  ],
  builds: [
    { label: "Plant dashboard", title: "The Plant at a Glance", body: "Open tickets, downtime, output against plan and parts on order in one dashboard for plant managers.", bullets: ["Downtime by line", "Open maintenance tickets", "Daily summary"], screen: "dashboard" },
    { label: "Inventory", title: "Spares stock you can trust", body: "Spare-parts inventory synced between stores, the ERP and the floor, with low-stock alerts on critical items.", bullets: ["Critical spares tracking", "Low-stock alerts", "Change history"], screen: "inventory" },
    { label: "Integrations", title: "Connected to ERP and CMMS", body: "ERP, CMMS and MES connected through logged APIs and webhooks, retried on failure.", bullets: ["ERP and CMMS sync", "Delivery log", "Failure alerts"], screen: "api" },
    { label: "Purchasing", title: "Purchase orders matched before payment", body: "Supplier invoices matched against purchase orders and goods receipts, with exceptions queued for approval.", bullets: ["Three-way matching", "Exceptions to review", "Approval logged"], screen: "matching" },
  ],
  benefits: [
    { title: "Less unplanned downtime", body: "Faults are reported and routed in minutes, not at the end of the shift." },
    { title: "Faster repairs", body: "Technicians arrive with the right part and the full history." },
    { title: "Better data for planning", body: "Downtime reasons and output are captured as they happen." },
    { title: "Leaner spares", body: "Critical parts tracked and reordered on time." },
    { title: "Stronger quality records", body: "Inspections and deviations logged with evidence." },
    { title: "Knowledge kept", body: "Fixes and know-how are recorded, not lost when people leave." },
  ],
  who: [
    { title: "Plant Managers", body: "Downtime, output and maintenance visible every morning.", alt: "A plant manager on a factory floor" },
    { title: "Maintenance Engineers", body: "Structured tickets and part lookups instead of radio calls.", alt: "A maintenance engineer in a helmet" },
    { title: "Operations Leaders", body: "Performance across every line and site.", alt: "A manufacturing operations meeting" },
  ],
  faqs: [
    { q: "Does it work in a noisy plant?", a: "Voice reporting is tested in your environment during the pilot. Tablets and quick-select forms are available wherever voice isn't practical." },
    { q: "Which ERP and CMMS systems do you support?", a: "Any system with a usable API or integration layer, including Odoo. We confirm the path during scoping." },
    { q: "Can the AI approve repairs or purchases?", a: "No. It structures, routes and suggests. Supervisors and engineers approve work and purchases." },
    { q: "Do you need sensors or new hardware?", a: "Not to start. Most first releases use the tablets, phones and systems you already have." },
    { q: "How long does a first release take?", a: "A maintenance intake system for one line typically takes six to eight weeks from the approved spec." },
  ],
  projects: ["leather-erp", "odoo-integration-hub", "digital-fte-dashboard", "grafana-monitoring-stack"],
  cta: { title: "Get the Floor's Knowledge Into Your Systems", body: "Tell us how maintenance requests reach your engineers today. We'll come back with a spec and a first release for one line." },
};
