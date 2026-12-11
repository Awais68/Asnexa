import type { IndustryPageContent } from "./types";

export const travelTourism: IndustryPageContent = {
  slug: "travel-tourism",
  noun: "travel",
  heroEyebrow: "AI for travel and tourism",
  heroLead:
    "Assistants that capture trip requests (dates, party size, preferences) at any hour and hand a tidy brief to a travel agent to quote.",
  heroAlt: "Travellers in an airport terminal",
  localPhotos: {
    hero: "/industries/travel-tourism/hero-singapore.jpg",
    organic: "/industries/travel-tourism/organic-flight.jpg",
    intro: "/industries/travel-tourism/intro-map.jpg",
  },
  intro: {
    title: "Travel Software That Turns Every Inquiry Into",
    highlight: "a Brief Your Agents Can Quote",
    paragraphs: [
      "Travellers plan in the evenings and on their phones, and they expect a reply before they move on to the next agency. We build assistants that respond at once, ask the right questions about dates, budget, party and preferences, and hand your agents a complete brief instead of a one-line message.",
      "Agents still build and price every trip. The assistant never confirms a booking or a price on its own, and every conversation is attached to the lead so nothing has to be asked twice.",
    ],
    alt: "A travel agent planning a trip on a map",
  },
  impact: {
    title: "What a Travel Assistant Is",
    highlight: "Built to Deliver",
    intro: "Targets we design and test against, measured against your own inquiry data in the pilot.",
    stats: [
      { value: "24/7", label: "Inquiry capture", note: "Trip requests answered and questioned at any hour, by design." },
      { value: "< 60s", label: "First reply", note: "Design target on every channel, measured in the pilot." },
      { value: 100, suffix: "%", label: "Agent-quoted trips", note: "Prices and bookings are always confirmed by an agent." },
    ],
  },
  solutions: [
    {
      title: "Trip Request Capture",
      body: "A conversational intake that gathers dates, destinations, party size, budget and preferences, and turns them into a structured brief.",
      points: [
        { title: "Guided questions", body: "Dates, budget, party and style" },
        { title: "Every channel", body: "Website, WhatsApp, email and phone" },
        { title: "Structured brief", body: "Ready for an agent to quote" },
        { title: "CRM update", body: "Lead written to your system" },
      ],
      alt: "A traveller booking on a laptop with a passport",
    },
    {
      title: "Booking Support and Changes",
      body: "Booking lookups, itinerary questions and change requests handled from your reservation data, with anything involving money passed to an agent.",
      points: [
        { title: "Itinerary answers", body: "From the booking record" },
        { title: "Change requests", body: "Captured and queued" },
        { title: "Document reminders", body: "Passports, visas and insurance" },
        { title: "Agent handoff", body: "Payments always go to a person" },
      ],
      alt: "Guests checking in at a hotel reception",
    },
    {
      title: "Destination and Product Answers",
      body: "Questions about tours, hotels, transfers and destinations answered from your own product catalogue and supplier information.",
      points: [
        { title: "Catalogue answers", body: "From your approved products" },
        { title: "Source links", body: "Every answer cites its source" },
        { title: "Multilingual", body: "Travellers answered in their language" },
        { title: "Upsell suggestions", body: "Relevant add-ons offered" },
      ],
      alt: "A guide leading a tour group through a city",
    },
    {
      title: "In-Trip Support",
      body: "Travellers reach help at any hour during their trip for transfers, check-in times and local information, with emergencies routed to your duty team.",
      points: [
        { title: "Transfer details", body: "Pickup times and contacts" },
        { title: "Local information", body: "From your destination guides" },
        { title: "Disruption alerts", body: "Delays and changes pushed" },
        { title: "Duty team escalation", body: "Urgent issues to a person" },
      ],
      alt: "A view of the sky through an aeroplane window",
    },
  ],
  builds: [
    { label: "Lead dashboard", title: "Every Inquiry and Quote in One View", body: "New requests, quote status, conversion by source and agent response times on one dashboard.", bullets: ["Requests by source", "Quotes awaiting agents", "Weekly conversion summary"], screen: "dashboard" },
    { label: "Integrations", title: "Connected to reservations and suppliers", body: "Reservation systems, supplier feeds and your CRM connected through logged APIs and webhooks.", bullets: ["Booking lookups", "Supplier availability", "Delivery log and retries"], screen: "api" },
    { label: "Content", title: "Destination guides kept current", body: "Product pages, destination guides and FAQs edited by your team, with the assistant answering from the latest version.", bullets: ["Edit without a developer", "Approval before publishing", "Version history"], screen: "cms" },
    { label: "Booking site", title: "Packages that sell online", body: "A booking storefront for tours and packages, with the assistant answering questions on every product page.", bullets: ["Package pages", "Availability shown live", "Assistant on every page"], screen: "storefront" },
  ],
  benefits: [
    { title: "More inquiries converted", body: "Fast replies reach travellers before they ask another agency." },
    { title: "Better briefs for agents", body: "Agents quote from complete information, not a single line." },
    { title: "Out-of-hours coverage", body: "Evening and weekend planners get the same service." },
    { title: "Fewer repeated questions", body: "Itinerary and document questions are answered automatically." },
    { title: "Happier travellers", body: "Help is available throughout the trip, not just during office hours." },
    { title: "Clear sales reporting", body: "See which sources and products bring real bookings." },
  ],
  who: [
    { title: "Travel Agencies", body: "Complete trip briefs and faster quotes.", alt: "A travel agency office" },
    { title: "Tour Operators", body: "Product questions answered and bookings supported around the clock.", alt: "A tour guide with a group" },
    { title: "Travel Company Leaders", body: "Inquiry, conversion and service data across every channel.", alt: "A travel company team meeting" },
  ],
  faqs: [
    { q: "Can the assistant confirm bookings?", a: "No. It captures requests and answers questions. An agent confirms every price and booking." },
    { q: "Which reservation systems do you support?", a: "Any system with a usable API or export. We confirm the integration path during scoping." },
    { q: "Does it handle multiple languages?", a: "Yes. The assistant replies in the traveller's language and hands agents the brief in yours." },
    { q: "What happens in an emergency during a trip?", a: "The assistant routes urgent issues straight to your duty team with the traveller's booking details." },
    { q: "How long does a first release take?", a: "A trip-request assistant on one or two channels typically takes four to six weeks from the approved spec." },
  ],
  projects: ["movie-ticket-booking", "customer-support-agent", "ai-chatbot-builder", "gtm100-campaign-manager"],
  cta: { title: "Turn Every Trip Inquiry Into a Quote", body: "Tell us how travellers reach you today. We'll come back with a spec and a first release for your busiest channel." },
};
