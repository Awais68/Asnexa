/**
 * Copy and media for the bespoke /industries/transportation page.
 *
 * Images: every slot is a distinct `tr-*` key in scripts/unsplash-queries.json,
 * resolved by the Unsplash sync (which never hands one photo to two slots
 * anywhere on the site) and credited at the foot of the page.
 *
 * No invented market statistics, case studies or testimonials: every number
 * here describes how we build, not a claim about the industry.
 */

export type TransportMedia = { photo: string; alt: string };

export const transportHero = {
  eyebrow: "AI for transportation and logistics",
  title: "Custom Transportation Software for Networks That Never Stop",
  lead:
    "We build dispatch, tracking, freight and fleet software for carriers, 3PLs, shippers and transit operators. AI reads the documents, watches every milestone and warns your team before a delay becomes a phone call. Dispatchers approve every change that moves a vehicle.",
  note: "Built around your TMS, your lanes and your drivers, not a template.",
  media: { photo: "tr-hero", alt: "" } as TransportMedia,
  inset: { photo: "tr-hero-inset", alt: "" } as TransportMedia,
  chips: ["Load 4471 · ETA moved +38 min", "Dispatch alerted · 2 options ready", "Customer notified by SMS"],
};

export const transportIntro = {
  eyebrow: "What you get",
  title: "Software That Moves Freight, Fleets and People With Less Waste",
  highlight: "Less Waste",
  paragraphs: [
    "Transport runs on thin margins and a thousand small hand-offs: a check call, a POD photo, a rate confirmation, a customer asking where their load is. Every one of them is a chance for something to slip. We build software that catches those moments and handles the routine ones itself.",
    "We start from the way your network already runs. We connect to the TMS, telematics and carrier feeds you trust, then add automation and AI only where they remove real effort. Anything that needs judgement goes to a dispatcher with the facts already gathered.",
  ],
  media: { photo: "tr-intro", alt: "A row of semi trucks parked side by side" } as TransportMedia,
};

/** How a load moves through what we build: process, not market statistics. */
export const transportFlow = {
  eyebrow: "One load, end to end",
  title: "Every Milestone Watched, Every Exception Routed",
  lead:
    "We design transport systems around the life of a load, so each event has an owner and every decision can be traced back to the data behind it.",
  stops: [
    { k: "01", title: "Plan", body: "Orders arrive by EDI, API or email and are read, validated and turned into loads." },
    { k: "02", title: "Dispatch", body: "Capacity, hours of service and lane history suggest the best assignment for approval." },
    { k: "03", title: "Track", body: "Telematics and carrier feeds update ETAs continuously; missed milestones raise an alert." },
    { k: "04", title: "Deliver", body: "Customers get proactive updates, drivers capture POD in the app, exceptions go to a person." },
    { k: "05", title: "Settle", body: "BOLs, PODs and invoices are matched to the rate, and discrepancies are queued before payment." },
  ],
  facts: [
    { value: "24/7", label: "Milestone monitoring" },
    { value: "100%", label: "Of route changes approved by a dispatcher" },
    { value: "Every", label: "Event logged with its source" },
  ],
};

export const transportChallenges = {
  eyebrow: "The problems we solve",
  title: "Solving the Problems Transport Operators Actually Have",
  items: [
    {
      title: "Nobody Can See the Whole Network",
      body: "Loads live in the TMS, positions in telematics, updates in email and the rest in someone's head. We bring them into one live view, so dispatch sees an exception the moment it happens instead of at the next check call.",
      media: { photo: "tr-ch-visibility", alt: "Seats facing a bank of monitors inside a command vehicle" } as TransportMedia,
    },
    {
      title: "Fuel and running costs keep climbing",
      body: "Idle time, detours and poor load planning burn money every day. We build reporting and planning tools that show cost per lane and per vehicle, and point out where routes and assignments can be tightened.",
      media: { photo: "tr-ch-fuel", alt: "A fuel station at night" } as TransportMedia,
    },
    {
      title: "Empty miles and unused capacity",
      body: "Trailers run back empty while loads wait for a truck. Matching tools surface backhaul options and spare capacity from your own network, ranked for a planner to accept or skip.",
      media: { photo: "tr-ch-empty", alt: "A red semi truck parked alone in an industrial lot" } as TransportMedia,
    },
    {
      title: "Drivers buried in admin",
      body: "Drivers stop to type, photograph and call. We build driver apps and voice check-ins that capture status, documents and issues in seconds, so they can get back on the road.",
      media: { photo: "tr-ch-drivers", alt: "A driver's hands on the steering wheel" } as TransportMedia,
    },
    {
      title: "Paperwork that never ends",
      body: "Bills of lading, PODs, rate confirmations and invoices still arrive as PDFs and photos. Document AI reads them, matches them to the load and flags what does not add up.",
      media: { photo: "tr-ch-paper", alt: "A stack of printed paperwork" } as TransportMedia,
    },
    {
      title: "Last-mile customers who expect more",
      body: "Customers want a delivery window they can trust and an answer when they ask. We build tracking pages, SMS updates and assistants that answer from live data, day or night.",
      media: { photo: "tr-ch-lastmile", alt: "A parcel package ready for delivery" } as TransportMedia,
    },
  ],
};

export const transportSolutions = {
  eyebrow: "What we build",
  title: "Tailored Transportation Software for Every Part of the Network",
  lead: "Each system is built for your operation and your data. Start with one workflow, prove it, then extend.",
  items: [
    {
      title: "Transportation Management Systems",
      body: "Order intake, load building, carrier selection, tendering and settlement in one system your planners actually like using.",
      media: { photo: "tr-sol-tms", alt: "A woman working at a desk on an industrial floor" } as TransportMedia,
    },
    {
      title: "Fleet Management and Telematics",
      body: "Live positions, driver hours, maintenance schedules and vehicle health from the telematics you already run.",
      media: { photo: "tr-sol-fleet", alt: "A fleet of trucks parked in rows" } as TransportMedia,
    },
    {
      title: "Freight Forwarding and Brokerage",
      body: "Quoting, booking, document handling and shipment tracking across carriers and modes, with margins visible per load.",
      media: { photo: "tr-sol-freight", alt: "An aircraft on the airport apron" } as TransportMedia,
    },
    {
      title: "Port and Container Tracking",
      body: "Container status, vessel ETAs, demurrage warnings and gate events pulled together for planners and customers.",
      media: { photo: "tr-sol-port", alt: "Shipping containers stacked at a busy port at sunset" } as TransportMedia,
    },
    {
      title: "Public Transit and Mobility",
      body: "Service planning, real-time passenger information and disruption messaging for bus and rail operators.",
      media: { photo: "tr-sol-transit", alt: "A city bus on a busy street" } as TransportMedia,
    },
    {
      title: "Micromobility and Vehicle Sharing",
      body: "Booking apps, fleet rebalancing, battery and maintenance workflows for scooters, bikes and shared cars.",
      media: { photo: "tr-sol-micro", alt: "Two people riding kick scooters in the city" } as TransportMedia,
    },
    {
      title: "Ride-Hailing and Taxi Dispatch",
      body: "Rider and driver apps, dispatch logic, fare rules and support assistants that answer from trip data.",
      media: { photo: "tr-sol-ride", alt: "A taxi on a city street at night" } as TransportMedia,
    },
    {
      title: "Rail Freight Operations",
      body: "Wagon tracking, consist planning, yard events and customer notifications on one connected platform.",
      media: { photo: "tr-sol-rail", alt: "A train on the rail tracks" } as TransportMedia,
    },
  ],
};

export const transportServices = {
  eyebrow: "How we deliver",
  title: "Transportation Software Development Services Sized to Your Operation",
  items: [
    {
      title: "Custom Transportation Software Development",
      body: "Full products built around your operation: TMS modules, dispatch boards, driver apps and customer portals, designed with the people who will use them.",
      points: ["Discovery with dispatchers and drivers", "Web, mobile and back-office apps", "Built to run 24/7 with monitoring"],
      media: { photo: "tr-svc-custom", alt: "A desk with monitors showing code" } as TransportMedia,
    },
    {
      title: "MVP and Proof-Of-Concept Builds",
      body: "Test an idea on one lane, one depot or one customer before you commit. We ship a working pilot quickly and measure it against your own data.",
      points: ["Scope agreed before we start", "Working pilot in weeks, not quarters", "Clear go or no-go measures"],
      media: { photo: "tr-svc-mvp", alt: "A product team sketching screens on a whiteboard" } as TransportMedia,
    },
    {
      title: "Integration, Telematics and API Engineering",
      body: "TMS, ELD, telematics, carrier APIs, EDI and accounting systems connected through logged, retried integrations that tell you when something fails.",
      points: ["EDI 204, 214 and 210 flows", "Telematics and ELD feeds", "Webhook and failure logs"],
      media: { photo: "tr-svc-integration", alt: "A driver with a computer mounted on the dashboard" } as TransportMedia,
    },
    {
      title: "Legacy Modernisation and Cloud Migration",
      body: "Move off ageing on-premise systems step by step. We wrap what works in APIs, migrate data safely and retire the old parts only when the new ones are proven.",
      points: ["No big-bang cutover", "Data migrated and reconciled", "Old and new run side by side"],
      media: { photo: "tr-svc-legacy", alt: "Close-up of server cooling fans in a data centre" } as TransportMedia,
    },
  ],
};

export const transportBand = {
  eyebrow: "Road, rail, sea, air and the last mile",
  title: "We Build Custom Transportation Software for Every Way Things Move",
  body: "Different modes, the same need: know where everything is, act on exceptions early and keep customers informed.",
  media: { photo: "tr-circle", alt: "" } as TransportMedia,
};

export const transportBenefits = {
  eyebrow: "Why it pays off",
  title: "Benefits of AI-Powered Transportation Software",
  items: [
    { title: "Fewer Status Calls", body: "Customers get updates before they think to ask, and answers when they do." },
    { title: "Faster Exception Handling", body: "Dispatch hears about a delay in seconds, with options ready to approve." },
    { title: "Less Empty Running", body: "Backhaul and spare capacity surface while there is still time to use them." },
    { title: "Cleaner Billing", body: "Invoices are matched to rates and PODs before they are paid." },
    { title: "Drivers Back on the Road", body: "Voice check-ins and in-app capture replace calls and typing." },
    { title: "Decisions You Can Trace", body: "Every alert, suggestion and approval is logged with the data behind it." },
  ],
};

export const transportCta = {
  mid: {
    eyebrow: "Looking for something else?",
    title: "Your Network Is Not a Template",
    body: "If your operation does not fit a category above, good. Tell us the workflow that costs your team the most time and we will show you where software helps and where it should not.",
    media: { photo: "tr-band", alt: "" } as TransportMedia,
  },
  final: {
    title: "Tell Us What Your Fleet Needs to Run Better",
    body: "Talk to the engineers who will build it. No sales script, just a clear plan and a first phase you can measure.",
    media: { photo: "tr-final", alt: "" } as TransportMedia,
  },
};

export const transportSectors = {
  eyebrow: "Who we support",
  title: "Explore the Range of Transport Operators We Support",
  items: [
    {
      title: "Carriers, hauliers and fleet owners",
      body: "Dispatch, driver apps, maintenance and settlement for asset-based fleets of every size.",
      media: { photo: "tr-sec-carriers", alt: "A white trailer truck on the road" } as TransportMedia,
    },
    {
      title: "Shippers and 3PLs",
      body: "Order-to-delivery visibility, carrier management and freight audit across your partners.",
      media: { photo: "tr-sec-shippers", alt: "A warehouse filled with boxes and pallets" } as TransportMedia,
    },
    {
      title: "Last-mile and courier",
      body: "Route planning, proof of delivery and customer updates for high-volume urban delivery.",
      media: { photo: "tr-sec-lastmile", alt: "A white delivery van with its doors open" } as TransportMedia,
    },
    {
      title: "Transit authorities",
      body: "Passenger information, disruption handling and service analytics for bus and rail networks.",
      media: { photo: "tr-sec-transit", alt: "Passengers standing beside a train on the platform" } as TransportMedia,
    },
    {
      title: "Aviation and ground handling",
      body: "Turnaround tracking, cargo handling and crew coordination on the ramp and in the terminal.",
      media: { photo: "tr-sec-aviation", alt: "A row of aircraft on the airport tarmac" } as TransportMedia,
    },
  ],
};

export const transportStack = {
  eyebrow: "Technology",
  title: "Expertise in Advanced Development Technologies",
  tabs: [
    { label: "AI and ML", items: ["Claude", "GPT", "Gemini", "LangGraph", "OpenAI Agents SDK", "OR-Tools", "XGBoost", "PyTorch", "Document AI", "Voice agents"] },
    { label: "Maps and telematics", items: ["Google Maps Platform", "Mapbox", "HERE", "OSRM", "Samsara", "Geotab", "Motive", "GTFS / GTFS-RT"] },
    { label: "Data and streaming", items: ["PostgreSQL", "PostGIS", "TimescaleDB", "Redis", "Kafka", "MQTT", "dbt", "Airflow"] },
    { label: "Backend and integration", items: ["Python", "FastAPI", "Node.js", "TypeScript", "GraphQL", "REST", "EDI X12", "Webhooks"] },
    { label: "Apps and cloud", items: ["Next.js", "React", "React Native", "AWS", "Azure", "Google Cloud", "Docker", "Kubernetes"] },
  ],
};

export const transportFaq = [
  {
    q: "What kind of transportation software do you build?",
    a: "TMS modules, dispatch boards, driver apps, customer tracking portals, freight audit tools, fleet and telematics dashboards, and AI assistants that answer shipment questions. We build what your operation needs rather than selling a fixed product.",
  },
  {
    q: "Can you integrate with our existing TMS, ELD and telematics?",
    a: "Yes. We integrate through APIs where they exist and through EDI, file exchange or RPA where they do not. We confirm the integration path for each system during scoping, before any build starts.",
  },
  {
    q: "Will the AI change routes or assignments on its own?",
    a: "No. It can suggest a change and explain why, using live positions, hours of service and lane history. A dispatcher approves every change that moves a vehicle or a customer commitment.",
  },
  {
    q: "How accurate are the ETAs?",
    a: "ETAs come from your telematics, carrier feeds and historical lane data. We measure accuracy during the pilot against real deliveries and report it honestly, then tune from there.",
  },
  {
    q: "Do you build mobile apps for drivers?",
    a: "Yes. Driver apps for iOS and Android that handle load details, navigation hand-off, document capture, POD and voice check-ins, designed to work with patchy signal.",
  },
  {
    q: "How long does a first release take?",
    a: "A focused first workflow, such as shipment status updates or POD and invoice matching, usually reaches a working pilot in a few weeks. We agree the scope and success measures before we start.",
  },
  {
    q: "How much does custom transportation software cost?",
    a: "It depends on the workflows, integrations and apps involved. We scope a fixed first phase after a free consultation, so you know the cost before you commit.",
  },
];
