import type { IndustryPageContent } from "./types";

export const hospitality: IndustryPageContent = {
  slug: "hospitality",
  noun: "hospitality",
  heroEyebrow: "AI for hotels and restaurants",
  heroLead:
    "Assistants that handle reservation questions and route in-stay requests to the right team, so guests are looked after at any hour.",
  heroAlt: "A luxury hotel lobby and reception",
  localPhotos: {
    hero: "/industries/hospitality/hero-lobby.jpg",
    organic: "/industries/hospitality/organic-resort.jpg",
    intro: "/industries/hospitality/intro-dining.jpg",
    solutions: [
      "/industries/hospitality/sol-reservations.jpg",
      "/industries/hospitality/sol-room-service.jpg",
      "/industries/hospitality/sol-concierge.jpg",
      "/industries/hospitality/sol-housekeeping.jpg",
    ],
    who: [
      "/industries/hospitality/who-manager.jpg",
      "/industries/hospitality/who-owner.jpg",
      "/industries/hospitality/who-team.jpg",
    ],
  },
  intro: {
    title: "Hospitality Software That Answers Every Guest and",
    highlight: "Gets Each Request to the Right Team",
    paragraphs: [
      "Guests call and message about bookings, check-in times, towels and table changes at every hour of the day. We build assistants that answer reservation questions from your systems, take in-stay requests and route each one to housekeeping, maintenance, the restaurant or the front desk.",
      "Your team still looks after the guest. The assistant handles the routine, tracks every request until it's done and passes complaints and special requests to a manager straight away.",
    ],
    alt: "An elegant hotel dining room set for guests",
  },
  impact: {
    title: "What a Hospitality Assistant Is",
    highlight: "Built to Deliver",
    intro: "Targets we design and test against, measured against your own guest data in the pilot.",
    stats: [
      { value: "24/7", label: "Guest requests captured", note: "By phone, chat and messaging, by design." },
      { value: "< 30s", label: "Request to the right team", note: "Design target from guest message to team queue, measured in the pilot." },
      { value: 100, suffix: "%", label: "Requests tracked to done", note: "Every request has an owner and a closed time." },
    ],
  },
  solutions: [
    {
      title: "Reservations and Table Bookings",
      body: "Availability, booking changes and cancellations handled by phone, chat and messaging, straight into your reservation system.",
      points: [
        { title: "Availability answers", body: "From your live system" },
        { title: "Booking changes", body: "Dates, times and party size" },
        { title: "Deposits and policies", body: "Explained clearly" },
        { title: "Waitlist", body: "Cancellations offered on" },
      ],
      alt: "A cozy modern restaurant interior with tables set and ready for guests",
    },
    {
      title: "In-Stay Guest Requests",
      body: "Towels, late checkout, room service and repairs requested by message and routed to the right team, with the guest kept updated.",
      points: [
        { title: "Request capture", body: "By message, app or phone" },
        { title: "Team routing", body: "Housekeeping, maintenance, F&B" },
        { title: "Status updates", body: "Guests told when it's done" },
        { title: "Manager alerts", body: "Complaints escalated at once" },
      ],
      alt: "A chef preparing a hotel breakfast buffet for in-stay guests",
    },
    {
      title: "Digital Concierge",
      body: "Local recommendations, amenities and hotel information answered from your own guides, in the guest's language.",
      points: [
        { title: "Hotel information", body: "Hours, amenities and policies" },
        { title: "Local guides", body: "Your recommendations, not the internet's" },
        { title: "Multilingual", body: "Guests answered in their language" },
        { title: "Upsells", body: "Spa, dining and experiences offered" },
      ],
      alt: "A luxurious hotel bar and lounge, part of the concierge experience",
    },
    {
      title: "Operations and Housekeeping",
      body: "Room status, housekeeping schedules and maintenance tickets coordinated in one place, with daily summaries for managers.",
      points: [
        { title: "Room status", body: "Clean, dirty and inspected" },
        { title: "Task assignment", body: "By floor and shift" },
        { title: "Maintenance tickets", body: "Logged and tracked" },
        { title: "Daily summary", body: "Written for managers" },
      ],
      alt: "A bright pool villa living room prepared for arriving guests",
    },
  ],
  builds: [
    { label: "Ops dashboard", title: "The Property at a Glance", body: "Open requests, response times, room status and guest feedback on one dashboard for the duty manager.", bullets: ["Open requests by team", "Response times", "Daily summary"], screen: "dashboard" },
    { label: "Request queue", title: "Every request matched to a team", body: "Guest requests matched to housekeeping, maintenance or F&B, with an owner and a target time.", bullets: ["Routing by request type", "Owner per request", "Escalation on delay"], screen: "matching" },
    { label: "Integrations", title: "Connected to PMS and POS", body: "Property management, reservation and point-of-sale systems connected through logged APIs and webhooks.", bullets: ["PMS and booking sync", "Delivery log", "Retries and alerts"], screen: "api" },
    { label: "Guest guide", title: "Hotel information kept current", body: "Amenities, menus and local guides managed in an editor your team controls. The assistant answers from the latest version.", bullets: ["Edit without a developer", "Approval before publishing", "Version history"], screen: "cms" },
  ],
  benefits: [
    { title: "Faster guest service", body: "Requests reach the right team in seconds and are tracked to done." },
    { title: "Fewer missed calls", body: "Reservation questions are answered at any hour." },
    { title: "More direct bookings", body: "Guests book with you instead of through a third party." },
    { title: "Higher ancillary revenue", body: "Dining, spa and experiences offered at the right moment." },
    { title: "Better reviews", body: "Problems are caught and fixed during the stay." },
    { title: "Staff focused on guests", body: "Less time on the phone, more time in person." },
  ],
  who: [
    { title: "Hotel Managers", body: "Every request visible and tracked across the property.", alt: "A hotel manager standing at a counter" },
    { title: "Restaurant Owners", body: "Bookings and questions handled while the kitchen is busy.", alt: "A waiter serving a guest at a restaurant" },
    { title: "Hospitality Groups", body: "Service and booking data across every property.", alt: "Two chefs working as a team in a hotel kitchen" },
  ],
  faqs: [
    { q: "Which property management systems do you support?", a: "Any PMS with a usable API or integration partner. We confirm the path during scoping." },
    { q: "Can it take payments?", a: "It can send secure payment links from your payment provider. It never handles card details in the conversation." },
    { q: "How are complaints handled?", a: "Complaints and sensitive requests go to a manager immediately, with the guest's details and the conversation attached." },
    { q: "Does it work on WhatsApp?", a: "Yes. We connect the assistant to WhatsApp, SMS, web chat and phone." },
    { q: "How long does a first release take?", a: "A guest request assistant for one property typically takes four to six weeks from the approved spec." },
  ],
  projects: ["customer-support-agent", "movie-ticket-booking", "digital-fte-dashboard", "ai-chatbot-builder"],
  cta: { title: "Look After Every Guest, at Any Hour", body: "Tell us which requests keep your front desk busiest. We'll come back with a spec and a first release for one property." },
};
