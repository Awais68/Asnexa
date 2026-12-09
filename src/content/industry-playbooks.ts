/**
 * Long-form copy for the industry detail template (/industries/[slug]).
 *
 * Same rule as industries.ts: everything here describes what a system we build
 * is designed to do. None of it is a client outcome, a market statistic or a
 * testimonial. "Stats" are design targets and commitments, and say so.
 *
 * Photos for each section come from src/content/photos.json under the keys
 * `ind-<slug>-<slot>` (see scripts/unsplash-industry-batch.mjs). A missing key
 * renders the industry's palette placeholder instead, so a page never breaks
 * while photos are still being synced.
 */

export interface PlaybookItem {
  title: string;
  body: string;
}

export interface Playbook {
  /** Intro H2: plain lead, then the accented half. */
  introTitle: [string, string];
  introBody: [string, string];
  /** Three design targets. `note` says what the number means. */
  stats: { value: string; label: string; note: string }[];
  /** Five problems for the tabbed "problems" panel. */
  problems: PlaybookItem[];
  /** Six solutions for the alternating grid. */
  solutions: PlaybookItem[];
  /** Six audience labels for the "who we build for" photo grid. */
  audiences: string[];
  /** Six benefits. */
  benefits: PlaybookItem[];
  faq: { q: string; a: string }[];
  /** Unsplash searches: `work` feeds intro/solutions/craft, `people` feeds audiences/band/cta. */
  photoQueries: { work: string; people: string };
}

export const playbooks: Record<string, Playbook> = {
  healthcare: {
    introTitle: ["Healthcare AI Development That", "Gives Front Desks Their Day Back"],
    introBody: [
      "We build voice and chat assistants, intake flows and document tools for clinics, practices and care groups. They take the repetitive admin off reception and leave every clinical judgement with qualified staff.",
      "Each system answers from your approved documents, logs what it did and hands anything clinical to a person. Privacy, consent and audit trails are part of the first design session, not a later patch.",
    ],
    stats: [
      { value: "24/7", label: "Intake availability", note: "Requests are captured outside opening hours" },
      { value: "< 30s", label: "Routing target", note: "From request to the right queue" },
      { value: "100%", label: "Clinical escalation", note: "Clinical questions always reach staff" },
    ],
    problems: [
      { title: "Phones ring faster than reception can answer", body: "Booking, rescheduling and directions calls bury the front desk at opening time. We build a voice assistant that handles the routine requests and passes anything else to staff with the details already captured." },
      { title: "No-shows nobody followed up", body: "Missed appointments cost clinic time and nobody owns the reminder. Automated reminders, confirmations and rebooking offers run on their own and update your scheduler." },
      { title: "Intake forms typed in twice", body: "Patients fill a form, then staff retype it. Structured digital intake writes straight into your systems, flags what is missing and never guesses a value." },
      { title: "Policy questions answered from memory", body: "Admin answers vary by who picks up. An assistant grounded in your approved documents gives the same answer every time and links the source." },
      { title: "Referrals lost between systems", body: "Referral letters sit in inboxes. We extract the details, create the record and queue it for review, so nothing waits on someone remembering." },
    ],
    solutions: [
      { title: "Appointment Voice Agent", body: "Books, reschedules and cancels by phone in natural speech, confirms by text and writes to your scheduling system. Clinical questions go to staff." },
      { title: "Patient Intake Assistant", body: "Collects reason for visit, insurance and history before the appointment, validates each answer and drops a clean summary into the record." },
      { title: "Clinic Knowledge Assistant", body: "Answers opening hours, preparation steps and billing questions from approved documents, with the source linked under every answer." },
      { title: "Referral & Document Processing", body: "Reads incoming referrals, letters and forms, extracts the fields and queues each one for a person to approve." },
      { title: "Reminder & Recall Automation", body: "Sends reminders, recall notices and rebooking offers on schedule, and stops the moment a patient replies or books." },
      { title: "Front-Desk Operations Dashboard", body: "One view of call volume, open requests and escalations, so managers see where the day is backing up before it does." },
    ],
    audiences: ["Clinics & Practices", "Dental Groups", "Diagnostic Centres", "Physiotherapy Studios", "Care Groups", "Healthcare Admin Teams"],
    benefits: [
      { title: "Shorter Queues", body: "Routine requests resolve without waiting on hold, so reception focuses on patients in the room." },
      { title: "Cleaner Records", body: "Structured intake writes complete data once, instead of retyped forms with gaps." },
      { title: "Safer Handoffs", body: "Anything clinical reaches staff with context attached, never answered by a model." },
      { title: "Consistent Answers", body: "Every admin answer comes from the same approved source, whoever is on shift." },
      { title: "Fewer Missed Slots", body: "Reminders and rebooking run on their own instead of when someone has time." },
      { title: "Audit by Default", body: "Every action is logged, so you can show what the assistant did and why." },
    ],
    faq: [
      { q: "Does the assistant give medical advice?", a: "No. It handles admin: booking, directions, preparation steps and billing questions from your approved documents. Anything clinical is passed to your staff with the conversation attached." },
      { q: "Can it work with our scheduling system?", a: "Usually yes. We connect to scheduling and practice systems through their APIs or integration tools. If a system has no API, we agree a safe workaround in discovery." },
      { q: "How do you handle patient data?", a: "We collect the minimum needed, encrypt it in transit and at rest, keep access role-based and agree retention with you. Compliance requirements for your region are scoped in the first session." },
      { q: "What happens when the assistant is unsure?", a: "It says so and hands over. We design every flow with an explicit fallback to a person, and we test the edge cases before launch." },
      { q: "How long does a first version take?", a: "A focused pilot, such as appointment booking by phone, usually takes four to eight weeks from discovery to a live trial with your team." },
    ],
    photoQueries: { work: "doctor clinic technology tablet", people: "nurse reception hospital staff" },
  },

  legal: {
    introTitle: ["Legal AI Development That", "Keeps Attorneys in Control"],
    introBody: [
      "We build intake assistants, document tools and knowledge search for law firms and in-house legal teams. They handle the structured, repetitive steps so attorneys spend time on judgement.",
      "Nothing we build gives legal advice. Every inquiry, draft and extraction is queued for a person to review, and every action leaves an audit trail your compliance team can read.",
    ],
    stats: [
      { value: "2x", label: "Intake speed target", note: "Guided capture versus free-text email" },
      { value: "Structured", label: "Matter data", note: "Every inquiry arrives in the same fields" },
      { value: "Human", label: "Attorney review", note: "No inquiry is answered without review" },
    ],
    problems: [
      { title: "Inquiries arrive as unreadable emails", body: "New matters come in as long, unstructured messages. A guided intake collects the facts, dates and parties in fields, then queues the matter for review." },
      { title: "Conflict checks start late", body: "Party names sit in an email until someone copies them. We extract them at intake and run them against your records before anyone books a call." },
      { title: "Precedent lives in people's heads", body: "Finding the clause you used last year means asking around. Private search over your own documents returns the passage and the file it came from." },
      { title: "Document review eats junior hours", body: "Reading for dates, parties and obligations is slow. Extraction tools pull those into a table that a lawyer checks instead of typing." },
      { title: "Clients chase status by phone", body: "Simple status questions interrupt fee earners. A client portal assistant answers from the matter record and escalates anything substantive." },
    ],
    solutions: [
      { title: "Matter Intake Assistant", body: "Guides prospective clients through a structured intake, sorts by practice area and urgency, and creates a draft matter for an attorney." },
      { title: "Conflict Pre-Check Automation", body: "Extracts parties at intake and checks them against your client and matter records before the first call." },
      { title: "Private Legal Knowledge Search", body: "Searches your precedents, templates and memos and returns the exact passage with a link to the source document." },
      { title: "Contract Data Extraction", body: "Pulls dates, parties, renewal terms and obligations from contracts into a reviewable table." },
      { title: "Client Status Assistant", body: "Answers routine status questions from the matter system and routes anything substantive to the responsible lawyer." },
      { title: "Deadline & Docketing Alerts", body: "Watches key dates across matters and alerts the right people well before they become urgent." },
    ],
    audiences: ["Law Firms", "In-House Legal Teams", "Legal Operations", "Immigration Practices", "Employment Practices", "Compliance Teams"],
    benefits: [
      { title: "Faster First Response", body: "Prospective clients get an immediate, structured intake instead of waiting for a callback." },
      { title: "Earlier Conflict Checks", body: "Parties are checked before time is spent on a matter you cannot take." },
      { title: "Reusable Knowledge", body: "Past work becomes searchable, so good drafting is found instead of rewritten." },
      { title: "Less Manual Review", body: "Lawyers check extracted fields rather than reading every page for them." },
      { title: "Fewer Interruptions", body: "Routine status questions stop landing on fee earners' desks." },
      { title: "Clear Audit Trail", body: "Every automated step is logged for compliance and supervision." },
    ],
    faq: [
      { q: "Does the AI give legal advice?", a: "No. It collects information, searches your own documents and extracts data. Every output that touches advice is reviewed by a lawyer before it reaches a client." },
      { q: "Where are our documents stored?", a: "In infrastructure you approve. We can deploy inside your cloud account, restrict model providers to ones with zero data retention, and keep search indexes private to your firm." },
      { q: "Can it connect to our practice management system?", a: "Most modern practice management and document systems have APIs we can use. We confirm the integration path in discovery before committing to scope." },
      { q: "How accurate is contract extraction?", a: "Accuracy depends on your documents, so we measure it on a sample of your own contracts before rollout and keep a person checking every extracted field." },
      { q: "What does a pilot look like?", a: "Usually one workflow, such as intake for a single practice area, built and trialled over four to eight weeks with a small group of your team." },
    ],
    photoQueries: { work: "lawyer office documents laptop", people: "legal team meeting office" },
  },

  "real-estate": {
    introTitle: ["Real Estate AI Development That", "Answers Every Lead While It Is Warm"],
    introBody: [
      "We build lead follow-up assistants, listing tools and back-office automation for agencies, developers and property managers. Inquiries get a fast, accurate reply at any hour, and agents get qualified conversations instead of cold names.",
      "The assistant answers from your listing data, offers viewing slots and hands over to an agent with the full conversation. Tenants and owners get the same consistent service once the keys change hands.",
    ],
    stats: [
      { value: "24/7", label: "Lead response", note: "Inquiries are answered out of hours" },
      { value: "< 1 min", label: "First reply target", note: "From inquiry to first message" },
      { value: "Agent", label: "Viewing confirmation", note: "An agent confirms every booking" },
    ],
    problems: [
      { title: "Leads go cold overnight", body: "Most inquiries arrive in the evening and get answered the next day. An assistant replies in minutes, asks a few qualifying questions and offers viewing times." },
      { title: "Agents chase unqualified names", body: "Portals send volume, not intent. Qualification on budget, timing and finance happens before an agent picks up the phone." },
      { title: "Listing details answered by hand", body: "The same questions about parking, pets and fees arrive all day. Answers come straight from your listing data, consistently." },
      { title: "Maintenance requests lost in email", body: "Tenants report issues across channels. Requests are captured, categorised and routed to the right contractor with photos attached." },
      { title: "Paperwork slows every deal", body: "Offers, references and compliance documents get chased one by one. Automated checklists request, track and remind until the file is complete." },
    ],
    solutions: [
      { title: "Lead Response Assistant", body: "Replies to portal and website inquiries in minutes, qualifies the buyer or tenant and offers viewing slots for an agent to confirm." },
      { title: "Listing Q&A Assistant", body: "Answers questions about a specific property from your listing data and hands anything uncertain to the agent." },
      { title: "Viewing Scheduler", body: "Coordinates agent calendars, sends confirmations and reminders, and rebooks cancellations automatically." },
      { title: "Tenant Request Intake", body: "Captures maintenance requests with photos, sorts them by urgency and routes each one to the right contractor." },
      { title: "Deal Document Tracker", body: "Requests, tracks and reminds for every document a sale or let needs, with a live checklist for the agent." },
      { title: "Market Listing Copy Drafts", body: "Drafts listing descriptions from property data and photos for an agent to edit and approve." },
    ],
    audiences: ["Residential Agencies", "Property Managers", "Developers", "Letting Agents", "Commercial Brokers", "Short-Let Operators"],
    benefits: [
      { title: "Warmer Leads", body: "Inquiries hear back while they are still looking, not the next morning." },
      { title: "Better Agent Time", body: "Agents spend time on qualified buyers and tenants, not first-contact admin." },
      { title: "Fuller Calendars", body: "Viewings book and rebook themselves around agent availability." },
      { title: "Happier Tenants", body: "Maintenance requests are acknowledged and routed immediately." },
      { title: "Complete Files", body: "Deal documents are chased automatically until every box is ticked." },
      { title: "Consistent Answers", body: "Every listing question is answered from the same data." },
    ],
    faq: [
      { q: "Which portals and CRMs can it connect to?", a: "We connect to CRMs and listing systems through their APIs, and to portal inquiries through email or webhooks. The exact list is confirmed in discovery." },
      { q: "Will it book viewings without an agent?", a: "It offers available slots and holds them, but an agent confirms each viewing. You can change that rule per branch if you prefer." },
      { q: "Can it answer questions about any property?", a: "It answers from the listing data you give it. If a detail is not in the data, it says so and passes the question to the agent." },
      { q: "Does it work on WhatsApp?", a: "Yes. We build assistants for website chat, SMS, WhatsApp and voice, and keep one conversation history across them." },
      { q: "How fast can we start?", a: "A lead response pilot for one branch usually goes live within four to six weeks." },
    ],
    photoQueries: { work: "real estate agent house keys modern home", people: "property viewing couple apartment" },
  },

  sports: {
    introTitle: ["AI Sports Software Development That", "Elevates Performance and Fan Engagement"],
    introBody: [
      "We build AI-powered software for clubs, leagues, venues and academies: fan assistants, performance dashboards, ticketing support and the data layer underneath. Systems replace the spreadsheets and inboxes that leave coaching staff guessing and fans waiting.",
      "On match days that means fans get answers on gates, parking and bag policy in seconds. In the week it means coaches see load and availability in one place. Athlete data privacy and access control are designed in from the first session.",
    ],
    stats: [
      { value: "Match day", label: "Peak-ready support", note: "Built for the minutes before kick-off" },
      { value: "1 view", label: "Squad data target", note: "Load, wellness and availability together" },
      { value: "Sourced", label: "Every fan answer", note: "Answers cite your published guides" },
    ],
    problems: [
      { title: "Performance data nobody reads", body: "GPS, wellness questionnaires and video arrive in different exports. We build the ingestion layer and one screen on top, so a coach sees load and readiness before training starts." },
      { title: "Match-day questions swamp staff", body: "Gates, parking, bag policy and accessibility questions spike before every fixture. A fan assistant answers from your published guides and escalates anything unusual." },
      { title: "Video reviewed once, then lost", body: "Clips are watched and forgotten. Tagging and search make every moment findable by player, phase or event." },
      { title: "Fans who show up twice a season", body: "Generic emails do not bring people back. Personalised content and offers built on first-party data keep supporters engaged between fixtures." },
      { title: "Admin buries academies and clubs", body: "Registrations, payments and parent messages run through inboxes. One platform handles them, so volunteers stop running a club from a spreadsheet." },
    ],
    solutions: [
      { title: "Match-Day Fan Assistant", body: "Answers questions about gates, parking, tickets and bag policy from your venue guides, across web, app and WhatsApp." },
      { title: "Performance & Load Dashboard", body: "Brings GPS, wellness and training data into one view of load, readiness and availability for coaching and medical staff." },
      { title: "Video Tagging & Search", body: "Tags footage by player, phase and event so analysts find any moment in seconds instead of scrubbing." },
      { title: "Ticketing & Venue Support", body: "Handles ticket transfers, refunds and accessibility requests and routes exceptions to the box office." },
      { title: "Fan Engagement Platform", body: "Personalised updates, predictions and offers built on first-party data, with consent managed properly." },
      { title: "Club & Academy Management", body: "Registrations, subscriptions, scheduling and parent communication in one place, with role-based access." },
    ],
    audiences: ["Coaches & Analysts", "Athletes", "Teams & Clubs", "Venues & Stadiums", "Leagues & Federations", "Trainers & Physiotherapists"],
    benefits: [
      { title: "Elevate Athlete Performance", body: "Training decisions rest on measured load and recovery rather than guesswork." },
      { title: "Calmer Match Days", body: "Fans get instant answers, so staff handle the problems only people can solve." },
      { title: "Deepen Fan Engagement", body: "Personalised updates keep supporters involved between fixtures." },
      { title: "Integrate What You Run", body: "Wearables, ticketing and CRM feed one model instead of another login." },
      { title: "Grow Revenue", body: "Better targeting and smoother ticketing turn attention into sales." },
      { title: "Protect Athlete Data", body: "Biometric and minors' data are handled with consent, retention and access rules." },
    ],
    faq: [
      { q: "What types of sports software do you build?", a: "Fan and match-day assistants, performance and load dashboards, video tagging and search, ticketing support, fan engagement platforms and club or academy management systems." },
      { q: "Can you work with our GPS, video and ticketing vendors?", a: "Usually yes. We integrate through vendor APIs and exports and build a data layer that survives the next vendor change." },
      { q: "How do you handle athlete data privacy?", a: "Biometric, medical and minors' data get consent, retention and access rules designed in from the first architecture session, with role-based access for every user." },
      { q: "Will the fan assistant make things up?", a: "It answers only from the guides and pages you publish, links the source, and hands anything it cannot answer to your staff." },
      { q: "How long does a sports platform take to build?", a: "A focused pilot, such as a match-day assistant, takes four to eight weeks. Larger platforms are built in phases timed around your season." },
    ],
    photoQueries: { work: "athlete training sports performance analytics", people: "football stadium fans match day" },
  },

  transportation: {
    introTitle: ["Logistics AI Development That", "Keeps Every Shipment Moving"],
    introBody: [
      "We build AI for carriers, freight forwarders and fleet operators: shipment status assistants, exception alerts, dispatch support and document automation. Customers get clear answers and dispatch hears about delays before they turn into complaints.",
      "Systems connect to your TMS, telematics and carrier feeds, so every answer reflects live data. Drivers and dispatchers keep control of decisions; the software handles lookups, updates and paperwork.",
    ],
    stats: [
      { value: "Real-time", label: "Status visibility", note: "Answers come from live tracking data" },
      { value: "Auto", label: "Delay escalation", note: "Exceptions reach dispatch immediately" },
      { value: "24/7", label: "Customer updates", note: "By voice, chat and email" },
    ],
    problems: [
      { title: "Where-is-my-shipment calls all day", body: "Status calls tie up customer service. An assistant looks up live tracking and answers by voice or chat in seconds." },
      { title: "Delays found after the customer calls", body: "Exceptions surface too late. Monitoring flags late pickups and missed windows and alerts dispatch first." },
      { title: "Proof-of-delivery paperwork piles up", body: "PODs, bills of lading and invoices are keyed by hand. Document extraction reads them and fills your systems." },
      { title: "Dispatch juggles too many screens", body: "Load boards, telematics and email each tell part of the story. One operations view brings them together." },
      { title: "Drivers call in for simple answers", body: "Addresses, access codes and delivery notes sit with the office. A driver assistant answers on the road, hands-free." },
    ],
    solutions: [
      { title: "Shipment Status Assistant", body: "Answers tracking questions by voice, chat and email from live TMS and carrier data." },
      { title: "Exception & Delay Alerts", body: "Watches every load for late pickups and missed windows and alerts dispatch with suggested next steps." },
      { title: "Logistics Document Processing", body: "Extracts data from PODs, bills of lading and invoices and matches it to the right shipment." },
      { title: "Dispatch Operations View", body: "One screen for loads, vehicles and exceptions, built on your existing systems." },
      { title: "Driver Voice Assistant", body: "Hands-free answers for addresses, delivery notes and next stops, with check-ins logged automatically." },
      { title: "Proactive Customer Updates", body: "Sends clear ETA and delay messages automatically, so customers hear first from you." },
    ],
    audiences: ["Freight Forwarders", "Fleet Operators", "Last-Mile Carriers", "Warehouse Teams", "Dispatchers", "3PL Providers"],
    benefits: [
      { title: "Fewer Status Calls", body: "Customers get tracking answers without waiting for an agent." },
      { title: "Earlier Exceptions", body: "Dispatch sees delays before customers report them." },
      { title: "Less Data Entry", body: "Delivery documents fill your systems without retyping." },
      { title: "One Operations View", body: "Dispatch stops switching between screens to understand a load." },
      { title: "Safer Driving", body: "Drivers get answers hands-free instead of calling the office." },
      { title: "Clearer Communication", body: "Proactive updates build trust with every shipment." },
    ],
    faq: [
      { q: "Can it connect to our TMS and telematics?", a: "We integrate with transport management, telematics and carrier systems through APIs, EDI or exports, confirmed in discovery." },
      { q: "Does the assistant work by phone?", a: "Yes. We build voice agents that answer tracking calls, as well as chat and email assistants that share the same data." },
      { q: "How are delays detected?", a: "We compare live positions and milestones against planned windows and your own rules, then alert dispatch when a threshold is crossed." },
      { q: "Can it read handwritten PODs?", a: "Often, but accuracy varies with quality. We measure it on your own documents and keep a person reviewing low-confidence fields." },
      { q: "What is a sensible first project?", a: "A shipment status assistant or delay alerts for one lane or customer group, live in four to eight weeks." },
    ],
    photoQueries: { work: "logistics warehouse trucks shipping containers", people: "truck driver dispatcher warehouse worker" },
  },

  "travel-tourism": {
    introTitle: ["Travel AI Development That", "Turns Inquiries Into Ready-to-Quote Trips"],
    introBody: [
      "We build booking assistants, itinerary tools and guest support for tour operators, agencies and travel brands. Travellers get quick, friendly answers at any hour, and your agents get tidy briefs instead of half-finished emails.",
      "Assistants answer from your products, policies and availability, collect what an agent needs to quote, and hand over with the whole conversation. Agents stay in charge of pricing and promises.",
    ],
    stats: [
      { value: "24/7", label: "Trip inquiries", note: "Across time zones and channels" },
      { value: "1 brief", label: "Per request", note: "Dates, party, budget and preferences" },
      { value: "Agent", label: "Quote ownership", note: "Agents set every price" },
    ],
    problems: [
      { title: "Inquiries arrive in every time zone", body: "Travellers ask when your office is closed. An assistant replies instantly and captures dates, party size and preferences." },
      { title: "Half-complete briefs slow quoting", body: "Agents email back and forth for missing details. Guided capture collects everything a quote needs in one go." },
      { title: "Policy questions repeat endlessly", body: "Baggage, visas, cancellations: the same questions daily. Answers come from your approved policies, with sources." },
      { title: "Itineraries rebuilt from scratch", body: "Every trip starts from a blank page. Draft itineraries assemble from your product catalogue for an agent to refine." },
      { title: "Disruptions overwhelm support", body: "A delay or strike floods the inbox. Proactive messages and self-service changes absorb the first wave." },
    ],
    solutions: [
      { title: "Trip Request Assistant", body: "Captures dates, party size, budget and interests across web, WhatsApp and email, and hands agents a tidy brief." },
      { title: "Itinerary Draft Builder", body: "Assembles draft itineraries from your catalogue and availability for an agent to edit and price." },
      { title: "Travel Policy Assistant", body: "Answers baggage, visa guidance links and cancellation questions from approved documents, with sources." },
      { title: "Booking Change Self-Service", body: "Lets travellers request date changes and add-ons within your rules, with exceptions routed to agents." },
      { title: "Disruption Messaging", body: "Sends clear, proactive updates when plans change and collects traveller preferences for rebooking." },
      { title: "Guest Experience Concierge", body: "Answers in-trip questions about transfers, tours and timings from the itinerary itself." },
    ],
    audiences: ["Tour Operators", "Travel Agencies", "Destination Management", "Hotels & Resorts", "Adventure Travel Brands", "Corporate Travel Teams"],
    benefits: [
      { title: "More Inquiries Captured", body: "Travellers get a reply at any hour, so fewer drift to a competitor." },
      { title: "Faster Quotes", body: "Agents receive complete briefs and draft itineraries to start from." },
      { title: "Consistent Policy Answers", body: "Every traveller hears the same, approved answer." },
      { title: "Calmer Disruptions", body: "Proactive updates take pressure off support when plans change." },
      { title: "Better Guest Experience", body: "Help is available throughout the trip, not just before it." },
      { title: "Agents Stay in Control", body: "Pricing and promises remain human decisions." },
    ],
    faq: [
      { q: "Can it check live availability?", a: "Yes, where your booking or inventory system offers an API. Otherwise it collects requirements and an agent confirms availability." },
      { q: "Will it quote prices?", a: "By default no. It gathers what an agent needs to quote. If you have fixed-price products, it can show published prices." },
      { q: "Which languages does it support?", a: "Modern models handle most major languages. We test the ones your travellers use before launch." },
      { q: "Can it work on WhatsApp?", a: "Yes. We build for website chat, WhatsApp, email and voice, sharing one conversation history." },
      { q: "How quickly can we pilot?", a: "A trip request assistant for one market or brand usually goes live within four to six weeks." },
    ],
    photoQueries: { work: "travel planning map laptop airport", people: "tourists travellers hotel lobby guide" },
  },

  retail: {
    introTitle: ["Retail AI Development That", "Converts and Supports at Scale"],
    introBody: [
      "We build shopping assistants, order support, catalogue tools and operations automation for retailers and e-commerce brands. Customers get instant answers and your team gets fewer repetitive tickets.",
      "Assistants answer from your catalogue, policies and order data, then escalate edge cases with the full conversation. The same brand voice holds across web, social and messaging.",
    ],
    stats: [
      { value: "24/7", label: "Support coverage", note: "Across web, social and messaging" },
      { value: "Fast", label: "Order status", note: "Answered from live order data" },
      { value: "Seamless", label: "Human escalation", note: "Agents see the whole conversation" },
    ],
    problems: [
      { title: "Where-is-my-order tickets everywhere", body: "Order status questions dominate the inbox. An assistant answers from live order and carrier data in seconds." },
      { title: "Returns handled by email ping-pong", body: "Returns take five messages to arrange. Self-service returns within your rules finish in one conversation." },
      { title: "Shoppers leave with unanswered questions", body: "Sizing, compatibility and stock questions go unanswered on product pages. A shopping assistant answers from your catalogue." },
      { title: "Catalogue content written one by one", body: "Product descriptions and attributes take weeks. Draft content generates from supplier data for your team to approve." },
      { title: "Stock and channels drift apart", body: "Inventory is out of sync across stores and marketplaces. Automation keeps counts and prices aligned." },
    ],
    solutions: [
      { title: "Order & Returns Assistant", body: "Handles order status, returns and exchanges within your policies and hands exceptions to agents." },
      { title: "AI Shopping Assistant", body: "Answers product, sizing and compatibility questions from your catalogue and recommends alternatives in stock." },
      { title: "Catalogue Content Generation", body: "Drafts descriptions, attributes and alt text from supplier data for your team to review." },
      { title: "Inventory & Channel Sync", body: "Keeps stock and pricing aligned across stores, web and marketplaces, with alerts on mismatches." },
      { title: "Support Triage & Routing", body: "Classifies every ticket, drafts a reply and routes it to the right team with context." },
      { title: "Customer Insight Reports", body: "Summarises what customers ask, praise and complain about, every week." },
    ],
    audiences: ["E-commerce Brands", "Multi-Store Retailers", "Marketplace Sellers", "D2C Startups", "Customer Support Teams", "Merchandising Teams"],
    benefits: [
      { title: "Fewer Repetitive Tickets", body: "Status and returns questions resolve without an agent." },
      { title: "Higher Conversion", body: "Shoppers get answers on the product page instead of leaving." },
      { title: "Faster Catalogue Launches", body: "Draft content shortens the path from supplier sheet to live listing." },
      { title: "Accurate Stock", body: "Channels stay in sync, so you stop selling what you do not have." },
      { title: "Happier Agents", body: "Your team handles the conversations that need people." },
      { title: "Clear Customer Insight", body: "Weekly summaries show what customers actually ask about." },
    ],
    faq: [
      { q: "Which platforms do you integrate with?", a: "Shopify, WooCommerce, headless commerce APIs, helpdesks and marketplaces, among others. We confirm your stack in discovery." },
      { q: "Can the assistant process returns?", a: "Yes, within rules you set. Anything outside policy goes to an agent with the conversation attached." },
      { q: "Will it recommend products we do not stock?", a: "No. Recommendations come only from your catalogue and live inventory." },
      { q: "Does it match our brand voice?", a: "We write and test tone guidelines with you, and review real conversations before launch." },
      { q: "What is a good first project?", a: "Order status and returns automation is usually live within four to six weeks and shows impact quickly." },
    ],
    photoQueries: { work: "retail store shopping ecommerce packages", people: "shop assistant customer store checkout" },
  },

  finance: {
    introTitle: ["Financial AI Development That", "Streamlines Onboarding and Compliance"],
    introBody: [
      "We build onboarding automation, document intelligence and client assistants for financial firms. They chase missing documents, answer process questions from approved sources and give advisors clean, complete files.",
      "Nothing we build gives financial advice. Sensitive cases go to people with full context and an audit trail, and every model choice is made with your compliance requirements in view.",
    ],
    stats: [
      { value: "60%", label: "Less document chasing", note: "Design target for automated reminders" },
      { value: "24/7", label: "Client queries", note: "Process questions answered any time" },
      { value: "Human", label: "Advisor oversight", note: "Decisions stay with qualified staff" },
    ],
    problems: [
      { title: "Onboarding stalls on missing documents", body: "Files wait weeks for one more statement. Automated requests and reminders chase each document until the file is complete." },
      { title: "Documents checked by hand", body: "Statements and IDs are read line by line. Extraction tools pull the fields for a person to verify." },
      { title: "Process questions interrupt advisors", body: "Clients ask how to do routine things. An assistant answers from approved process documents with sources." },
      { title: "Reconciliation eats month-end", body: "Matching transactions across systems takes days. Automated matching leaves people only the exceptions." },
      { title: "Audit trails pieced together later", body: "Reconstructing who did what is painful. Every automated step is logged as it happens." },
    ],
    solutions: [
      { title: "Client Onboarding Automation", body: "Requests, tracks and reminds for KYC documents and shows advisors a live checklist." },
      { title: "Financial Document Extraction", body: "Reads statements, IDs and invoices and extracts fields for a person to verify." },
      { title: "Client Knowledge Assistant", body: "Answers process and policy questions from approved sources, with links to each source." },
      { title: "Reconciliation Matching", body: "Matches transactions, invoices and ledgers automatically and surfaces only exceptions." },
      { title: "Advisor Handoff & Summaries", body: "Escalates sensitive requests with a clear summary, history and audit trail." },
      { title: "Compliance Monitoring Alerts", body: "Flags missing reviews, expiring documents and unusual activity for the right team." },
    ],
    audiences: ["Wealth Managers", "Accounting Firms", "Lenders", "Fintech Startups", "Payments Teams", "Finance Operations"],
    benefits: [
      { title: "Faster Onboarding", body: "Files complete sooner because chasing happens automatically." },
      { title: "Lower Operational Load", body: "Teams verify extracted data instead of typing it." },
      { title: "Consistent Answers", body: "Clients hear approved, sourced answers every time." },
      { title: "Shorter Month-End", body: "Automated matching leaves only real exceptions for people." },
      { title: "Audit Ready", body: "Every automated step is logged with time, input and output." },
      { title: "Advisors Stay in Control", body: "Advice and decisions remain with qualified staff." },
    ],
    faq: [
      { q: "Does the AI give financial advice?", a: "No. It handles process: documents, reminders, extraction and approved answers. Advice and decisions stay with your qualified staff." },
      { q: "How do you handle sensitive financial data?", a: "Encryption in transit and at rest, role-based access, private deployment options and model providers with zero data retention where required." },
      { q: "Can it integrate with our core systems?", a: "We integrate with CRMs, document stores and accounting platforms through APIs, confirmed in discovery." },
      { q: "How accurate is document extraction?", a: "We measure accuracy on your own document samples before launch and keep people verifying low-confidence fields." },
      { q: "What is a good pilot?", a: "Onboarding document chasing for one product line, typically live in six to eight weeks." },
    ],
    photoQueries: { work: "finance office charts laptop banking", people: "financial advisor client meeting" },
  },

  insurance: {
    introTitle: ["Insurance AI Development That", "Speeds Claims Without Losing Judgement"],
    introBody: [
      "We build claims intake, policy assistants and document automation for insurers, brokers and MGAs. First notice of loss is captured cleanly, coverage questions are answered from approved wording, and licensed staff keep every decision.",
      "Every output is traceable to its source document, and complex or sensitive cases go to people immediately with the conversation attached.",
    ],
    stats: [
      { value: "Fast", label: "FNOL intake", note: "Structured capture by voice or chat" },
      { value: "24/7", label: "Policy support", note: "Answered from approved documents" },
      { value: "Licensed", label: "Decisions", note: "Agents handle every coverage call" },
    ],
    problems: [
      { title: "Claims start with incomplete details", body: "First notice of loss arrives missing key facts. Guided intake collects everything an adjuster needs on the first contact." },
      { title: "Coverage questions clog call centres", body: "Policyholders call to ask what is covered. Answers come from their own policy wording, with the clause cited." },
      { title: "Documents keyed by hand", body: "Estimates, reports and forms are retyped. Extraction fills your claims system for review." },
      { title: "Brokers wait on quotes", body: "Submissions sit in inboxes. Intake automation structures them and routes to the right underwriter." },
      { title: "Renewals handled reactively", body: "Renewals get attention late. Automated reminders and pre-filled forms start the conversation early." },
    ],
    solutions: [
      { title: "Claims Intake Agent", body: "Captures FNOL by voice or chat, collects photos and documents, and opens a structured claim for an adjuster." },
      { title: "Policy Q&A Assistant", body: "Answers coverage questions from the policyholder's own documents, citing the clause, and escalates judgement calls." },
      { title: "Claims Document Processing", body: "Extracts data from estimates, reports and forms into your claims system for review." },
      { title: "Submission Intake for Underwriting", body: "Structures broker submissions and routes each to the right underwriter with a summary." },
      { title: "Renewal Automation", body: "Sends timely reminders and pre-filled renewal forms, and flags at-risk customers." },
      { title: "Agent Assist Summaries", body: "Summarises calls and claim history so licensed agents start every conversation informed." },
    ],
    audiences: ["Insurers", "Brokers", "MGAs", "Claims Teams", "Underwriters", "Customer Service Centres"],
    benefits: [
      { title: "Quicker Claim Triage", body: "Adjusters start with complete, structured information." },
      { title: "Lower Call Volume", body: "Routine coverage questions are answered from the policy itself." },
      { title: "Less Data Entry", body: "Documents populate the claims system for review." },
      { title: "Faster Submissions", body: "Underwriters receive organised submissions, not raw emails." },
      { title: "Better Retention", body: "Renewals start early with less friction." },
      { title: "Traceable Answers", body: "Every response points back to its source document." },
    ],
    faq: [
      { q: "Does it make coverage decisions?", a: "No. It answers from approved wording and collects information. Licensed staff make every coverage and claims decision." },
      { q: "Can it work with our claims platform?", a: "We integrate with claims and policy administration systems through APIs or integration layers, scoped in discovery." },
      { q: "Can policyholders report claims by phone?", a: "Yes. We build voice agents for FNOL alongside chat and web forms, all writing to the same claim record." },
      { q: "How is sensitive data protected?", a: "Encryption, role-based access, audit logs and region-appropriate data handling, agreed before any build starts." },
      { q: "What is a sensible pilot?", a: "FNOL intake for one product line, live in six to eight weeks." },
    ],
    photoQueries: { work: "insurance claim documents car accident paperwork", people: "insurance agent customer service call center" },
  },

  education: {
    introTitle: ["Education AI Development That", "Answers Students From Approved Sources"],
    introBody: [
      "We build enrolment assistants, learning tools and admin automation for schools, colleges, universities and training providers. Prospective students get accurate answers instantly, and staff stop answering the same question all term.",
      "Every answer comes from your approved course documents with a link to the source. Student data is handled with consent and access rules agreed up front.",
    ],
    stats: [
      { value: "24/7", label: "Enrolment answers", note: "Including evenings and weekends" },
      { value: "Sourced", label: "Every answer", note: "Linked to the course document" },
      { value: "Staff", label: "Final decisions", note: "Admissions decisions stay human" },
    ],
    problems: [
      { title: "Admissions inboxes overflow each intake", body: "The same questions on fees, deadlines and entry requirements flood in. An assistant answers from your published guides." },
      { title: "Course information scattered", body: "Details live across PDFs and pages. Unified search finds the right answer and links the source." },
      { title: "Applications chased by hand", body: "Missing documents delay decisions. Automated reminders track every application to completion." },
      { title: "Teachers buried in admin", body: "Marking rubrics, feedback and reports take evenings. AI drafts help, with the teacher deciding." },
      { title: "Learners need help after hours", body: "Questions arise when staff are offline. A study assistant grounded in course material helps around the clock." },
    ],
    solutions: [
      { title: "Enrolment Question Assistant", body: "Answers programme, fee and admissions questions from approved documents with source links." },
      { title: "Application Tracking Automation", body: "Requests missing documents, sends reminders and keeps admissions staff updated." },
      { title: "Course-Grounded Study Assistant", body: "Helps learners with questions about course material, citing the exact lesson or reading." },
      { title: "Feedback & Report Drafts", body: "Drafts feedback and reports from rubrics and notes for teachers to edit and approve." },
      { title: "Learning Platform Integration", body: "Connects assistants and automations to your LMS and student systems." },
      { title: "Student Support Triage", body: "Routes wellbeing, finance and IT requests to the right team with context." },
    ],
    audiences: ["Schools", "Colleges & Universities", "Training Providers", "Admissions Teams", "EdTech Startups", "Corporate Learning Teams"],
    benefits: [
      { title: "Lighter Admissions Load", body: "Routine questions resolve without staff time." },
      { title: "Accurate Answers", body: "Every response is grounded in your approved documents." },
      { title: "Complete Applications", body: "Automated chasing gets files ready for decisions sooner." },
      { title: "More Teaching Time", body: "Draft feedback frees evenings for actual teaching." },
      { title: "Always-On Learning Help", body: "Learners get support whenever they study." },
      { title: "Responsible Data Use", body: "Consent and access rules are designed in." },
    ],
    faq: [
      { q: "Will the assistant make up course details?", a: "No. It answers only from the documents you approve, links the source, and hands unknowns to staff." },
      { q: "Can it integrate with our LMS?", a: "We integrate with common learning and student information systems through their APIs, confirmed in discovery." },
      { q: "Does it help students cheat?", a: "Study assistants are configured to explain and guide from course material, not complete assessed work, and you set the rules." },
      { q: "How is student data protected?", a: "We collect the minimum, keep access role-based and agree retention and consent with you before launch." },
      { q: "What is a good first project?", a: "An enrolment question assistant for one intake, typically live in four to six weeks." },
    ],
    photoQueries: { work: "students laptop classroom online learning", people: "university campus students teacher" },
  },

  manufacturing: {
    introTitle: ["Manufacturing AI Development That", "Turns Floor Reports Into Action"],
    introBody: [
      "We build maintenance intake, quality tools and operations automation for manufacturers. Reports from the floor become structured tickets, parts are looked up automatically, and supervisors see issues before they stop a line.",
      "Systems connect to your ERP, CMMS and catalogues and work around shift patterns. Engineers keep decisions; the software handles capture, lookup and paperwork.",
    ],
    stats: [
      { value: "Structured", label: "Maintenance tickets", note: "From voice note or form" },
      { value: "Instant", label: "Part lookup", note: "From your own catalogue" },
      { value: "Engineer", label: "Final call", note: "People approve every work order" },
    ],
    problems: [
      { title: "Breakdowns reported by shouting", body: "Issues are passed verbally and lost between shifts. Voice-note intake turns reports into structured maintenance tickets." },
      { title: "Part numbers hunted in binders", body: "Finding the right part takes time. Lookup from your catalogue returns part numbers and stock instantly." },
      { title: "Quality data reviewed too late", body: "Defects show up after a batch ships. Automated checks flag trends while there is time to act." },
      { title: "SOPs nobody can find", body: "Procedures live in folders. A floor assistant answers from current SOPs, with the document linked." },
      { title: "Reports compiled by hand each week", body: "Supervisors build reports from spreadsheets. Automated summaries arrive ready to review." },
    ],
    solutions: [
      { title: "Maintenance Request Intake", body: "Turns voice notes and forms into structured CMMS tickets with location, asset and priority." },
      { title: "Parts & Catalogue Lookup", body: "Finds part numbers, compatibility and stock from your catalogue and ERP." },
      { title: "SOP & Safety Assistant", body: "Answers procedure and safety questions from current documents on the floor." },
      { title: "Quality Trend Alerts", body: "Watches inspection data and flags drift before it becomes a defect." },
      { title: "Production Reporting Automation", body: "Compiles shift and weekly reports from your systems for supervisors to review." },
      { title: "Supplier Document Processing", body: "Extracts data from certificates, delivery notes and invoices into your ERP." },
    ],
    audiences: ["Plant Managers", "Maintenance Teams", "Quality Engineers", "Operations Leaders", "Supply Chain Teams", "Shift Supervisors"],
    benefits: [
      { title: "Faster Repairs", body: "Tickets arrive complete, so technicians start sooner." },
      { title: "Less Downtime", body: "Issues are captured and routed before they stop a line." },
      { title: "Earlier Quality Signals", body: "Trends are flagged while batches can still be saved." },
      { title: "Findable Knowledge", body: "Current SOPs are one question away on the floor." },
      { title: "Lighter Reporting", body: "Reports compile themselves for review." },
      { title: "Cleaner ERP Data", body: "Supplier documents enter systems without retyping." },
    ],
    faq: [
      { q: "Can it connect to our ERP and CMMS?", a: "We integrate with common ERP and maintenance systems through APIs, databases or integration middleware, scoped in discovery." },
      { q: "Does it work in noisy environments?", a: "Voice intake is tested in your conditions; forms and tablet input are always available as a fallback." },
      { q: "Can it run on-premise?", a: "Yes. Where data must stay on site, we deploy within your infrastructure and use models that can run locally." },
      { q: "Who approves work orders?", a: "Your engineers. The system drafts and routes tickets; people approve and assign them." },
      { q: "What is a good first project?", a: "Maintenance request intake for one line or site, typically live in six to eight weeks." },
    ],
    photoQueries: { work: "factory production line industrial machinery", people: "factory engineer worker safety helmet" },
  },

  hospitality: {
    introTitle: ["Hospitality AI Development That", "Gives Every Guest a Fast Answer"],
    introBody: [
      "We build reservation assistants, guest request routing and operations automation for hotels, resorts, restaurants and venues. Guests get answers in seconds, and requests reach the right team without a phone tag.",
      "Assistants answer from your property information and booking system, and hand anything special to staff. Your brand voice stays consistent across every channel.",
    ],
    stats: [
      { value: "24/7", label: "Guest support", note: "Every channel, every time zone" },
      { value: "Routed", label: "In-stay requests", note: "Straight to housekeeping or maintenance" },
      { value: "Staff", label: "Special requests", note: "People handle anything unusual" },
    ],
    problems: [
      { title: "Reservation calls missed at peak", body: "The phone rings during check-in rush. A voice assistant handles availability and booking questions without hold music." },
      { title: "Guest requests lost in transit", body: "Requests pass through reception by phone. Digital requests route straight to the right team and are tracked to done." },
      { title: "Same questions every stay", body: "Wi-Fi, breakfast hours, parking. An assistant answers from property information instantly." },
      { title: "Reviews answered weeks late", body: "Online reviews pile up. Draft replies arrive daily for a manager to approve." },
      { title: "Upsells left on the table", body: "Guests never hear about upgrades or experiences. Timely, personal offers reach them at the right moment." },
    ],
    solutions: [
      { title: "Reservation Voice Agent", body: "Answers availability and booking calls, takes reservations and confirms by message." },
      { title: "Guest Request Router", body: "Captures in-stay requests by chat or QR and routes them to housekeeping, maintenance or concierge." },
      { title: "Property Concierge Assistant", body: "Answers questions about amenities, dining and local tips from your property information." },
      { title: "Review Response Drafts", body: "Drafts personalised replies to online reviews for a manager to edit and post." },
      { title: "Pre-Arrival Personalisation", body: "Collects preferences and offers upgrades or experiences before guests arrive." },
      { title: "Operations Insight Dashboard", body: "Shows request volumes, response times and guest themes across properties." },
    ],
    audiences: ["Hotels & Resorts", "Restaurant Groups", "Event Venues", "Serviced Apartments", "Guest Experience Teams", "Revenue Managers"],
    benefits: [
      { title: "Fewer Missed Bookings", body: "Calls are answered even at peak times." },
      { title: "Faster Service", body: "Requests reach the right team immediately and are tracked." },
      { title: "Lighter Front Desk", body: "Routine questions resolve without staff." },
      { title: "Timely Reviews", body: "Replies go out while the stay is still fresh." },
      { title: "More Ancillary Revenue", body: "Guests hear about upgrades when they are most likely to say yes." },
      { title: "Consistent Brand Voice", body: "Every channel sounds like your property." },
    ],
    faq: [
      { q: "Can it connect to our PMS?", a: "We integrate with property management and booking systems through APIs where available, confirmed in discovery." },
      { q: "Does it handle multiple languages?", a: "Yes. We test the languages your guests use before launch." },
      { q: "Can guests request things by WhatsApp?", a: "Yes. We support WhatsApp, SMS, web chat, QR codes and voice." },
      { q: "Will reviews be posted automatically?", a: "No. Replies are drafted for a manager to edit and approve." },
      { q: "How fast can we pilot?", a: "A guest request router or reservation agent for one property usually goes live in four to six weeks." },
    ],
    photoQueries: { work: "luxury hotel lobby reception interior", people: "hotel staff guest check in restaurant service" },
  },

  construction: {
    introTitle: ["Construction AI Development That", "Gets Site Updates to the Office"],
    introBody: [
      "We build site reporting, document automation and project assistants for contractors and construction firms. Crew updates by voice note or form become one daily report, and project leads see progress without chasing.",
      "Systems connect to your project management tools and work offline-first where signal is poor. Site managers keep decisions; the software handles capture and compilation.",
    ],
    stats: [
      { value: "Daily", label: "Site report", note: "Compiled automatically for the lead" },
      { value: "Voice", label: "Crew updates", note: "Hands-free from site" },
      { value: "Lead", label: "Sign-off", note: "Project leads approve every report" },
    ],
    problems: [
      { title: "Site updates arrive in five apps", body: "Updates come by text, call and photo. Collection by voice note or form compiles them into one daily report." },
      { title: "RFIs and submittals stall", body: "Requests wait in inboxes. Tracking and reminders keep them moving to answer." },
      { title: "Specs searched page by page", body: "Finding a spec clause takes ages. Search across drawings and specs returns the passage and page." },
      { title: "Safety paperwork done late", body: "Toolbox talks and inspections are written after the fact. Guided capture records them on site." },
      { title: "Subcontractor invoices keyed by hand", body: "Invoices and timesheets are retyped. Extraction fills your systems for approval." },
    ],
    solutions: [
      { title: "Daily Site Report Builder", body: "Collects crew updates by voice note, photo or form and compiles one daily report for the project lead." },
      { title: "RFI & Submittal Tracker", body: "Logs, routes and chases RFIs and submittals with reminders and status views." },
      { title: "Project Document Search", body: "Searches specs, drawings and contracts and returns the passage with the page reference." },
      { title: "Site Safety Capture", body: "Guides toolbox talks, inspections and incident reports on site, with photos." },
      { title: "Invoice & Timesheet Processing", body: "Extracts data from subcontractor invoices and timesheets for approval." },
      { title: "Progress Dashboard", body: "Shows progress, issues and open items across projects in one view." },
    ],
    audiences: ["General Contractors", "Project Managers", "Site Supervisors", "Subcontractors", "Developers", "Safety Officers"],
    benefits: [
      { title: "Clear Daily Picture", body: "Leads see progress without phoning around." },
      { title: "Faster Answers", body: "RFIs and submittals stop stalling in inboxes." },
      { title: "Findable Specs", body: "The right clause is one search away." },
      { title: "Better Safety Records", body: "Inspections are recorded on site, not afterwards." },
      { title: "Less Admin", body: "Invoices and timesheets enter systems without retyping." },
      { title: "Portfolio Visibility", body: "Every project's status in one dashboard." },
    ],
    faq: [
      { q: "Does it work without signal?", a: "We design capture to work offline and sync when connectivity returns." },
      { q: "Can it integrate with our project tools?", a: "We integrate with common construction and project management platforms through APIs, scoped in discovery." },
      { q: "Can crews use voice notes?", a: "Yes. Voice notes are transcribed, structured and added to the daily report." },
      { q: "Who approves the reports?", a: "The project lead reviews and signs off every compiled report." },
      { q: "What is a good pilot?", a: "Daily site reports for one project, live in four to six weeks." },
    ],
    photoQueries: { work: "construction site building crane", people: "construction workers engineer site helmet" },
  },

  "professional-services": {
    introTitle: ["AI for Professional Services That", "Turns Onboarding Into a Process"],
    introBody: [
      "We build onboarding automation, knowledge tools and delivery assistants for agencies, consultancies and accounting practices. New clients move from signed to started without a dozen emails, and your team finds past work in seconds.",
      "Systems connect to your CRM, project and document tools, so setup happens where your team already works. People keep relationships and judgement; the software handles admin.",
    ],
    stats: [
      { value: "1 flow", label: "Client onboarding", note: "From signature to kickoff" },
      { value: "Searchable", label: "Past work", note: "Across documents and proposals" },
      { value: "Team", label: "Client decisions", note: "People own every relationship" },
    ],
    problems: [
      { title: "Onboarding is a dozen emails", body: "Welcome steps, kickoff details and access requests go back and forth. One automated flow handles them in order." },
      { title: "Proposals rewritten from scratch", body: "Good past proposals are hard to find. Search and draft tools reuse your best work." },
      { title: "Project setup copied by hand", body: "Records are created in four tools for every client. Automation sets them up at once." },
      { title: "Meeting notes never become tasks", body: "Actions get lost after calls. Summaries and tasks arrive in your project tool automatically." },
      { title: "Utilisation reported late", body: "Time and capacity data are pieced together monthly. Live reporting shows them weekly." },
    ],
    solutions: [
      { title: "Client Onboarding Automation", body: "Sends welcome steps, collects kickoff details and sets up project records across your tools." },
      { title: "Proposal Draft Assistant", body: "Drafts proposals from your past work and templates for a lead to refine." },
      { title: "Firm Knowledge Search", body: "Searches past deliverables, proposals and notes and links each source." },
      { title: "Meeting Summary & Task Sync", body: "Turns meeting transcripts into summaries and tasks in your project tool." },
      { title: "Capacity & Utilisation Reporting", body: "Combines time, project and CRM data into weekly utilisation views." },
      { title: "Client Portal Assistant", body: "Answers client questions about status and deliverables from your project records." },
    ],
    audiences: ["Agencies", "Consultancies", "Accounting Practices", "Architecture Studios", "Recruitment Firms", "Operations Leads"],
    benefits: [
      { title: "Faster Starts", body: "Clients go from signed to kickoff in one flow." },
      { title: "Better Proposals", body: "Your best past work becomes the starting point." },
      { title: "Less Setup Admin", body: "Records appear in every tool at once." },
      { title: "Actions Never Lost", body: "Meeting outcomes become tasks automatically." },
      { title: "Clear Capacity", body: "Utilisation is visible weekly, not monthly." },
      { title: "Responsive Service", body: "Clients get status answers without waiting." },
    ],
    faq: [
      { q: "Which tools can it connect to?", a: "Common CRMs, project management, document and accounting tools, through APIs or MCP integrations, confirmed in discovery." },
      { q: "Is our client data kept private?", a: "Yes. We deploy in infrastructure you approve and restrict model providers to ones that meet your data requirements." },
      { q: "Will proposals be sent automatically?", a: "No. Drafts are created for a lead to edit and send." },
      { q: "Can it summarise our calls?", a: "Yes, from your meeting platform's transcripts, with summaries and tasks posted where your team works." },
      { q: "What is a good first project?", a: "Client onboarding automation, typically live in four to six weeks." },
    ],
    photoQueries: { work: "consulting team workshop whiteboard office", people: "business professionals meeting agency" },
  },

  fashion: {
    introTitle: ["Fashion AI Development That", "Fits Every Shopper and Every Season"],
    introBody: [
      "We build styling assistants, size guidance, catalogue automation and demand tools for fashion brands and retailers. Shoppers find what fits, merchandisers launch faster, and support teams stop answering the same sizing question.",
      "Everything works from your own catalogue, size charts and policies. Recommendations come from stock you actually have, and your team approves every piece of generated content.",
    ],
    stats: [
      { value: "Fit", label: "Size guidance", note: "From your own size charts and returns data" },
      { value: "Faster", label: "Catalogue launches", note: "Draft copy and attributes per drop" },
      { value: "Stocked", label: "Every recommendation", note: "Only items available to buy" },
    ],
    problems: [
      { title: "Size questions drive returns", body: "Shoppers guess their size and send it back. Size guidance from your charts and fit notes helps them choose right first time." },
      { title: "Drops launch slowly", body: "Descriptions, attributes and alt text for each collection take weeks. Draft content from product data cuts that to days." },
      { title: "Shoppers cannot find the look", body: "Search misses intent like 'linen for a summer wedding'. A styling assistant understands the request and suggests outfits." },
      { title: "Stock in the wrong place", body: "Popular sizes sell out while others sit. Demand signals guide allocation and reorders." },
      { title: "Support answers the same questions", body: "Delivery, returns and care questions repeat. An assistant answers from your policies instantly." },
    ],
    solutions: [
      { title: "AI Styling Assistant", body: "Understands natural requests and suggests outfits and alternatives from in-stock items." },
      { title: "Size & Fit Guidance", body: "Recommends sizes from your size charts, fit notes and the shopper's preferences." },
      { title: "Collection Content Automation", body: "Drafts product copy, attributes and alt text for each drop for your team to approve." },
      { title: "Visual Search & Tagging", body: "Tags imagery by colour, pattern and silhouette so shoppers can search by look." },
      { title: "Demand & Allocation Signals", body: "Highlights sell-through by size and store to guide allocation and reorders." },
      { title: "Customer Care Assistant", body: "Handles delivery, returns and care questions and escalates exceptions with context." },
    ],
    audiences: ["Fashion Brands", "Boutiques", "Online Retailers", "Merchandisers", "E-commerce Teams", "Customer Care Teams"],
    benefits: [
      { title: "Fewer Returns", body: "Better size guidance means fewer wrong-size orders." },
      { title: "Faster Drops", body: "Content is drafted in days, not weeks." },
      { title: "Higher Conversion", body: "Shoppers find the look they came for." },
      { title: "Smarter Stock", body: "Allocation follows real demand by size and store." },
      { title: "Lighter Support Load", body: "Routine questions are answered instantly." },
      { title: "On-Brand Content", body: "Your team approves every word before it goes live." },
    ],
    faq: [
      { q: "How does size guidance work?", a: "It uses your size charts, garment measurements and fit notes, plus what the shopper tells it, to suggest a size. It never invents measurements." },
      { q: "Can it recommend items we do not stock?", a: "No. Recommendations come only from your live, in-stock catalogue." },
      { q: "Which e-commerce platforms do you support?", a: "Shopify, headless commerce APIs and custom storefronts, among others, confirmed in discovery." },
      { q: "Will generated product copy go live automatically?", a: "No. Drafts are reviewed and approved by your team before publishing." },
      { q: "What is a good first project?", a: "Size and fit guidance or collection content automation, usually live in four to six weeks." },
    ],
    photoQueries: { work: "fashion clothing rack boutique studio", people: "fashion model stylist shopping clothes" },
  },
};

/** The industry's playbook, or null when one has not been written yet. */
export function playbookFor(slug: string): Playbook | null {
  return playbooks[slug] ?? null;
}
