import type { IndustryPageContent } from "./types";

export const healthcare: IndustryPageContent = {
  slug: "healthcare",
  noun: "healthcare",
  heroEyebrow: "AI for healthcare operations",
  heroLead:
    "Voice and chat assistants that book, reschedule and route appointments around the clock, and hand every clinical question straight to your staff.",
  heroAlt: "A clinic reception desk",
  intro: {
    title: "Healthcare software that takes the admin off the front desk and",
    highlight: "keeps clinicians in charge",
    paragraphs: [
      "Clinics lose hours every day to calls about appointments, forms and directions. We build assistants that handle that admin across phone, chat and SMS: booking and rescheduling, intake forms, reminders and the questions your reception answers fifty times a week.",
      "Clinical judgement never moves to the machine. The assistant gives no medical advice, recognises when a request is clinical and passes it to a person with a clean summary. Every conversation is logged, and the system runs on infrastructure and terms your compliance team signs off.",
    ],
    alt: "A nurse working at a clinic reception computer",
  },
  impact: {
    title: "What a healthcare assistant is",
    highlight: "Built to Deliver",
    intro: "Targets we design and test against before launch, then measure against your own baseline during the pilot.",
    stats: [
      { value: "24/7", label: "Patient intake availability", note: "Booking and admin requests handled at any hour, by design." },
      { value: "< 30s", label: "Typical request routing", note: "Design target from first message to the right queue, measured in the pilot." },
      { value: 100, suffix: "%", label: "Clinical escalation to staff", note: "Every clinical question goes to a person. The assistant gives no medical advice." },
    ],
  },
  solutions: [
    {
      title: "Appointment scheduling and reminders",
      body: "Patients book, reschedule and cancel by phone, chat or text, straight into your practice-management calendar, and get reminders that cut no-shows.",
      points: [
        { title: "Smart booking", body: "Open slots offered by clinician and service" },
        { title: "Rescheduling", body: "Changes handled without a call back" },
        { title: "Reminders", body: "SMS and voice reminders before each visit" },
        { title: "Waitlist fill", body: "Cancelled slots offered to waiting patients" },
      ],
      alt: "A calendar and laptop used to book appointments",
    },
    {
      title: "Voice front desk",
      body: "A voice agent that answers the clinic line, understands why the patient is calling and routes it: booking, prescription admin, directions or a nurse callback.",
      points: [
        { title: "Call answering", body: "No queue at peak hours" },
        { title: "Intent routing", body: "Each call sent to the right team" },
        { title: "Warm handoff", body: "Transfers with a summary already written" },
        { title: "Call notes", body: "Every call logged against the patient record" },
      ],
      alt: "A nurse wearing a headset on a patient call",
    },
    {
      title: "Patient intake and records",
      body: "Intake forms completed conversationally before the visit, checked for gaps, and written to the right fields in your system, so the appointment starts on time.",
      points: [
        { title: "Digital intake", body: "Forms filled by chat before arrival" },
        { title: "Missing-data checks", body: "Gaps flagged before the visit" },
        { title: "Insurance capture", body: "Policy details collected and verified" },
        { title: "Record updates", body: "Written to your system, not a spreadsheet" },
      ],
      alt: "A doctor reviewing patient records on a tablet",
    },
    {
      title: "Admin answers from approved sources",
      body: "Opening hours, preparation instructions, parking, billing questions: answered from documents your practice has approved, with the source linked.",
      points: [
        { title: "Approved answers only", body: "Drawn from your own documents" },
        { title: "Source links", body: "Every answer shows where it came from" },
        { title: "Multilingual", body: "Patients answered in their own language" },
        { title: "Clear limits", body: "Anything clinical goes to staff" },
      ],
      alt: "Hospital staff walking along a bright corridor",
    },
  ],
  builds: [
    { label: "Ops dashboard", title: "The front desk at a glance", body: "Bookings, cancellations, call volumes and escalations in one dashboard, with the assistant's notes beside anything that needs a person.", bullets: ["Live booking and call queue", "Escalations awaiting staff", "Daily summary for practice managers"], screen: "dashboard" },
    { label: "Integrations", title: "Connected to the systems you already run", body: "We integrate with your practice-management system, telephony and messaging through their APIs and webhooks, and log every call the assistant makes.", bullets: ["PMS and calendar sync", "Webhook delivery log", "Retries and failure alerts"], screen: "api" },
    { label: "Exception queue", title: "Every handoff matched to the right person", body: "Requests the assistant shouldn't finish are matched to the right team, with the patient's details and the reason already filled in.", bullets: ["Clinical requests flagged", "Owner assigned per request", "Nothing closed without review"], screen: "matching" },
    { label: "Content", title: "Patient guidance kept current", body: "Practice staff update preparation notes, FAQs and policies in a simple editor, and the assistant answers from the new version straight away.", bullets: ["Edit without a developer", "Approval before publishing", "Version history"], screen: "cms" },
  ],
  benefits: [
    { title: "Shorter phone queues", body: "Routine calls are answered at once, so staff phones are free for the patients who need a person." },
    { title: "Fewer no-shows", body: "Reminders and easy rescheduling fill slots that would otherwise sit empty." },
    { title: "Cleaner records", body: "Intake data arrives complete and in the right fields, not on a scanned form." },
    { title: "Safer handoffs", body: "Clinical questions reach staff with a summary, so nothing is lost or delayed." },
    { title: "Out-of-hours access", body: "Patients book and get admin answers at night and at weekends." },
    { title: "Lower admin cost", body: "Reception time moves from repetitive calls to care and coordination." },
  ],
  who: [
    { title: "Practice managers", body: "A front desk that keeps up at peak hours, and reports that show where time goes.", alt: "A clinic manager at a desk" },
    { title: "Nurses and reception teams", body: "Fewer repetitive calls and patients who arrive with their paperwork done.", alt: "A nurse smiling with a patient" },
    { title: "Healthcare leaders", body: "Access, wait times and staffing data across every site, reported weekly.", alt: "Healthcare executives in a meeting" },
  ],
  faqs: [
    { q: "Does the assistant give medical advice?", a: "No. It handles admin only. When a question is clinical it says so, and passes the request to your staff with a summary." },
    { q: "Can it work with our practice-management system?", a: "Usually, yes. We integrate through the system's API or an approved integration partner. If a system has no workable integration path we tell you during scoping, before any build." },
    { q: "How is patient data protected?", a: "Data stays in infrastructure and regions your compliance team approves, access is role-based and logged, and model providers are configured with their no-training options. We document which provider sees what." },
    { q: "What happens when the assistant isn't sure?", a: "It stops and hands over. Every flow has a refusal condition and an escalation route, and those are tested before launch." },
    { q: "How long does a first release take?", a: "A booking and rescheduling assistant on one channel typically takes six to eight weeks from the approved spec, including testing with your staff." },
  ],
  projects: ["customer-support-agent", "digital-fte-dashboard", "ksor-knowledge-system-of-record", "ai-chatbot-builder"],
  cta: { title: "Give your front desk its hours back", body: "Tell us which calls fill your reception's day. We'll come back with a written spec and a first release you can pilot on one site." },
};
