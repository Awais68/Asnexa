import type { Industry } from "./types";

/**
 * Ten featured industries plus five proposed verticals (15 total).
 * Proposed verticals stay labelled until AsNexa confirms them.
 * Use cases describe what a system could do. They are not client outcomes.
 */
export const industries: Industry[] = [
  {
    slug: "healthcare",
    name: "Healthcare",
    icon: "stethoscope",
    status: "featured",
    useCase: {
      title: "Appointment routing",
      description:
        "A voice or chat assistant books, reschedules and routes appointment requests, and passes anything clinical to staff.",
    },
    sampleChip: "Reschedule request → Front desk queue",
    services: ["ai-voice-agents", "ai-automation"],
    guardrail: "Gives no medical advice. Clinical questions always go to your staff.",
    palette: { from: "#E9E2FF", to: "#CFE3FF", accent: "#5632CF" },
    futureRoute: "/industries/healthcare",
    h1: "AI Appointment Routing for Healthcare",
    metaTitle: "AI Appointment Routing for Healthcare",
    seoDescription:
      "We build voice and chat assistants for clinics that book, reschedule and route appointments, and pass every clinical question to your staff.",
    headline: "Patient-first AI for modern healthcare operations.",
    subhead:
      "Reduce front-desk load, speed up scheduling, and keep every clinical decision with qualified staff.",
    metrics: [
      { value: "24/7", label: "Patient intake availability" },
      { value: "< 30s", label: "Typical request routing" },
      { value: "100%", label: "Clinical escalation to staff" },
    ],
    capabilities: [
      { title: "Smart scheduling", description: "Book, reschedule, and confirm appointments across channels.", icon: "phone" },
      { title: "Patient triage", description: "Collect symptoms and intent, then route safely to the right team.", icon: "workflow" },
      { title: "Knowledge answers", description: "Answer admin questions from approved clinic documents.", icon: "library" },
    ],
    outcomes: ["Faster appointment handling", "Lower administrative burden", "Safer human handoff"],
  },
  {
    slug: "finance",
    name: "Finance",
    icon: "landmark",
    status: "featured",
    useCase: {
      title: "Client onboarding & document intelligence",
      description:
        "Automates intake, collects missing documents, answers policy questions from approved sources, and routes sensitive cases to advisors.",
    },
    sampleChip: "KYC packet · 3 of 5 documents verified",
    services: ["ai-automation", "rag-chatbots", "ai-chatbots"],
    guardrail: "Gives no financial advice. Human review stays in the loop.",
    palette: { from: "#E6EEF7", to: "#DCE8FF", accent: "#1E4D8C" },
    futureRoute: "/industries/finance",
    h1: "AI Client Onboarding and Document Intelligence for Finance",
    metaTitle: "AI Client Onboarding for Finance",
    seoDescription:
      "We build AI for financial firms that automates client onboarding, chases missing documents and answers policy questions from approved sources.",
    headline: "Secure, intelligent AI for financial workflows.",
    subhead:
      "Streamline onboarding, document collection, and client support while maintaining compliance and human oversight.",
    metrics: [
      { value: "60%", label: "Less manual document chasing" },
      { value: "24/7", label: "Client query handling" },
      { value: "Human", label: "Advisor oversight retained" },
    ],
    capabilities: [
      { title: "Document intake", description: "Collect, track, and remind clients about missing KYC documents.", icon: "workflow" },
      { title: "Knowledge assistant", description: "Answer policy/process questions from approved internal sources.", icon: "library" },
      { title: "Advisor handoff", description: "Escalate sensitive requests with full context and audit trail.", icon: "plug" },
    ],
    outcomes: ["Faster onboarding cycles", "Reduced operational overhead", "Consistent compliant responses"],
  },
  {
    slug: "legal",
    name: "Legal",
    icon: "scale",
    status: "featured",
    useCase: {
      title: "Intake triage",
      description:
        "Collects matter details from new inquiries, sorts them by practice area and queues them for an attorney to review.",
    },
    sampleChip: "New inquiry · Practice area: Employment",
    services: ["ai-chatbots", "ai-automation"],
    guardrail: "Gives no legal advice. Every inquiry is reviewed by your team.",
    palette: { from: "#F1E8FF", to: "#E2D6FF", accent: "#3F2A8C" },
    futureRoute: "/industries/legal",
    h1: "AI Intake Triage for Legal Teams",
    metaTitle: "AI Intake Triage for Legal Teams",
    seoDescription:
      "We build AI intake for law firms: it collects matter details, sorts inquiries by practice area and queues each one for an attorney to review.",
    headline: "AI intake that respects legal precision.",
    subhead:
      "Capture, qualify, and route inquiries with structured workflows while keeping attorneys in control.",
    metrics: [
      { value: "2x", label: "Faster initial intake" },
      { value: "Structured", label: "Matter data capture" },
      { value: "Human", label: "Attorney review required" },
    ],
    capabilities: [
      { title: "Matter intake", description: "Collect case details through guided conversational flows.", icon: "message" },
      { title: "Practice routing", description: "Sort inquiries by practice area and urgency.", icon: "workflow" },
      { title: "Secure handoff", description: "Deliver clean summaries to your legal team for review.", icon: "plug" },
    ],
    outcomes: ["Cleaner intake data", "Faster response times", "Consistent client experience"],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    icon: "home",
    status: "featured",
    useCase: {
      title: "Lead follow-up",
      description:
        "Replies to listing inquiries out of hours, asks a few qualifying questions and offers viewing times for an agent to confirm.",
    },
    sampleChip: "Listing inquiry → Viewing slots offered",
    services: ["ai-chatbots", "ai-automation"],
    palette: { from: "#FFEDE3", to: "#EDE3FF", accent: "#9A4A2E" },
    futureRoute: "/industries/real-estate",
    h1: "AI Lead Follow-Up for Real Estate",
    metaTitle: "AI Lead Follow-Up for Real Estate",
    seoDescription:
      "We build AI follow-up for real estate teams: it replies to listing inquiries out of hours, qualifies the lead and offers viewing slots to confirm.",
  },
  {
    slug: "sports",
    name: "Sports",
    icon: "trophy",
    status: "featured",
    useCase: {
      title: "Event-day support",
      description:
        "Answers fan questions about gates, parking and bag policy from the venue's published guides on match days.",
    },
    sampleChip: "Q: Which gate for Section 112?",
    services: ["rag-chatbots", "ai-chatbots"],
    palette: { from: "#E3F4EC", to: "#E6E0FF", accent: "#1F6B4A" },
    futureRoute: "/industries/sports",
    h1: "AI Event-Day Fan Support for Sports Venues",
    metaTitle: "AI Fan Support for Sports Venues",
    seoDescription:
      "We build event-day assistants for sports venues that answer fan questions on gates, parking and bag policy straight from your published guides.",
  },
  {
    slug: "transportation",
    name: "Transportation",
    icon: "truck",
    status: "featured",
    useCase: {
      title: "Shipment updates & dispatch coordination",
      description:
        "Looks up shipment status, flags delays to dispatch, and sends customers clear updates across voice and chat.",
    },
    sampleChip: "Shipment A-1042 · Delay flagged to dispatch",
    services: ["ai-automation", "ai-voice-agents", "ai-chatbots"],
    palette: { from: "#E2ECFF", to: "#EFE6FF", accent: "#1F4FA8" },
    futureRoute: "/industries/transportation",
    h1: "AI Shipment Updates and Dispatch for Transportation",
    metaTitle: "AI Shipment Updates for Transportation",
    seoDescription:
      "We build AI for transport and logistics teams that looks up shipment status, flags delays to dispatch and keeps customers updated by voice and chat.",
    headline: "Keep every shipment moving with intelligent coordination.",
    subhead:
      "Automate status updates, exception handling, and customer communication across your logistics operations.",
    metrics: [
      { value: "Real-time", label: "Status visibility" },
      { value: "Auto", label: "Delay escalation" },
      { value: "24/7", label: "Customer updates" },
    ],
    capabilities: [
      { title: "Live tracking support", description: "Instant shipment answers from connected systems.", icon: "truck" },
      { title: "Exception alerts", description: "Detect delays and notify dispatch before they escalate.", icon: "workflow" },
      { title: "Customer comms", description: "Proactive voice and chat updates in plain language.", icon: "message" },
    ],
    outcomes: ["Fewer support calls", "Faster exception response", "Better customer transparency"],
  },
  {
    slug: "travel-tourism",
    name: "Travel & Tourism",
    icon: "plane",
    status: "featured",
    useCase: {
      title: "Booking requests",
      description:
        "Captures trip requests (dates, party size, preferences) and hands a tidy brief to a travel agent to quote.",
    },
    sampleChip: "Trip request · 4 guests · Oct dates",
    services: ["ai-chatbots", "ai-voice-agents"],
    palette: { from: "#E0F3FA", to: "#EDE5FF", accent: "#16627A" },
    futureRoute: "/industries/travel-tourism",
    h1: "AI Booking Requests for Travel & Tourism",
    metaTitle: "AI Booking Requests: Travel & Tourism",
    seoDescription:
      "We build assistants for travel companies that capture trip requests (dates, party size, preferences) and hand your agents a tidy brief to quote.",
  },
  // Proposed verticals: keep the "Proposed" label until confirmed.
  {
    slug: "retail",
    name: "Retail",
    icon: "cart",
    status: "featured",
    useCase: {
      title: "Order support & personalized shopping assistance",
      description:
        "Handles order status, returns, and product questions while escalating complex cases to your support team.",
    },
    sampleChip: "Order #20931 · Return requested",
    services: ["ai-chatbots", "ai-automation", "rag-chatbots"],
    palette: { from: "#FFE9F1", to: "#ECE4FF", accent: "#9C2C5A" },
    futureRoute: "/industries/retail",
    h1: "AI Order Support and Shopping Help for Retail",
    metaTitle: "AI Order & Shopping Support for Retail",
    seoDescription:
      "We build AI for retailers that handles order status, returns and product questions around the clock, and escalates complex cases to your team.",
    headline: "Retail experiences that convert and support at scale.",
    subhead:
      "Give customers instant answers, smoother post-purchase support, and a consistent brand voice across channels.",
    metrics: [
      { value: "24/7", label: "Customer support coverage" },
      { value: "Fast", label: "Order status resolution" },
      { value: "Seamless", label: "Human escalation" },
    ],
    capabilities: [
      { title: "Order & returns", description: "Automate WISMO, returns, and exchange workflows.", icon: "cart" },
      { title: "Product guidance", description: "Answer product questions from approved catalogs and policies.", icon: "library" },
      { title: "Support automation", description: "Route edge cases to agents with full conversation context.", icon: "workflow" },
    ],
    outcomes: ["Higher support efficiency", "Better customer experience", "Reduced repetitive tickets"],
  },
  {
    slug: "fashion",
    name: "Fashion",
    icon: "sparkle",
    status: "featured",
    useCase: {
      title: "Size guidance & styling help",
      description:
        "Suggests sizes from your size charts and fit notes, recommends in-stock outfits and answers delivery and returns questions.",
    },
    sampleChip: "Linen dress · Suggested size: M",
    services: ["ai-chatbots", "rag-chatbots", "ai-automation"],
    palette: { from: "#FBE6EE", to: "#EAE2FF", accent: "#8E2A55" },
    futureRoute: "/industries/fashion",
    h1: "AI Styling and Size Guidance for Fashion",
    metaTitle: "AI Styling & Size Guidance for Fashion",
    seoDescription:
      "We build AI for fashion brands that suggests sizes from your own charts, recommends in-stock outfits and drafts product copy for every new drop.",
    headline: "Help every shopper find what fits.",
    subhead:
      "Size guidance, styling and catalogue automation built on your own data, with your team approving every word.",
    metrics: [
      { value: "Fit", label: "Size guidance from your charts" },
      { value: "Faster", label: "Collection launches" },
      { value: "Stocked", label: "Only in-stock recommendations" },
    ],
    capabilities: [
      { title: "Size & fit", description: "Suggest sizes from size charts, fit notes and shopper input.", icon: "sparkle" },
      { title: "Styling assistant", description: "Recommend outfits and alternatives from live stock.", icon: "message" },
      { title: "Catalogue automation", description: "Draft copy, attributes and alt text for every drop.", icon: "workflow" },
    ],
    outcomes: ["Fewer wrong-size orders", "Faster collection launches", "Lighter support load"],
  },
  {
    slug: "insurance",
    name: "Insurance",
    icon: "scale",
    status: "featured",
    useCase: {
      title: "Claims intake & policy support",
      description:
        "Captures claim details, answers coverage questions from approved policy documents, and escalates complex cases to licensed agents.",
    },
    sampleChip: "Claim #IN-2841 · Triage complete",
    services: ["ai-chatbots", "rag-chatbots", "ai-voice-agents"],
    guardrail: "Gives no legal or coverage advice. Licensed agents handle decisions.",
    palette: { from: "#E8F4FF", to: "#E6E0FF", accent: "#245C94" },
    futureRoute: "/industries/insurance",
    h1: "AI Claims Intake and Policy Support for Insurance",
    metaTitle: "AI Claims Intake for Insurance",
    seoDescription:
      "We build AI for insurers that captures claim details, answers coverage questions from approved policy documents and escalates to licensed agents.",
    headline: "Faster claims. Clearer policy support.",
    subhead:
      "Automate first-line claims intake and policy Q&A while keeping licensed agents in control of decisions.",
    metrics: [
      { value: "Fast", label: "First-notice-of-loss intake" },
      { value: "24/7", label: "Policy support availability" },
      { value: "Safe", label: "Escalation to licensed agents" },
    ],
    capabilities: [
      { title: "Claims intake", description: "Capture FNOL details through voice or chat with structured data.", icon: "phone" },
      { title: "Policy Q&A", description: "Answer coverage questions from approved policy documents.", icon: "library" },
      { title: "Agent escalation", description: "Route complex or sensitive cases to licensed staff instantly.", icon: "workflow" },
    ],
    outcomes: ["Quicker claim triage", "Lower call center load", "Better policyholder experience"],
  },
  {
    slug: "education",
    name: "Education",
    icon: "graduation",
    status: "proposed",
    useCase: {
      title: "Enrollment questions",
      description: "Answers program and admissions questions from approved course documents, with links to the source.",
    },
    sampleChip: "Source: Program guide, p. 4",
    services: ["rag-chatbots"],
    palette: { from: "#FFF4DD", to: "#ECE5FF", accent: "#7A5A10" },
    futureRoute: "/industries/education",
    h1: "AI Enrollment Answers for Education",
    metaTitle: "AI Enrollment Answers for Education",
    seoDescription:
      "We build assistants for schools and colleges that answer program and admissions questions from approved course documents, with a link to the source.",
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    icon: "factory",
    status: "proposed",
    useCase: {
      title: "Maintenance request intake",
      description: "Turns floor reports into structured maintenance tickets and looks up part numbers from the catalog.",
    },
    sampleChip: "Ticket · Line 3 conveyor · Part lookup",
    services: ["ai-automation", "mcp-integrations"],
    palette: { from: "#ECEDEF", to: "#E7E1FF", accent: "#3D4451" },
    futureRoute: "/industries/manufacturing",
    h1: "AI Maintenance Request Intake for Manufacturing",
    metaTitle: "Manufacturing AI: Maintenance Intake",
    seoDescription:
      "We build AI for manufacturers that turns shop-floor reports into structured maintenance tickets and looks up part numbers from your catalogue.",
  },
  {
    slug: "hospitality",
    name: "Hospitality",
    icon: "bed",
    status: "proposed",
    useCase: {
      title: "Guest requests",
      description: "Handles reservation questions and routes in-stay requests to the right team.",
    },
    sampleChip: "Room 214 · Late checkout request",
    services: ["ai-voice-agents", "ai-chatbots"],
    palette: { from: "#FBEADF", to: "#EBE3FF", accent: "#8A4B22" },
    futureRoute: "/industries/hospitality",
    h1: "AI Guest Request Handling for Hospitality",
    metaTitle: "AI Guest Requests for Hospitality",
    seoDescription:
      "We build voice and chat agents for hotels and venues that answer reservation questions and route in-stay guest requests to the right team.",
  },
  {
    slug: "construction",
    name: "Construction",
    icon: "hardhat",
    status: "proposed",
    useCase: {
      title: "Daily site reports",
      description: "Collects site updates from crews by form or voice note and compiles a daily report for the project lead.",
    },
    sampleChip: "Site report · 3 updates compiled",
    services: ["ai-automation"],
    palette: { from: "#FFF1D6", to: "#E9E3FF", accent: "#7C5300" },
    futureRoute: "/industries/construction",
    h1: "AI Daily Site Reports for Construction",
    metaTitle: "AI Daily Site Reports for Construction",
    seoDescription:
      "We build AI for construction firms that collects crew updates by form or voice note and compiles one daily site report for the project lead.",
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    icon: "briefcase",
    status: "proposed",
    useCase: {
      title: "Client onboarding",
      description: "Sends welcome steps, collects kickoff details and sets up project records across your tools.",
    },
    sampleChip: "Onboarding · 4 of 6 steps done",
    services: ["ai-automation", "mcp-integrations"],
    palette: { from: "#E8E6F5", to: "#E4DCFF", accent: "#3B3470" },
    futureRoute: "/industries/professional-services",
    h1: "AI Client Onboarding for Professional Services",
    metaTitle: "Professional Services AI Onboarding",
    seoDescription:
      "We build AI onboarding for agencies and consultancies that sends welcome steps, collects kickoff details and sets up project records in your tools.",
  },
];

export const featuredIndustries = industries.filter((i) => i.status === "featured");
export const proposedIndustries = industries.filter((i) => i.status === "proposed");
