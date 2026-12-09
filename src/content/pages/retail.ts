/**
 * Copy and media for the bespoke /industries/retail page.
 *
 * Images: every slot is a distinct `rt-*` key in scripts/unsplash-queries.json,
 * resolved by the Unsplash sync (which never hands one photo to two slots
 * anywhere on the site) and credited at the foot of the page. None of the
 * local files in public/agentic-ai/new is used here: every usable one already
 * appears on another page, and the rest carry third-party logos or text.
 *
 * The three market figures in `retailImpact` are published third-party
 * research, each linked to its source on the page. Every other number
 * describes how we work, not a claim about clients.
 */

export type RetailMedia = { photo: string; alt: string };

export const retailHero = {
  eyebrow: "AI for the retail industry",
  title: "Personalised retail software for resilient, omnichannel growth",
  /** How many trailing words of the title take the accent colour. */
  accentWords: 2,
  lead:
    "We build AI retail platforms that read demand before it moves, keep the right stock in the right store and make every basket feel hand-picked. Fewer stockouts, less shrink, faster checkout, and a margin you can trace back to the decision that made it.",
  note: "Built around your catalogue, your stores and your customers, not a template.",
  media: { photo: "rt-hero", alt: "" } as RetailMedia,
  inset: { photo: "rt-hero-inset", alt: "" } as RetailMedia,
  chips: ["SKU 20931 · demand +34% this week", "Reorder drafted · buyer to approve", "Store 14 restocked before Saturday"],
};

export const retailIntro = {
  eyebrow: "What you get",
  title: "AI retail software for every channel you sell through",
  highlight: "every channel",
  paragraphs: [
    "We work as the engineering partner behind data-driven retail operations: modular, cloud-native software that joins demand sensing, inventory, pricing, store labour and unified commerce. It goes after the quiet losses that eat loyalty and margin: supply surprises, stock in the wrong place, understaffed shifts and channels that never agree.",
    "From grocery to fashion, big-box to DTC, we help retailers automate low-value work, speed up replenishment and pricing decisions, and modernise without ripping out the systems that already run the business. Training and change support come with the build, so teams use it from week one.",
  ],
  facts: [
    { value: "Weeks", label: "From data access to a first working forecast" },
    { value: "1", label: "Inventory truth behind web, marketplace, POS and fulfilment" },
  ],
  media: { photo: "rt-intro", alt: "Shoppers on the escalators of a busy multi-level shopping mall" } as RetailMedia,
  caption: "One inventory truth behind e-commerce, marketplace, POS and fulfilment.",
};

/** Published third-party research, linked on the page. */
export const retailImpact = {
  eyebrow: "Why now",
  title: "AI retail software driving measurable impact",
  lead:
    "Merchandising, supply chains and omnichannel journeys are being rebuilt around production-grade AI. The retailers who get their data in order first are the ones turning forecasting, pricing, labour and service into a compounding advantage.",
  stats: [
    {
      value: 91,
      prefix: "",
      suffix: "%",
      decimals: 0,
      label: "of retail and CPG companies are using or assessing AI in their operations.",
      source: "NVIDIA, State of AI in Retail and CPG, 2026",
      href: "https://blogs.nvidia.com/blog/ai-in-retail-cpg-survey-2026/",
    },
    {
      value: 40.74,
      prefix: "$",
      suffix: "B",
      decimals: 2,
      label: "projected global AI-in-retail market by 2030, up from $11.61B in 2024 (23% CAGR).",
      source: "Grand View Research, AI in Retail Market, 2025 to 2030",
      href: "https://www.grandviewresearch.com/press-release/global-ai-retail-market",
    },
    {
      value: 47,
      prefix: "",
      suffix: "%",
      decimals: 0,
      label: "of retail and CPG respondents are using or assessing agentic AI.",
      source: "NVIDIA, State of AI in Retail and CPG, 2026",
      href: "https://blogs.nvidia.com/blog/ai-in-retail-cpg-survey-2026/",
    },
  ],
};

export const retailProblems = {
  eyebrow: "What retail actually breaks on",
  title: "The problems we engineer away",
  lead:
    "Most retailers we meet are losing money in the same six places. A dashboard does not fix any of them. Models wired into the systems that already make the decisions do.",
  items: [
    {
      icon: "forecast",
      title: "Stockouts and overstock in the same week",
      body: "Store-SKU demand models that read seasonality, promotions, weather and local events, then push replenishment quantities back into your ERP instead of a report nobody opens.",
    },
    {
      icon: "people",
      title: "One catalogue served to every shopper",
      body: "Real-time recommendations and search ranking tuned on behaviour, not demographics, running the same way on web, app and the associate's tablet.",
    },
    {
      icon: "shield",
      title: "Shrink, returns fraud and chargebacks",
      body: "Anomaly detection across POS, refunds and returns events that flags a pattern in minutes, with an audit trail your loss-prevention team can act on.",
    },
    {
      icon: "clock",
      title: "Back-office work eating store hours",
      body: "Automation across ordering, rostering, reconciliation and reporting, so staff hours move from paperwork back onto the shop floor.",
    },
    {
      icon: "channels",
      title: "Channels that never agree on stock",
      body: "A unified commerce layer with one inventory truth behind e-commerce, marketplace, POS and fulfilment, so ship-from-store stops being a gamble.",
    },
    {
      icon: "tag",
      title: "Prices and markdowns set by gut feel",
      body: "Elasticity and markdown models that suggest a price per item and store, show the expected margin, and leave the final call with your merchandisers.",
    },
  ],
};

export const retailSolutions = {
  eyebrow: "What types of retail software are we experts in?",
  title: "Transforming business through advanced retail software development",
  lead: "Five product families, each shipped as production software with your data, your integrations and your compliance needs built in from the first sprint.",
  items: [
    {
      title: "Store operations and workforce",
      body: "Run every store like your best one. Task management, labour forecasting and rostering that match staff to footfall, with shelf checks captured on the associate's phone.",
      points: ["Labour forecasting", "Task and shift management", "Shelf and planogram checks", "Store performance dashboards"],
      media: { photo: "rt-sol-store", alt: "A long supermarket aisle with fully stocked shelves" } as RetailMedia,
    },
    {
      title: "Customer experience and engagement",
      body: "Personalise every interaction and automate the service work behind it. Recommendations, loyalty and assisted selling that raise basket size without raising headcount.",
      points: ["CRM for retail", "Loyalty programmes", "Shopping assistants and chat", "Recommendation engines"],
      media: { photo: "rt-sol-cx", alt: "A customer paying with a card at a tablet point-of-sale terminal" } as RetailMedia,
    },
    {
      title: "E-commerce and unified commerce",
      body: "Storefronts, marketplaces and order management on one stock pool. Buy online, pick up in store, ship from store and returns anywhere, all from the same order record.",
      points: ["Headless storefronts", "Order management", "BOPIS and ship-from-store", "Marketplace integrations"],
      media: { photo: "rt-sol-ecom", alt: "A person shopping online with a credit card at a laptop" } as RetailMedia,
    },
    {
      title: "Security, loss prevention and compliance",
      body: "Protect margin and customer data at the same time. Fraud detection across transactions and returns, tax and regulatory reporting that reconciles itself, and access control that survives an audit.",
      points: ["Fraud and shrink detection", "Compliance reporting", "Tax and VAT reporting", "Identity and access management"],
      media: { photo: "rt-sol-security", alt: "Security cameras mounted under the roof of a retail building" } as RetailMedia,
    },
    {
      title: "Demand forecasting and replenishment",
      body: "Forecast at store-SKU level and let replenishment follow it. Fewer stockouts, less dead stock, and buyers handed a number they can defend.",
      points: ["Store-SKU forecasting", "Automated replenishment", "Markdown optimisation", "Returns and exchange automation"],
      media: { photo: "rt-sol-demand", alt: "A worker scanning stock with a tablet in a stockroom" } as RetailMedia,
    },
  ],
};

export const retailSoftware = {
  eyebrow: "Proven technology",
  title: "We develop custom AI-powered retail software",
  tabs: [
    {
      label: "Order management",
      title: "Order management that never loses a line",
      body: "One order record from cart to doorstep, with allocation logic that picks the cheapest node that can fulfil it and tells the customer the truth about the date.",
      features: ["Distributed order orchestration", "Ship-from-store and BOPIS", "Automated exception handling", "Carrier and 3PL integrations"],
    },
    {
      label: "POS and payments",
      title: "Checkout that keeps the queue moving",
      body: "Modern POS on fixed and mobile devices, wired to the same customer and stock records as your website, so returns, gift cards and loyalty work everywhere.",
      features: ["Mobile and fixed POS", "Offline-tolerant checkout", "Payments and tokenisation", "Endless-aisle ordering"],
    },
    {
      label: "Retail CRM",
      title: "A customer record your stores can actually use",
      body: "Purchase history, preferences and service cases in one profile, surfaced to associates and fed into campaigns, with consent tracked on every field.",
      features: ["Unified customer profiles", "Clienteling on the shop floor", "Segment and campaign builder", "Consent and preference centre"],
    },
    {
      label: "Inventory management",
      title: "Stock you can see, trust and move",
      body: "Real-time stock across stores, warehouses and in-transit, with cycle counts, transfers and replenishment suggestions your planners approve in one click.",
      features: ["Real-time multi-location stock", "Transfers and cycle counts", "Replenishment suggestions", "Supplier and PO tracking"],
    },
  ],
};

export const retailTech = {
  eyebrow: "Under the hood",
  title: "Leading technologies for efficient and secure retail tools",
  lead: "The stack under every retail build, chosen for what it has to survive: peak trading, messy master data and audits.",
  media: { photo: "rt-tech", alt: "" } as RetailMedia,
  items: [
    { title: "Artificial intelligence", body: "AI behind sharper decisions and tighter operations, optimising inventory, pricing and service across the estate rather than one store at a time." },
    { title: "Data analytics", body: "Fragmented POS, e-commerce and supply data turned into a modelled warehouse, so trend, margin and cohort questions are answered in seconds." },
    { title: "Generative AI", body: "Product copy, personalised recommendations and assortment briefs generated at catalogue scale, with human review wherever brand voice and claims matter." },
    { title: "Machine learning", body: "Forecasting, elasticity, churn and propensity models trained on your history, retrained on a schedule and monitored for drift in production." },
    { title: "Computer vision", body: "Shelf monitoring, planogram compliance, queue analytics and checkout automation from the cameras you already have installed." },
  ],
};

export const retailBand = {
  eyebrow: "Grocery, fashion, big-box and DTC",
  title: "From the shelf to the screen, one retail system that knows every sale",
  body: "Different formats, the same need: know what will sell, have it where the customer is, and make every interaction feel personal.",
  media: { photo: "rt-circle", alt: "" } as RetailMedia,
};

export const retailOutcomes = {
  eyebrow: "What can custom retail software optimise for you?",
  title: "Explore AI-powered retail solutions for simpler operations",
  items: [
    { title: "Boosted sales and revenue", body: "Customer data drives personalised recommendations, upsell prompts and targeted promotions that lift conversion and revenue per visit." },
    { title: "Optimised inventory", body: "Forecast demand, adjust stock levels automatically and catch stockouts or overstock before they reach the shelf. Less waste, better availability, freer cash." },
    { title: "Better customer engagement", body: "Assistants answer order, returns and product questions around the clock from live data, and hand complex cases to your team with the context attached." },
    { title: "Smarter pricing", body: "Price and markdown suggestions per item and store, each one showing the expected margin before a merchandiser accepts it." },
    { title: "Lower shrink", body: "Unusual refunds, voids and returns patterns are flagged in minutes, with the transactions behind each alert ready to review." },
    { title: "Leaner store operations", body: "Rosters follow forecast footfall, and routine ordering and reporting run themselves, so staff spend their time with customers." },
  ],
};

export const retailCta = {
  mid: {
    eyebrow: "Start with the number that hurts",
    title: "Rebuild your retail operation with AI",
    body: "Tell us the number that hurts, whether that is shrink, stockouts, return rate or conversion, and we will come back with the system, the timeline and the metric it has to hit.",
    media: { photo: "rt-band", alt: "" } as RetailMedia,
  },
  final: {
    title: "Create your retail success story with our expertise",
    body: "Talk to the engineers who will build it. No sales script, just a clear plan and a first phase you can measure on the shop floor.",
    media: { photo: "rt-final", alt: "" } as RetailMedia,
  },
};

export const retailStakeholders = {
  eyebrow: "Who this is built for",
  title: "Every stakeholder in retail",
  items: [
    {
      title: "Retailers and brands",
      body: "Merchandising, pricing and assortment decisions backed by the same numbers finance uses.",
      media: { photo: "rt-who-brands", alt: "A woman browsing clothes on a rail in a boutique" } as RetailMedia,
    },
    {
      title: "Store operators",
      body: "Rosters, tasks and stock counts that fit the shift, on a device staff already carry.",
      media: { photo: "rt-who-stores", alt: "A store associate checking stock on a tablet between shelves" } as RetailMedia,
    },
    {
      title: "Supply partners",
      body: "Shared forecasts and lead-time visibility, so nobody is planning off a purchase order alone.",
      media: { photo: "rt-who-supply", alt: "Boxes stacked on pallets in a distribution warehouse" } as RetailMedia,
    },
    {
      title: "Shoppers",
      body: "Faster checkout, honest availability and recommendations that read like they were picked by a person.",
      media: { photo: "rt-who-shoppers", alt: "A shopper carrying paper shopping bags along a street" } as RetailMedia,
    },
  ],
};

export const retailFormats = {
  eyebrow: "Who do we work with?",
  title: "Every format of retail business",
  items: [
    { title: "DTC brands", body: "A storefront that converts, a forecast you can order against, and analytics that show which channel is actually paying for itself." },
    { title: "Multi-store retailers", body: "One stock truth across the estate, clienteling on the floor, and replenishment that stops the top ten SKUs running out on a Saturday." },
    { title: "Grocery and convenience", body: "Fresh demand forecasting, waste reduction, shelf monitoring and pricing that respects both margin floors and local competition." },
    { title: "Marketplaces and omnichannel sellers", body: "Listings, pricing and stock synced across every marketplace, with one order queue and returns handled in one place." },
    { title: "Enterprise and franchise groups", body: "Governed rollouts, per-market configuration, audit trails and the integration work your ERP and procurement teams will ask about first." },
  ],
};

export const retailStack = {
  eyebrow: "Technologies we work with",
  title: "Expertise in advanced retail technologies",
  tabs: [
    { label: "Artificial intelligence", items: ["Claude", "GPT", "Gemini", "Llama", "Whisper", "LangGraph", "LlamaIndex", "Hugging Face", "PyTorch", "Prophet", "XGBoost"] },
    { label: "Commerce", items: ["Shopify", "BigCommerce", "Adobe Commerce", "commercetools", "Salesforce Commerce", "Stripe", "Adyen", "Square"] },
    { label: "Backend and data", items: ["Python", "FastAPI", "Node.js", "TypeScript", "PostgreSQL", "Redis", "Kafka", "Snowflake", "BigQuery", "dbt"] },
    { label: "Frontend and apps", items: ["Next.js", "React", "React Native", "Tailwind CSS", "Three.js", "GSAP"] },
    { label: "Cloud and DevOps", items: ["AWS", "Azure", "Google Cloud", "Cloudflare", "Docker", "Kubernetes", "Terraform", "GitHub Actions"] },
  ],
};

export const retailFaq = [
  {
    q: "How will artificial intelligence affect the future of retail?",
    a: "It moves decisions that used to be made weekly in a planning meeting into systems that make them daily, per store and per SKU. Forecasting, pricing, replenishment and personalisation stop being separate exercises and start sharing one view of demand. The retailers who benefit most are not the ones with the most models, but the ones whose data is clean enough to trust.",
  },
  {
    q: "How does data affect machine learning in retail?",
    a: "Models are only as good as the history they learn from. Consistent product hierarchies, accurate stock records, and promotions and stockouts flagged in the sales data matter more than the choice of algorithm. We usually spend the first phase cleaning and joining data before any model goes live.",
  },
  {
    q: "What types of data do retailers typically use?",
    a: "Transactions from POS and e-commerce, stock and movement records, product and price data, loyalty and CRM profiles, web and app behaviour, supplier lead times, and external signals such as weather, holidays and local events.",
  },
  {
    q: "Can you integrate with the POS, ERP and e-commerce platform we already run?",
    a: "Yes. We integrate through APIs where they exist and through file exchange, EDI or middleware where they do not. We confirm the integration path for each system during scoping, before any build starts.",
  },
  {
    q: "Will the AI change prices or orders on its own?",
    a: "Only if you want it to. By default it suggests a price, a reorder or a markdown with the reasoning and expected impact, and a person approves it. Teams often allow automatic approval for low-risk items once they trust the results.",
  },
  {
    q: "How long before a retail AI project shows a return?",
    a: "A focused first workflow, such as store-SKU forecasting for one category or an order-status assistant, usually reaches a working pilot in a few weeks. We agree the success measure before we start and report against it honestly.",
  },
  {
    q: "How do you handle customer data and compliance?",
    a: "Customer data stays in your cloud or a region you choose, with role-based access, encryption and consent respected field by field. We design for GDPR and PCI DSS scope from the start, and keep payment data out of AI systems entirely.",
  },
];

/** Every media slot on the page, in page order, for the credits line. */
export const retailAllMedia: RetailMedia[] = [
  retailHero.media,
  retailHero.inset,
  retailIntro.media,
  ...retailSolutions.items.map((i) => i.media),
  retailTech.media,
  retailBand.media,
  retailCta.mid.media,
  ...retailStakeholders.items.map((i) => i.media),
  retailCta.final.media,
];
