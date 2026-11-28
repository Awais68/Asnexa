import type { Industry } from "./types";

/**
 * Six featured industries plus seven proposed verticals (13 total).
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
  },
  {
    slug: "transportation-logistics",
    name: "Transportation & Logistics",
    icon: "truck",
    status: "featured",
    useCase: {
      title: "Shipment updates",
      description:
        "Looks up shipment status, flags delays to dispatch and sends customers a plain-language update.",
    },
    sampleChip: "Shipment A-1042 · Delay flagged to dispatch",
    services: ["ai-automation", "ai-voice-agents"],
    palette: { from: "#E2ECFF", to: "#EFE6FF", accent: "#1F4FA8" },
    futureRoute: "/industries/transportation-logistics",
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
  },
  // Proposed verticals: keep the "Proposed" label until confirmed.
  {
    slug: "retail-ecommerce",
    name: "Retail & E-commerce",
    icon: "cart",
    status: "proposed",
    useCase: {
      title: "Order status & returns",
      description: "Answers where-is-my-order questions and starts a return request for staff approval.",
    },
    sampleChip: "Order #20931 · Return requested",
    services: ["ai-chatbots", "ai-automation"],
    palette: { from: "#FFE9F1", to: "#ECE4FF", accent: "#9C2C5A" },
    futureRoute: "/industries/retail-ecommerce",
  },
  {
    slug: "financial-services",
    name: "Financial Services",
    icon: "landmark",
    status: "proposed",
    useCase: {
      title: "Document collection",
      description: "Reminds clients which documents are still outstanding and files uploads for an advisor to check.",
    },
    sampleChip: "2 of 5 documents received",
    services: ["ai-automation"],
    guardrail: "Gives no financial advice.",
    palette: { from: "#E6EEF7", to: "#E9E3FF", accent: "#2C4766" },
    futureRoute: "/industries/financial-services",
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
  },
];

export const featuredIndustries = industries.filter((i) => i.status === "featured");
export const proposedIndustries = industries.filter((i) => i.status === "proposed");
