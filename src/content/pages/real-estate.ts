/**
 * Copy and media for the bespoke /industries/real-estate page.
 *
 * Images: every slot is used exactly once on the page. Local files live in
 * public/industries/real-estate/ (converted from public/agentic-ai/new, using
 * only images no other page shows, with third-party logos cropped out);
 * `photo` keys are distinct `re-*` slots in scripts/unsplash-queries.json,
 * resolved by the Unsplash sync (which never hands one photo to two slots
 * anywhere on the site) and credited at the foot of the page.
 *
 * No invented market statistics, case studies or testimonials: every number
 * here describes how we build, not a claim about the industry.
 */

const LOCAL = "/industries/real-estate";

export type EstateMedia = { src: string; alt: string } | { photo: string; alt: string };

export const estateHero = {
  eyebrow: "AI for the real estate industry",
  title: "Custom Real Estate Software That Closes the Gap Between Enquiry and Keys",
  accentWords: 4, // "between enquiry and keys"
  lead:
    "We build AI-powered platforms for agencies, developers and property managers: valuations drafted from live comparables, every lead answered and scored in seconds, transactions tracked from offer to completion and portfolios run from one system instead of six.",
  note: "Built around your listings, your CRM and your market, not a template.",
  stages: ["List", "Value", "Transact", "Manage"],
  media: { src: `${LOCAL}/hero-dubai-skyline.jpg`, alt: "A sweeping skyline of Dubai towers at twilight" } as EstateMedia,
  inset: { photo: "re-hero-inset", alt: "A modern house with a walkway leading to the front door" } as EstateMedia,
  chips: [
    "Valuation drafted · 6 live comparables",
    "Lead scored · viewing offered Sat 11:00",
    "Lease renewal · reminder sent to tenant",
  ],
};

export const estateIntro = {
  eyebrow: "What you get",
  title: "Real Estate Software Built for Faster, Fairer Deals",
  highlight: "Faster, Fairer Deals",
  paragraphs: [
    "A property deal stalls in familiar places: a valuation argued down from a stale comparable, a lead left waiting overnight, a contract re-keyed into a third system, a maintenance request nobody owns. We build software that removes those stalls and leaves your agents and managers with the work that needs a person.",
    "Your portfolio ends up in one place: pipeline by agent, market movement, maintenance due, compliance dates and cash position. Every model is chosen for its job and tested against your own historical deals before anyone relies on it.",
  ],
  media: { photo: "re-intro", alt: "A city skyline with construction cranes against a fiery sunset" } as EstateMedia,
};

/** The life of a property, as we design for it: process, not market statistics. */
export const estateFlow = {
  eyebrow: "One property, end to end",
  title: "From First Listing to the Tenth Lease Renewal",
  lead:
    "We design real estate systems around the life of a property, so every step has an owner and every number can be traced back to the data behind it.",
  stops: [
    { k: "01", title: "List", body: "Photos, floorplans and details become a listing that publishes to your site and the portals at once." },
    { k: "02", title: "Value", body: "Comparables, condition and location signals produce a draft valuation an agent reviews and signs." },
    { k: "03", title: "Market", body: "Enquiries from every channel are answered, scored on intent and routed to the right agent." },
    { k: "04", title: "Transact", body: "Offers, documents, deadlines and signatures are tracked in one timeline from offer to keys." },
    { k: "05", title: "Manage", body: "Rent, maintenance, renewals and compliance dates run on schedule, with people approving exceptions." },
  ],
  facts: [
    { value: "24/7", label: "Enquiries answered on every channel" },
    { value: "100%", label: "Of valuations signed off by an agent" },
    { value: "One", label: "Timeline per deal, every document in it" },
  ],
};

export const estateChallenges = {
  eyebrow: "The problems we solve",
  title: "Solving the Problems Property Teams Actually Have",
  items: [
    {
      title: "Leads That Go Cold Overnight",
      body: "Most enquiries arrive in the evening and at weekends, when agents are out on viewings. We build assistants that reply in seconds, answer from the listing, ask your qualifying questions and offer viewing slots from the agent's calendar.",
      media: { photo: "re-ch-leads", alt: "A man in glasses taking a call on his smartphone" } as EstateMedia,
    },
    {
      title: "Valuations argued from stale comps",
      body: "A price backed by last year's comparables loses the negotiation. Valuation tools read live sales, condition and location signals together and show the evidence, so the number holds up in the room.",
      media: { photo: "re-ch-valuation", alt: "An aerial view of a suburban neighbourhood with winding streets" } as EstateMedia,
    },
    {
      title: "Contracts re-keyed three times",
      body: "Offers, IDs, searches and contracts arrive as PDFs and photos. Document AI reads them once, fills the deal record and flags missing items and approaching deadlines.",
      media: { photo: "re-ch-paper", alt: "A small model house on a table" } as EstateMedia,
    },
    {
      title: "Maintenance nobody owns",
      body: "Tenants report a leak by email, text and phone. We build one intake that triages the request, books a contractor for approval and keeps the tenant updated until the job closes.",
      media: { src: `${LOCAL}/ch-maint.jpg`, alt: "A residential apartment building with balconies on every floor" } as EstateMedia,
    },
    {
      title: "Six systems, no single view",
      body: "Listings, CRM, accounts and property management rarely talk to each other. We connect them to one data model, so occupancy, yield and pipeline mean the same thing in every report.",
      media: { photo: "re-ch-systems", alt: "An office table with a pile of papers" } as EstateMedia,
    },
    {
      title: "Arrears spotted too late",
      body: "Missed rent shows up at month end, after the options have narrowed. Early-warning tools watch payment patterns and prompt a conversation while there is still time to agree a plan.",
      media: { photo: "re-ch-tenants", alt: "A tall residential building against the sky" } as EstateMedia,
    },
  ],
};

/** Seven build areas: each pairs a problem a property team can name with what we ship. */
export const estateAreas = {
  eyebrow: "What we build",
  title: "End-To-End AI-Powered Real Estate Software Development",
  lead: "Seven build areas cover the whole operating surface of a property business. Each one starts from a problem your team can name and ends in software they use every day.",
  items: [
    {
      title: "Analytics and Portfolio Intelligence",
      body: "Leadership sees the whole portfolio in one place, and forecasts arrive with the reasons behind them.",
      rows: [
        ["Manual data tracking", "Property management systems"],
        ["No insight you can act on", "Data analytics and BI dashboards"],
        ["Unpredictable market performance", "Predictive analytics"],
        ["Market trend uncertainty", "AI market trends dashboard"],
      ],
      media: { photo: "re-area-analytics", alt: "A person working on a laptop showing charts and dashboards" } as EstateMedia,
    },
    {
      title: "Client and Sales Management",
      body: "A lead that waits four hours usually becomes someone else's sale. CRM and lead tooling score enquiries on intent, route them instantly and keep follow-up running.",
      rows: [
        ["Inefficient lead tracking", "Lead management software"],
        ["Poor client engagement", "Real estate CRM systems"],
        ["Limited marketing reach", "Campaign and marketing tools"],
        ["High client churn", "AI client retention tools"],
      ],
      media: { photo: "re-area-crm", alt: "Two men in shirts talking and smiling in a meeting" } as EstateMedia,
    },
    {
      title: "Transactions and Finance",
      body: "Every deal on one timeline, with the money side reconciled and the risk visible before it bites.",
      rows: [
        ["Lengthy, error-prone transactions", "Transaction management software"],
        ["Financial reporting gaps", "Financial management tools"],
        ["Investment analysis by spreadsheet", "Investment analysis software"],
        ["Risk assessment gaps", "AI risk assessment tools"],
      ],
      media: { photo: "re-area-transact", alt: "A hand holding house keys over miniature houses" } as EstateMedia,
    },
    {
      title: "Communication and Collaboration",
      body: "Agents, site teams, contractors and legal all touch the same deal. One thread per property, with documents, photos and approvals attached, on the phone they carry to a viewing.",
      rows: [
        ["Poor team communication", "Unified communication platforms"],
        ["Projects hard to coordinate", "Project collaboration tools"],
        ["Limited access on the go", "Mobile real estate apps"],
      ],
      media: { photo: "re-area-collab", alt: "Workers in hard hats on a construction site" } as EstateMedia,
    },
    {
      title: "Listings and Property Search",
      body: "Search that understands what buyers and renters actually mean, not just bedrooms and a postcode.",
      rows: [
        ["Time-consuming property search", "Property listing platforms"],
        ["Hard-to-filter inventory", "Natural-language search and filters"],
        ["Weak property presentation", "3D tours and rich media galleries"],
      ],
      media: { src: `${LOCAL}/area-listings.jpg`, alt: "A tall residential tower rising above palm trees on a bright day" } as EstateMedia,
    },
    {
      title: "Regulation and Compliance",
      body: "Rules change faster than a checklist survives. We track the obligations for each property and jurisdiction, watch the dates and prepare the filing for the person responsible.",
      rows: [
        ["Changing regulations and cost", "AI regulatory compliance tools"],
        ["Manual permit tracking", "Automated permit management"],
      ],
      media: { src: `${LOCAL}/area-compliance.jpg`, alt: "Looking up at the facade of a modern commercial building" } as EstateMedia,
    },
    {
      title: "Tenancy and Building Operations",
      body: "Fewer surprises for landlords and tenants: better screening up front, and maintenance caught before it becomes an emergency.",
      rows: [
        ["Non-payment and evictions", "Tenant screening and risk scoring"],
        ["Maintenance emergencies", "Predictive maintenance and alerts"],
      ],
      media: { src: `${LOCAL}/area-tenancy.jpg`, alt: "A modern building interior with a curved roof and an escalator" } as EstateMedia,
    },
  ],
};

export const estateCta = {
  mid: {
    eyebrow: "Looking for something else?",
    title: "Craft Your Ideal Real Estate Software",
    body: "Bring us the part of the portfolio that costs you the most time, whether that is valuation, lead follow-up, transactions or maintenance. We will map the fastest route to a working system, the integrations it needs and what it should return.",
    media: { src: `${LOCAL}/mid-cityscape.jpg`, alt: "An aerial view of a modern city skyline at dusk" } as EstateMedia,
  },
  final: {
    title: "Tell Us What Your Portfolio Needs to Run Better",
    body: "Talk to the engineers who will build it. No sales script, just a clear plan and a first phase you can measure.",
    media: { src: `${LOCAL}/final-skyline.jpg`, alt: "A city skyline lit up at night" } as EstateMedia,
  },
};

/** Product shapes most property businesses ask for. */
export const estateProducts = {
  eyebrow: "What real estate apps we specialise in",
  title: "Custom AI-Powered Real Estate Software on Proven Technology",
  lead: "Five product shapes cover most of what property businesses ask us to build. Each is delivered as your own codebase, integrated with the portals, accounting and identity systems you already run.",
  media: { src: `${LOCAL}/digital-twin-room.webp`, alt: "" } as EstateMedia,
  items: [
    {
      title: "Real Estate CRM",
      body: "Contacts, enquiries, viewings and offers in one pipeline, with AI that scores intent and drafts the follow-up for an agent to send.",
      points: ["Portal and website lead capture", "Intent scoring and routing", "Viewing scheduling from calendars"],
    },
    {
      title: "Listing and property management",
      body: "Create a listing once and publish everywhere. Manage units, owners, documents and media from the same record.",
      points: ["Multi-portal syndication", "AI listing descriptions for review", "Floorplans, photos and video"],
    },
    {
      title: "Lease management",
      body: "Leases, rent schedules, renewals and deposits tracked automatically, with clauses extracted from the signed document.",
      points: ["Lease abstraction with document AI", "Renewal and break-date alerts", "Rent roll and arrears views"],
    },
    {
      title: "Construction and development",
      body: "Budgets, milestones, contractors and site reports for development projects, from land appraisal to handover.",
      points: ["Cost-to-complete tracking", "Site photo and snag capture", "Buyer progress portals"],
    },
    {
      title: "3D tours and digital twins",
      body: "Immersive tours and building twins that let buyers walk a home and let managers see every asset and sensor in place.",
      points: ["Web-based 3D tours", "Sensor and asset overlays", "Embeddable on listings"],
    },
  ],
};

export const estateVoice = {
  eyebrow: "Every enquiry answered",
  title: "An Assistant That Answers at 2 a.m. And Hands the Lead to Your Agent at 9",
  body: "Voice and chat assistants that answer from your listings, ask the qualifying questions you choose and offer real viewing slots. They never quote beyond the listing and never confirm anything an agent has not approved.",
  media: { src: `${LOCAL}/voice-enquiry.webp`, alt: "" } as EstateMedia,
};

export const estateBenefits = {
  eyebrow: "Benefits of custom real estate software",
  title: "Discover How AI Can Simplify Your Real Estate Operations",
  items: [
    { title: "Valuations That Hold Up", body: "Live comparables, condition and location read together, with the evidence shown beside the number." },
    { title: "A Better Buyer Experience", body: "Search that understands intent, instant answers out of hours and viewing slots buyers can book themselves." },
    { title: "Faster Transactions", body: "Documents read once, deadlines watched and every party working from the same timeline." },
    { title: "Lower Operating Costs", body: "Routine admin, chasing and re-keying handled by software, so teams spend time on clients." },
    { title: "Fewer Maintenance Surprises", body: "Requests triaged on arrival and recurring issues spotted before they become emergencies." },
    { title: "Decisions You Can Trace", body: "Every score, suggestion and approval is logged with the data behind it." },
  ],
};

export const estateSectors = {
  eyebrow: "Who we support",
  title: "Explore the Range of Real Estate Businesses We Work With",
  items: [
    {
      title: "Agencies and brokerages",
      body: "CRM, lead follow-up, valuation and listing tools that help agents win instructions and close faster.",
      media: { src: `${LOCAL}/sec-agency.jpg`, alt: "Two people sitting on a bench in front of a building" } as EstateMedia,
    },
    {
      title: "Property managers",
      body: "Rent, maintenance, renewals and compliance on one platform, with tenants kept informed automatically.",
      media: { src: `${LOCAL}/sec-pm.jpg`, alt: "A contemporary open-plan workspace with three computer workstations" } as EstateMedia,
    },
    {
      title: "Developers and builders",
      body: "Appraisal, budgets, site progress and buyer portals from land purchase to handover.",
      media: { src: `${LOCAL}/sec-dev.jpg`, alt: "A modern white convention centre with a curving roof" } as EstateMedia,
    },
    {
      title: "Landlords, funds and REITs",
      body: "Portfolio analytics, investment modelling and governed data across entities and regions.",
      media: { src: `${LOCAL}/sec-landlord.jpg`, alt: "A large building with a curved roof beside a tall tower" } as EstateMedia,
    },
    {
      title: "PropTech startups",
      body: "A first product live fast, the MLS and payment integrations that win a pilot and the metrics that prove the model.",
      media: { src: `${LOCAL}/sec-proptech.jpg`, alt: "A group of people collaborating on laptops in a modern office workspace" } as EstateMedia,
    },
  ],
};

export const estateStack = {
  eyebrow: "Our tech stack",
  title: "Expertise in Advanced Development Technologies",
  lead: "The same production-grade toolchain sits under every real estate platform we ship. Pick a layer to see what it is made of.",
  media: { src: `${LOCAL}/stack-glass-building.jpg`, alt: "A modern blue-glass commercial building rising against the sky" } as EstateMedia,
  tabs: [
    { label: "AI and ML", items: ["Claude", "GPT", "Gemini", "Llama", "LangGraph", "PyTorch", "XGBoost", "LightGBM", "Prophet", "SHAP", "YOLO", "Document AI"] },
    { label: "PropTech and integrations", items: ["RESO Web API", "MLS feeds", "Zillow / portal feeds", "DocuSign", "Stripe", "Plaid", "Google Maps Platform", "Mapbox", "Matterport"] },
    { label: "Data", items: ["PostgreSQL", "PostGIS", "pgvector", "Redis", "BigQuery", "Snowflake", "dbt", "Airflow"] },
    { label: "Backend", items: ["Python", "FastAPI", "Node.js", "TypeScript", "GraphQL", "REST", "Webhooks"] },
    { label: "Apps and cloud", items: ["Next.js", "React", "React Native", "Three.js", "AWS", "Azure", "Google Cloud", "Docker", "Kubernetes"] },
  ],
};

export const estateFaq = [
  {
    q: "What kind of real estate software do you build?",
    a: "Real estate CRMs, listing and property management platforms, lease management, transaction tracking, valuation tools, tenant and owner portals, construction tracking, 3D tours and AI assistants that answer enquiries. We build what your business needs rather than selling a fixed product.",
  },
  {
    q: "Can you integrate with our MLS, portals and accounting system?",
    a: "Yes. We integrate through APIs and the RESO Web API where they exist, and through feeds, file exchange or RPA where they do not. We confirm the integration path for each system during scoping, before any build starts.",
  },
  {
    q: "How accurate are AI property valuations?",
    a: "Accuracy depends on the quality and coverage of your sales data. We measure the model against your own past transactions during the pilot, report the error honestly and show the comparables behind every figure. An agent signs off every valuation.",
  },
  {
    q: "Will the assistant make commitments to buyers or tenants?",
    a: "No. It answers from your listings and approved details, asks qualifying questions and offers viewing slots. Prices, offers and anything contractual go to a person.",
  },
  {
    q: "Do you build mobile apps for agents and tenants?",
    a: "Yes. iOS and Android apps for agents on viewings, site teams and tenants reporting maintenance, designed to work with patchy signal.",
  },
  {
    q: "How long does a first release take?",
    a: "A focused first workflow, such as lead follow-up or lease abstraction, usually reaches a working pilot in a few weeks. We agree the scope and success measures before we start.",
  },
  {
    q: "How much does custom real estate software cost?",
    a: "It depends on the workflows, integrations and apps involved. We scope a fixed first phase after a free consultation, so you know the cost before you commit.",
  },
];
