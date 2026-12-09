/**
 * Copy and media for the bespoke /industries/supply-chain page.
 *
 * Images: every `photo` slot is a distinct `sc-*` key in
 * scripts/unsplash-queries.json, resolved by the Unsplash sync (which never
 * hands one photo to two slots anywhere on the site) and credited at the foot
 * of the page. The one local file, the inventory-sync screen, is converted from
 * public/agentic-ai/new, is shown once (the consultation band) and appears
 * on no other bespoke page. Third-party
 * images in that folder are deliberately not used.
 *
 * The three figures in `scRole` are McKinsey's published ranges, linked on the
 * page. Every other number describes how we build, not a claim about clients.
 */

export type ScMedia = { photo: string; alt: string } | { src: string; alt: string; width: number; height: number };

export const scHero = {
  eyebrow: "AI for the supply chain",
  title: "Custom AI supply chain software that sees every order, pallet and promise",
  accentWords: 5, // "every order, pallet and promise"
  lead:
    "We build forecasting, inventory, warehouse, order and procurement software for manufacturers, distributors, retailers and 3PLs. AI watches stock, orders and shipments in real time and tells your planners what to do next. People approve every change that commits money or stock.",
  note: "Plan · Source · Make · Store · Deliver · Return",
  media: { photo: "sc-hero", alt: "" } as ScMedia,
  inset: { photo: "sc-hero-inset", alt: "" } as ScMedia,
  chips: [
    { k: "SKU 20418", v: "Stockout risk in 6 days" },
    { k: "Reorder drafted", v: "2 suppliers · lead time 4d" },
    { k: "Planner approved", v: "PO 77182 sent" },
  ],
};

export const scIntro = {
  eyebrow: "What you get",
  title: "AI supply chain management software that delivers",
  highlight: "delivers",
  paragraphs: [
    "A supply chain fails in the gaps: between the ERP and the warehouse, between the forecast and the purchase order, between the carrier's update and the customer's question. We build software that closes those gaps with one shared view of stock, orders and shipments.",
    "We start from the systems you already trust, then add forecasting, replenishment, document AI and exception alerts only where they remove real effort. Every recommendation shows the data behind it, and anything that needs judgement goes to a person.",
  ],
  media: { photo: "sc-intro", alt: "Two warehouse staff walking between tall racks of stock" } as ScMedia,
};

/** Published research, linked on the page. Ranges, not promises. */
export const scRole = {
  eyebrow: "The role of AI",
  statement: "AI turns a supply chain from a chain of reactions into a system that sees problems coming.",
  body: "Forecasts that learn from orders, promotions and lead times. Replenishment that drafts itself. Exceptions that reach the right person while there is still time to act.",
  blob: { photo: "sc-role", alt: "" } as ScMedia,
  source: {
    label: "McKinsey, AI is transforming distribution supply chains",
    href: "https://www.mckinsey.com/industries/industrials/our-insights/distribution-blog/ai-is-transforming-distribution-supply-chains-turning-margin-pressure-into-a-competitive-advantage",
  },
  figures: [
    { value: "20–30%", label: "Potential reduction in inventory for distributors using AI" },
    { value: "5–20%", label: "Potential reduction in logistics costs" },
    { value: "5–15%", label: "Potential reduction in procurement spend" },
  ],
};

/** The life of an order through what we build: process, not statistics. */
export const scFlow = {
  eyebrow: "One order, end to end",
  title: "Every hand-off watched, every exception owned",
  lead: "We design around the SCOR stages, so each event has an owner and each decision can be traced back to its data.",
  stops: [
    { k: "01", title: "Plan", body: "Demand forecasts blend orders, seasonality, promotions and lead times into a plan planners can adjust." },
    { k: "02", title: "Source", body: "Reorder points trigger draft POs, ranked by supplier price, lead time and reliability, for approval." },
    { k: "03", title: "Make", body: "MRP explodes the bill of materials and flags component shortages before the line stops." },
    { k: "04", title: "Store", body: "Slotting, picking and cycle counts keep system stock and shelf stock in agreement." },
    { k: "05", title: "Deliver", body: "Orders are allocated, routed and tracked; late milestones raise an alert with options ready." },
    { k: "06", title: "Return", body: "Returns are graded, restocked or written off, and the reason flows back into the forecast." },
  ],
  facts: [
    { value: "Live", label: "Stock, order and shipment view" },
    { value: "100%", label: "Of POs and stock moves approved by a person" },
    { value: "Every", label: "Recommendation logged with its data" },
  ],
};

export const scChallenges = {
  eyebrow: "Recurring key barriers",
  title: "Supply chain challenges we solve with custom AI",
  lead: "The same issues show up in almost every operation: no end-to-end visibility, guesswork in planning, rising freight costs and manual work that does not scale.",
  items: [
    {
      title: "No end-to-end visibility",
      body: "Orders sit in the ERP, stock in the WMS, shipments in carrier portals and the rest in spreadsheets. We bring them into one live view so problems surface the moment they happen, not at the weekly meeting.",
      media: { photo: "sc-ch-visibility", alt: "A control room with screens showing operational data" } as ScMedia,
    },
    {
      title: "Demand forecasting that misses",
      body: "Spreadsheet forecasts ignore promotions, seasonality and lead-time drift. Machine-learning forecasts learn from your own history per SKU and location, and planners can see and override every number.",
      media: { photo: "sc-ch-forecast", alt: "A person analysing charts on a laptop screen" } as ScMedia,
    },
    {
      title: "Supplier disruptions and single-source risk",
      body: "One late supplier can stop a line. We score suppliers on lead time, fill rate and risk signals, and surface alternatives before the shortage, not after.",
      media: { photo: "sc-ch-supplier", alt: "Stacked shipping containers at a port terminal" } as ScMedia,
    },
    {
      title: "Stockouts and overstock at the same time",
      body: "Too much of what does not sell, too little of what does. Dynamic reorder points and safety stock per SKU rebalance inventory across locations, with every transfer approved by a planner.",
      media: { photo: "sc-ch-stock", alt: "Empty and full shelves in a retail stockroom" } as ScMedia,
    },
    {
      title: "Component and raw material shortages",
      body: "MRP that runs overnight on stale data cannot keep up. We build material planning that recalculates as orders and receipts change and flags shortages by work order.",
      media: { photo: "sc-ch-material", alt: "Rolls of raw material stacked in a factory" } as ScMedia,
    },
    {
      title: "Inefficient warehouse operations",
      body: "Long pick paths, manual counts and paper lists slow everything down. WMS features for slotting, wave picking and mobile scanning cut walking and errors.",
      media: { photo: "sc-ch-warehouse", alt: "A forklift moving pallets in a warehouse aisle" } as ScMedia,
    },
    {
      title: "High returns and reverse logistics cost",
      body: "Returns arrive unannounced and sit unprocessed. We build returns portals and grading workflows that route each item to restock, refurbish or write-off, and feed the reasons back to planning.",
      media: { photo: "sc-ch-returns", alt: "Cardboard boxes being sorted on a conveyor" } as ScMedia,
    },
  ],
};

export const scSolutions = {
  eyebrow: "What solutions do we offer?",
  title: "Custom AI supply chain software development solutions",
  lead: "Built around your data, processes and governance. Start with one workflow, prove it, then extend.",
  items: [
    {
      title: "Enterprise resource planning (ERP)",
      body: "ERP modules that unify orders, inventory, finance and operations, with forecasting and document AI built in rather than bolted on.",
      media: { photo: "sc-sol-erp", alt: "A laptop showing business dashboards on an office desk" } as ScMedia,
    },
    {
      title: "Material requirements planning (MRP)",
      body: "Live BOM explosion, lead-time aware planning and shortage alerts, so purchasing and production work from the same numbers.",
      media: { photo: "sc-sol-mrp", alt: "An automated production line in a factory" } as ScMedia,
    },
    {
      title: "Asset tracking",
      body: "RFID, BLE, GPS and barcode signals combined to show where every pallet, tote and container is, and how long it has been there.",
      media: { photo: "sc-sol-asset", alt: "Wooden pallets stacked outside a warehouse" } as ScMedia,
    },
    {
      title: "Order management systems (OMS)",
      body: "Multi-channel orders validated, allocated to the best node and tracked to delivery, with promise dates customers can trust.",
      media: { photo: "sc-sol-oms", alt: "Parcels ready for dispatch on a packing table" } as ScMedia,
    },
    {
      title: "Warehouse management systems (WMS)",
      body: "Receiving, putaway, slotting, picking, packing and cycle counting on mobile scanners, tuned to your layout and SKUs.",
      media: { photo: "sc-sol-wms", alt: "Long aisles of shelving in a distribution centre" } as ScMedia,
    },
    {
      title: "Document management",
      body: "Document AI reads POs, invoices, BOLs, packing lists and certificates, matches them to the order and queues anything that does not add up.",
      media: { photo: "sc-sol-docs", alt: "Stacks of paper files and folders" } as ScMedia,
    },
    {
      title: "Supply chain risk management",
      body: "Supplier, weather, port and geopolitical signals scored against your network, with early warnings ranked by the revenue at risk.",
      media: { photo: "sc-sol-risk", alt: "A person reviewing risk figures on a calculator and printed report" } as ScMedia,
    },
    {
      title: "Logistics management",
      body: "Shipment consolidation, carrier selection, route optimisation and ETA prediction across road, rail, sea and air.",
      media: { photo: "sc-sol-logistics", alt: "A truck on an open road" } as ScMedia,
    },
    {
      title: "Procurement management",
      body: "Requisition-to-pay with guided buying, quote comparison, approval chains and three-way matching that catches discrepancies early.",
      media: { photo: "sc-sol-procure", alt: "Two people reviewing a contract at a desk" } as ScMedia,
    },
    {
      title: "Supplier relationship management",
      body: "Supplier portals, scorecards, onboarding and collaboration, with NLP that summarises emails and flags commitments at risk.",
      media: { photo: "sc-sol-srm", alt: "Business partners shaking hands" } as ScMedia,
    },
    {
      title: "Supply chain analytics",
      body: "Inventory, service and cost metrics in one place, with plain-language answers to what changed and why, and what-if scenarios before you commit.",
      media: { photo: "sc-sol-analytics", alt: "Charts and metrics on a large monitor" } as ScMedia,
    },
  ],
};

export const scServices = {
  eyebrow: "What types of services do we offer?",
  title: "Supply chain software development services for enterprises",
  lead: "We design and build AI and workflow solutions across the end-to-end supply chain, integrated with your ERP, WMS, TMS, PLM and supplier platforms, in your cloud or on-premise.",
  items: [
    {
      title: "Supply chain AI software consulting",
      body: "Hands-on workshops, a data and systems review and a maturity check across planning, logistics, warehousing and procurement. You leave with a roadmap of high-value use cases and the ROI case for each.",
      points: ["Stakeholder and process workshops", "Data readiness and integration review", "Prioritised roadmap with ROI"],
      media: { photo: "sc-svc-consult", alt: "A team discussing a plan around laptops" } as ScMedia,
    },
    {
      title: "Custom supply chain software development",
      body: "Demand sensing, inventory and replenishment, order orchestration, yard and dock scheduling, transport and last-mile optimisation. Built for your constraints and deployed where you need it.",
      points: ["Web, mobile and scanner apps", "Forecasting and optimisation models", "Monitored 24/7 once live"],
      media: { photo: "sc-svc-custom", alt: "Orange pallet racking filled with boxes in a warehouse" } as ScMedia,
    },
    {
      title: "AI integration into existing SCM software",
      body: "APIs and EDI backed by clean master data. We add tender acceptance prediction, ETA tracking, dynamic allocation and document AI to the tools your team already uses.",
      points: ["EDI 850, 855, 856 and 810 flows", "ERP, WMS and TMS connectors", "Logged, retried integrations"],
      media: { photo: "sc-svc-integrate", alt: "Network cables connected to a switch" } as ScMedia,
    },
    {
      title: "Legacy SCM modernisation",
      body: "Move off ageing on-premise systems step by step. We wrap what works in APIs, migrate and reconcile data, and retire old modules only when the new ones are proven.",
      points: ["No big-bang cutover", "Data migrated and reconciled", "Old and new run side by side"],
      media: { photo: "sc-svc-legacy", alt: "A developer writing code on a laptop" } as ScMedia,
    },
  ],
};

export const scStakeholders = {
  eyebrow: "Who do we build custom solutions for?",
  title: "Stakeholders we serve across supply chains",
  items: [
    { title: "Supply chain directors and managers", media: { photo: "sc-who-directors", alt: "A manager working at a computer in a warehouse office" } as ScMedia },
    { title: "Logistics providers and 3PLs", media: { photo: "sc-who-3pl", alt: "A logistics worker in a high-visibility vest using a handheld scanner" } as ScMedia },
    { title: "Distributors and wholesalers", media: { photo: "sc-who-distributors", alt: "A worker unloading crates from a delivery van" } as ScMedia },
  ],
};

export const scSectors = {
  eyebrow: "Which supply chain sectors do we serve?",
  title: "Sub-industries we support",
  lead: "Every sector carries its own constraint: shelf life, dangerous goods, seasonality, serial numbers. We build to those constraints rather than around them.",
  items: [
    { title: "Manufacturing", body: "MRP, shop-floor visibility and supplier collaboration.", media: { photo: "sc-sec-manufacturing", alt: "Robotic arms on a manufacturing line" } as ScMedia },
    { title: "Inventory management", body: "Multi-location stock, reorder points and cycle counts.", media: { photo: "sc-sec-inventory", alt: "Rows of labelled boxes on warehouse shelves" } as ScMedia },
    { title: "Transportation", body: "Carrier selection, tendering and shipment tracking.", media: { photo: "sc-sec-transport", alt: "Trucks lined up at a loading dock" } as ScMedia },
    { title: "Warehousing", body: "WMS, slotting, labour planning and dock scheduling.", media: { photo: "sc-sec-warehouse", alt: "A worker checking stock in a warehouse" } as ScMedia },
    { title: "Maritime and ports", body: "Container visibility, vessel ETAs and demurrage alerts.", media: { photo: "sc-sec-maritime", alt: "A container ship docked under port cranes" } as ScMedia },
    { title: "Cold chain and pharma", body: "Temperature logging, lot tracking and expiry control.", media: { photo: "sc-sec-cold", alt: "A refrigerated storage room with racks" } as ScMedia },
  ],
};

export const scBenefits = {
  eyebrow: "What can you optimise with our AI-powered solutions?",
  title: "Practical AI benefits your supply chain teams will see fast",
  band: {
    title: "Less firefighting. More planning.",
    body: "The value is not the model. It is the hour your planner gets back every morning, and the shortage nobody had to explain.",
    media: { photo: "sc-circle", alt: "" } as ScMedia,
  },
  items: [
    { title: "Forecast accuracy", body: "Forecasts learn from orders, seasonality and promotions per SKU and location, so buyers order the right amount." },
    { title: "Fewer stockouts", body: "Reorder points and safety stock adjust as demand and lead times move, before the shelf is empty." },
    { title: "Lower transport costs", body: "Consolidation, carrier choice and route optimisation cut cost per shipment without missing promise dates." },
    { title: "Faster warehouses", body: "Better slotting and pick paths mean less walking and more lines per hour, with fewer picking errors." },
    { title: "Higher service levels", body: "Orders go to the node that can fill them fastest, and customers hear about delays before they ask." },
    { title: "Lower carrying cost", body: "Slow and excess stock is surfaced early and rebalanced or cleared, releasing working capital." },
  ],
};

export const scCta = {
  mid: {
    eyebrow: "Kickstart supply chain optimisation",
    title: "Your supply chain is not a template",
    body: "Tell us the workflow that costs your planners the most time. We will show you where AI helps, where plain automation is enough, and where it should not be used at all.",
    media: { photo: "sc-band", alt: "" } as ScMedia,
  },
  consult: {
    title: "Schedule your supply chain AI strategy consultation",
    body: "Bring your goals, pain points and current systems. We map quick wins, a realistic roadmap and the integration path, then estimate a first phase you can measure.",
    media: {
      src: "/industries/supply-chain/inventory-sync.webp",
      alt: "An inventory sync console listing stock, price and order events between a storefront and a back office",
      width: 1586,
      height: 992,
    } as ScMedia,
  },
  final: {
    title: "Schedule your supply chain AI consultation today",
    body: "Talk to the engineers who will build it. No sales script, just a clear estimate, timeline and deployment plan.",
    media: { photo: "sc-final", alt: "" } as ScMedia,
  },
};

export const scRange = {
  eyebrow: "Who do we work with?",
  title: "The range of supply chain businesses we support",
  items: [
    {
      title: "Startups",
      body: "We help logistics and supply chain startups ship a first platform fast: a working pilot, the integrations their first customers expect, and the metrics investors will ask for.",
    },
    {
      title: "Scale-ups",
      body: "Volume grows faster than headcount. We automate the manual steps that break first, such as order exceptions, carrier updates and stock reconciliation, and move teams off spreadsheets.",
    },
    {
      title: "Enterprises",
      body: "Multi-site, multi-ERP networks need governance as much as AI. We integrate with what you run, respect your security model and roll out site by site.",
    },
  ],
};

export const scWhy = {
  eyebrow: "Why work with us",
  title: "Why AsNexa for custom supply chain software",
  items: [
    { title: "Built for you, no vendor lock-in", body: "We design around your process and data. You own the code, the models and the infrastructure." },
    { title: "Integration without rework", body: "ERP, WMS, TMS and EDI connected through APIs, with visibility from day one and no shadow spreadsheets." },
    { title: "Support after launch", body: "We monitor performance, tune models and train planners and warehouse staff so adoption sticks." },
  ],
};

export const scStack = {
  eyebrow: "Technology",
  title: "Expertise in advanced development technologies",
  tabs: [
    { label: "AI and ML", items: ["Claude", "GPT", "Gemini", "LangGraph", "PyTorch", "XGBoost", "LightGBM", "Prophet", "OR-Tools", "Document AI"] },
    { label: "SCM platforms", items: ["SAP S/4HANA", "Oracle NetSuite", "Microsoft Dynamics 365", "Odoo", "Manhattan", "Blue Yonder", "Shopify", "EDI X12 / EDIFACT"] },
    { label: "Data and streaming", items: ["PostgreSQL", "TimescaleDB", "Snowflake", "BigQuery", "Kafka", "dbt", "Airflow", "Redis"] },
    { label: "IoT and edge", items: ["RFID", "BLE beacons", "GPS trackers", "MQTT", "Barcode / GS1", "Temperature loggers"] },
    { label: "Apps and cloud", items: ["Python", "FastAPI", "Node.js", "TypeScript", "Next.js", "React Native", "AWS", "Azure", "Docker", "Kubernetes"] },
  ],
};

export const scFaq = [
  {
    q: "What services do you offer in supply chain software development?",
    a: "Strategy and AI consulting, custom platforms across ERP, MRP, WMS, OMS and TMS, AI integration into the systems you already run, data engineering, analytics and legacy modernisation. We also take on support so a legacy system keeps running while it changes underneath.",
  },
  {
    q: "How do you measure ROI for a new platform or AI feature?",
    a: "We agree baseline metrics before we build, such as forecast error, stockout rate, pick rate or cost per shipment, then measure the pilot against them on your own data and report the result honestly.",
  },
  {
    q: "Can AI help with driver and labour shortages?",
    a: "It helps the people you have do more: better slotting and pick paths in the warehouse, consolidated loads and fewer empty miles on the road, and automation of the admin that takes staff away from the floor.",
  },
  {
    q: "How do you fix inventory discrepancies between system records and physical counts?",
    a: "We find where the gap starts, usually receiving, transfers or returns, add scanning and validation at those steps, and run AI-prioritised cycle counts on the SKUs most likely to be wrong.",
  },
  {
    q: "Can you integrate with our current ERP, WMS and TMS without disrupting operations?",
    a: "Yes. We integrate through APIs where they exist and EDI or file exchange where they do not, run new and old side by side, and switch over only when the new path is proven.",
  },
  {
    q: "Will the AI place orders or move stock on its own?",
    a: "No. It drafts purchase orders, transfers and allocations and explains why. A planner approves every change that commits money or stock.",
  },
  {
    q: "How long does a typical MVP take from kick-off to pilot?",
    a: "A focused first workflow, such as demand forecasting for one category or invoice and PO matching, usually reaches a working pilot in a few weeks. We agree scope and success measures first.",
  },
  {
    q: "Are you a supply chain software company or do you sell a product?",
    a: "We are a development partner. We build custom software you own, rather than licensing a fixed product.",
  },
];
