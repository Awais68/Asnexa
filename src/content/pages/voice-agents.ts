/**
 * AI Voice Agents service page content. Archetype A (shared carousel hero +
 * sticky scroll story), because the page's job is to explain one sequence in
 * order: what happens between a phone ringing and a person being handed a
 * call that actually needs them.
 *
 * House rules this file keeps to:
 *  - every figure carries a `note`, and anything we cannot independently
 *    verify is phrased as a target or an engagement term, never as a measured
 *    result ("targeted", "agreed per engagement", "by design")
 *  - no invented client, logo or named person appears anywhere
 *  - the worked examples are labelled as illustrative on the card itself
 */
import type {
  CaseSnapshot,
  Challenge,
  FaqEntry,
  Phase,
  Stat,
} from "@/content/ds/kit-types";
import type { AccordionItem } from "@/components/kit/Accordion";
import type { HeroContent } from "@/components/archetypes/types";
import { pageHeroes } from "../hero";

/* ──────────────────────────────── 1 · hero ──────────────────────────────── */

export const voiceHero: HeroContent = {
  eyebrow: "Applied AI · Voice",
  titleLines: ["Phone Agents That", "Finish the Call,"],
  accentLine: "Not Just Answer It.",
  lead:
    "We build voice agents that pick up on the first ring, understand a caller in their own words, do the thing they rang about — book, reschedule, check, capture — and hand the rest to a person with the context already attached. Every call is transcribed, every action is logged, and the boundary the agent will not cross is written down before it goes live.",
  primary: { label: "Scope a voice agent", href: "/contact" },
  secondary: { label: "How a call works", href: "#call-loop" },
  chips: ["Inbound and outbound", "Warm handoff with context", "Every call transcribed"],
  image: {
    photoKey: "voice-hero",
    alt: "A headset resting beside a laptop on the desk an inbound call arrives at",
  },
  media: pageHeroes.voiceAgents,
};

/** The sticky-story panels: the anatomy of one handled call. */
export const callAnatomy = [
  {
    title: "It Answers Before Anybody Is Queued",
    body:
      "The agent takes the call on the first ring, at 9am and at 2am, on the Monday after a bank holiday when sixty people ring at once. Nobody waits on hold to find out their appointment is on Thursday.",
  },
  {
    title: "It Works From How People Actually Speak",
    body:
      "Callers do not read from a menu. They say \"I need to move the thing on the 14th, it's under my wife's name.\" The agent handles interruptions, accents, background noise and someone changing their mind halfway through a sentence.",
  },
  {
    title: "It Does the Task, Not a Summary of the Task",
    body:
      "Looking up the booking is not the job; moving it is. The agent calls your scheduling, CRM or ticketing API through a scoped, typed interface and completes the change while the caller is still on the line.",
  },
  {
    title: "It Hands Over Properly, or Not at All",
    body:
      "When a call falls outside its boundary — a complaint, a clinical question, an angry caller, a payment dispute — it stops, says so, and transfers to a named queue with the transcript and the caller's record already on the screen.",
  },
];

/** The floated stat badge inside the sticky column (clip-path technique 1). */
export const callBadge: Stat = {
  value: 24,
  suffix: "/7",
  label: "Line answered",
  note:
    "A voice agent is the part of your operation that does not sleep, take a break or go off sick. What follows is how one call is handled from the first ring to the point a person picks it up — and where we deliberately stop the agent short.",
};

/* ─────────────────────────────── 2 · figures ────────────────────────────── */

export const voiceStats: Stat[] = [
  {
    value: 700,
    prefix: "<",
    suffix: "ms",
    label: "Turn latency, targeted",
    note:
      "Measured from the caller finishing a sentence to the agent starting its reply. Above roughly a second a call starts to feel broken, so this is the number we design the stack around and report on in the pilot.",
  },
  {
    value: 100,
    suffix: "%",
    label: "Calls transcribed and logged",
    note:
      "By design: every call produces a transcript, a list of the tools the agent called and the outcome it recorded. That record is what makes a voice deployment reviewable rather than a black box on your main number.",
  },
  {
    value: 6,
    suffix: "–10",
    label: "Weeks to a live pilot",
    note:
      "From a scoped first call type to an agent taking real traffic on a test number, with a shadow period before any volume moves. Longer where telephony migration or clinical sign-off is involved.",
  },
  {
    value: 4,
    label: "Human checkpoints, minimum",
    note:
      "Escalation triggers, the refusal list, the recording-consent script and the post-launch review cadence are each signed off by a named person on your side before the agent takes a real call.",
  },
];

/* ─────────────────────────────── 3 · marquee ────────────────────────────── */

/** The voice stack we actually build on. Chosen per project, not a badge wall. */
export const voicePlatforms = [
  "LiveKit Agents",
  "Twilio Voice",
  "Pipecat",
  "Deepgram",
  "Whisper",
  "ElevenLabs",
  "Cartesia",
  "Claude",
  "GPT Realtime",
  "Asterisk / FreeSWITCH",
  "SIP trunking",
  "Model Context Protocol",
];

/* ────────────────────────── 4 · what the phone costs ────────────────────── */

export const phoneProblems: Challenge[] = [
  {
    title: "The Queue Is the Product Experience",
    body:
      "Hold time is the first thing a caller learns about you. At peak it is not a staffing problem you can hire your way out of — the volume arrives in ninety-minute spikes, and the people you would hire for those spikes have nothing to do at 3pm on a Wednesday.",
    answer:
      "An agent absorbs the spike at the same quality as the trough, and the people you have stop spending their morning on calls that never needed them.",
  },
  {
    title: "IVR Menus Make Callers Lie",
    body:
      "\"Press 1 for bookings\" trains people to press whatever gets them to a human fastest. The routing data is then wrong, the call lands in the wrong queue, and someone transfers it while the caller explains themselves for the second time.",
    answer:
      "The agent asks an open question and routes on what the caller actually said, so the routing reflects the real reason for the call.",
  },
  {
    title: "Deflection Is Not Resolution",
    body:
      "A bot that reads out your opening hours and hangs up looks excellent in the dashboard and changes nothing on the floor. The call volume that matters is the volume that ends in a change to a record somewhere.",
    answer:
      "We scope agents around completed actions — booked, moved, cancelled, captured, verified — and report on those, not on calls contained.",
  },
  {
    title: "Nobody Will Put a Model on the Main Line Unaudited",
    body:
      "The blocker on most voice projects is not accuracy. It is that operations, legal and clinical governance cannot approve something that speaks to customers without a transcript, a recording-consent position and a hard list of things it will never say.",
    answer:
      "Those three artefacts are produced in the first fortnight, before the agent is wired to anything, so approval runs in parallel with the build.",
  },
];

/* ───────────────────────────── 5 · what we build ────────────────────────── */

export const voiceLayers: AccordionItem[] = [
  {
    title: "Inbound Call Handling",
    body:
      "The agent answers your main line, an overflow number or an after-hours route. It identifies the caller against your records where it can, establishes what they rang about in their own words, and either completes the task or routes the call with a written summary attached.",
    answer: "Best first deployment: one high-volume, low-risk call type on an overflow number.",
  },
  {
    title: "Appointment Booking and Rescheduling",
    body:
      "Live availability from your scheduling system, held while the caller decides, then written back with the confirmation read out loud and sent by SMS or email. Reschedules and cancellations run through the same flow, including the policy checks about notice periods.",
    answer: "Writes to the calendar system of record — no parallel booking spreadsheet.",
  },
  {
    title: "Outbound Reminders and Follow-Ups",
    body:
      "Confirmation, reminder and follow-up calls that handle an actual reply rather than reading a script into voicemail. The caller can confirm, move or cancel on the call, and the agent respects quiet hours, retry limits and do-not-call flags held in your CRM.",
    answer: "Consent, quiet hours and retry policy are configured per campaign, not hard-coded.",
  },
  {
    title: "Qualification and Intake",
    body:
      "Structured intake over the phone: the fields you actually need, asked conversationally, validated as they are captured, and written into the CRM as a typed record rather than a blob of notes. Spelling of names, postcodes and reference numbers is confirmed back.",
    answer: "Output is a typed record, with a confidence flag on anything it had to infer.",
  },
  {
    title: "Warm Transfer and Handoff",
    body:
      "When the agent reaches its boundary it transfers to the right queue with a whisper to the receiving person — who is calling, what they want, what has already been done — and pushes the transcript into the ticket so nobody asks the caller to start again.",
    answer: "The handoff carries the context. That is the difference between transfer and abandonment.",
  },
  {
    title: "Telephony and Channel Integration",
    body:
      "SIP trunking, Twilio, or your existing PBX. We work with the numbers you already own, keep your call recording and compliance routing in place, and can run the agent as an overflow branch so nothing about your main route changes on day one.",
    answer: "No number porting required to run a pilot.",
  },
  {
    title: "Transcription, QA and Evaluation",
    body:
      "Every call is transcribed and scored against a fixed test set before any change reaches production. Regressions in task completion, latency, interruption handling or escalation accuracy show up as a failed check, not as a complaint three weeks later.",
    answer: "A change that drops the evaluation score does not ship.",
  },
  {
    title: "Governance, Consent and Redaction",
    body:
      "Recording-consent wording agreed with your legal team, PII redaction in transcripts and logs, role-scoped access to recordings, retention periods written into the engagement, and an explicit refusal list the agent reads as a hard boundary.",
    answer: "Agreed in writing during design, confirmed before go-live.",
  },
];

/* ──────────────────────── 6 · the call loop (3D + GSAP) ─────────────────── */

export interface CallStage {
  key: string;
  step: string;
  title: string;
  lead: string;
  body: string;
  points: string[];
  /** The fake-but-plausible trace shown in the terminal panel. */
  trace: string[];
}

export const callStages: CallStage[] = [
  {
    key: "listen",
    step: "Stage 01",
    title: "Listen",
    lead: "Stream the Audio, Not the Silence",
    body:
      "Speech recognition runs on a live stream, so the agent is transcribing while the caller is still talking. Endpointing decides when a sentence has genuinely finished rather than cutting in on a pause for breath, and barge-in lets the caller interrupt the agent mid-sentence the way they would interrupt a person.",
    points: [
      "Streaming ASR with per-call vocabulary for names and product terms",
      "Endpointing tuned per call type, so thinking pauses are not treated as turns",
      "Barge-in: the agent stops talking the moment the caller starts",
      "Noise, accents and hands-free audio treated as the normal case",
    ],
    trace: [
      "call.inbound     from=+44••••••412  trunk=sip-eu-1",
      "asr.partial      \"hi i need to move my appointment\"",
      "asr.final        conf=0.96  endpoint=842ms",
    ],
  },
  {
    key: "understand",
    step: "Stage 02",
    title: "Understand",
    lead: "Decide the Next Move, in Writing",
    body:
      "The model works out what the caller wants, which record it belongs to and whether it is allowed to act. Everything it is unsure about becomes a clarifying question rather than an assumption — and anything on the refusal list stops the loop here and routes to a person.",
    points: [
      "Intent and entities resolved against your records, not guessed",
      "Caller identity confirmed to the standard your policy requires",
      "Ambiguity becomes a question; low confidence becomes an escalation",
      "The refusal list is checked before any tool is considered",
    ],
    trace: [
      "intent           appointment.reschedule  conf=0.93",
      "identify         match=booking_48201  verified=dob+postcode",
      "policy.check     notice_period=ok  refusal_list=clear",
    ],
  },
  {
    key: "act",
    step: "Stage 03",
    title: "Act",
    lead: "Call the Real System",
    body:
      "This is the part a deflection bot skips. The agent calls your scheduling, CRM or ticketing API through a typed, scoped interface — it can read and write exactly the fields it was granted and nothing else — and the change lands in your system of record while the caller is still on the line.",
    points: [
      "Typed tool interfaces over your existing APIs, scoped per agent",
      "Live availability held during the conversation, then committed",
      "Writes go to the system of record, never to a side database",
      "A failed tool call is spoken about honestly, not papered over",
    ],
    trace: [
      "tool.call        calendar.availability  window=2026-12-11..18",
      "tool.call        booking.reschedule     id=48201  slot=12-11T09:30",
      "tool.result      ok  confirmation=BK-48201-R2",
    ],
  },
  {
    key: "confirm",
    step: "Stage 04",
    title: "Confirm & Close",
    lead: "Say What Happened, Then Write It Down",
    body:
      "The agent reads the change back, sends the written confirmation, and closes the call with a record of what it did. Where it could not finish, it transfers with the transcript attached rather than ending the call on an apology. Either way the transcript, the tool calls and the outcome go into the log the same night.",
    points: [
      "Confirmation read back on the call and sent in writing",
      "Outcome recorded as a structured result, not free text",
      "Unfinished calls transfer with a whisper and the full transcript",
      "Transcript, tool calls and outcome land in the audit log",
    ],
    trace: [
      "speak            \"that's moved to Thursday the 11th at 9:30\"",
      "notify.sms       status=queued  template=booking_moved",
      "call.end         outcome=resolved  duration=71s  handoff=none",
    ],
  },
];

/* ───────────────────────────── 7 · call patterns ────────────────────────── */

export interface CallPattern {
  title: string;
  summary: string;
  body: string;
  bestFor: string;
  tags: string[];
}

export const callPatterns: CallPattern[] = [
  {
    title: "Deflect and Inform",
    summary: "Answer the question, end the call.",
    body:
      "The simplest useful agent: it answers from an approved source — opening hours, order status, a policy — and ends the call. No writes, no tools beyond a read. It is the fastest thing to get live and the right pattern only where answering genuinely is the whole job.",
    bestFor: "Status, hours, directions and policy questions at high volume",
    tags: ["Read-only", "Sub-minute", "Lowest risk"],
  },
  {
    title: "Task Completion",
    summary: "Do the thing the caller rang about.",
    body:
      "The agent is granted scoped write access to one system and completes a bounded task end to end: book, move, cancel, update an address, raise a ticket. This is where the measurable change on the floor comes from, and where the permission design actually matters.",
    bestFor: "Booking, rescheduling, cancellations, record updates",
    tags: ["Scoped writes", "System of record", "Confirmed back"],
  },
  {
    title: "Structured Intake",
    summary: "Capture a clean record over the phone.",
    body:
      "A conversational version of a form. The agent asks for the fields you need in an order that makes sense out loud, validates as it goes, confirms spellings and reference numbers, and produces a typed record with a confidence flag on anything inferred.",
    bestFor: "New enquiries, first notice of loss, service requests",
    tags: ["Typed output", "Validated", "Confidence flagged"],
  },
  {
    title: "Triage and Route",
    summary: "Work out who should take this.",
    body:
      "The agent establishes the real reason for the call, applies your urgency rules, and routes to the right queue with a summary attached. It replaces the IVR menu rather than sitting behind it, which is what stops the routing data being fiction.",
    bestFor: "Replacing a menu tree, mixed-intent main lines",
    tags: ["Replaces IVR", "Context attached", "Urgency rules"],
  },
  {
    title: "Outbound Campaign",
    summary: "Ring out, and handle the answer.",
    body:
      "Reminder, confirmation and follow-up calls that can take a reply. Quiet hours, retry limits, do-not-call flags and consent state come from your CRM, and a caller who says \"take me off this list\" is taken off it on the call, not in a weekly batch.",
    bestFor: "Appointment reminders, renewals, post-service follow-up",
    tags: ["Consent-aware", "Quiet hours", "Opt-out on call"],
  },
  {
    title: "Agent Assist",
    summary: "Keep the human, remove the typing.",
    body:
      "The agent never speaks. It listens alongside your advisor, surfaces the record and the relevant policy, and drafts the wrap-up note for them to approve. The right pattern where the call must stay human for regulatory or trust reasons but the admin around it does not.",
    bestFor: "Regulated conversations, complaints, clinical and advice lines",
    tags: ["Human speaks", "Draft notes", "No autonomy"],
  },
];

/* ──────────────────────────────── 8 · use cases ─────────────────────────── */

export interface VoiceUseCase {
  title: string;
  body: string;
  outcomes: string[];
}

export const voiceUseCases: VoiceUseCase[] = [
  {
    title: "Appointment Management",
    body:
      "Booking, rescheduling, cancellation and reminder calls against live availability, with the policy checks — notice periods, double-booking rules, who may be booked with whom — applied on the call rather than corrected afterwards.",
    outcomes: ["Changes written to the calendar of record", "Notice-period rules enforced on the call", "Confirmation sent in writing"],
  },
  {
    title: "Order and Delivery Status",
    body:
      "The highest-volume, lowest-value call in most operations. The agent identifies the order, reads the real status from your system, and offers the one or two actions a caller usually wants next instead of ending at the answer.",
    outcomes: ["Answered from the live record", "Reschedule or redirect offered", "Exceptions routed, not read out"],
  },
  {
    title: "After-Hours and Overflow Cover",
    body:
      "Run the agent as an overflow branch or an out-of-hours route first. Nothing about your main path changes, the risk is bounded to calls that are currently going to voicemail, and you get real traffic to evaluate against.",
    outcomes: ["Voicemail replaced with a completed action", "No change to the main route", "Real traffic for evaluation"],
  },
  {
    title: "Lead Qualification",
    body:
      "Inbound enquiries answered immediately, qualified against your criteria, and either booked straight into a calendar or written into the CRM as a typed record with the reason it did not qualify attached.",
    outcomes: ["Answered on the first ring", "Criteria applied consistently", "Reason recorded either way"],
  },
  {
    title: "Renewals and Payment Reminders",
    body:
      "Outbound calls that can take an answer. Consent state and do-not-call flags are read from your CRM before the call is placed, and anything touching card details is handed to a compliant payment flow rather than spoken to the agent.",
    outcomes: ["Consent checked before dialling", "Opt-out honoured on the call", "Card details never reach the agent"],
  },
  {
    title: "Internal Service Desk",
    body:
      "The same technology pointed inward: password resets routed to the right process, room and equipment bookings, shift queries and holiday balances, answered without a person interrupting their own work to take the call.",
    outcomes: ["Routine internal calls absorbed", "Tickets raised with full context", "Escalation to a named owner"],
  },
];

/* ──────────────────────────────── 9 · sectors ───────────────────────────── */

export interface VoiceSector {
  name: string;
  body: string;
  items: string[];
}

export const voiceSectors: VoiceSector[] = [
  {
    name: "Healthcare & Clinics",
    body:
      "Administrative calls only, with a hard boundary at anything clinical. The agent books, moves and reminds; it does not triage symptoms, give advice or discuss results.",
    items: [
      "Appointment Booking and Rescheduling",
      "Reminders with confirmation handling",
      "Prescription-request intake, routed for review",
      "Out-of-hours routing to the on-call process",
    ],
  },
  {
    name: "Financial Services & Insurance",
    body:
      "Identity, consent and record-keeping first. Anything resembling advice, a complaint or a payment is routed to a person, and the transcript follows it.",
    items: [
      "First notice of loss intake",
      "Policy and claim status enquiries",
      "Renewal reminder campaigns",
      "Complaints detected and escalated, never handled",
    ],
  },
  {
    name: "Logistics & Transport",
    body:
      "Status, exception and dispatch calls, where the caller usually wants an action rather than an answer and the volume is spiky by the hour.",
    items: [
      "Shipment and delivery status",
      "Delivery window changes",
      "Driver check-in and dispatch updates",
      "Exception calls routed to the right desk",
    ],
  },
  {
    name: "Property & Field Services",
    body:
      "Jobs, visits and access. The agent coordinates the diary and the caller, and flags anything that reads as an emergency straight to a person.",
    items: [
      "Viewing and survey bookings",
      "Maintenance and repair intake",
      "Engineer visit confirmations",
      "Emergency keywords escalated immediately",
    ],
  },
  {
    name: "Retail & E-Commerce",
    body:
      "The post-purchase call loop, where most of the volume is a small number of questions asked very often.",
    items: [
      "Order, return and refund status",
      "Delivery redirection",
      "Stock and store enquiries",
      "Disputes routed with the order attached",
    ],
  },
  {
    name: "Hospitality & Travel",
    body:
      "Reservations and changes, in several languages, at the hours when the desk is least able to pick up.",
    items: [
      "Reservations and modifications",
      "Pre-arrival and special requests",
      "Multilingual front-desk overflow",
      "Group and event enquiries captured for a person",
    ],
  },
];

/* ─────────────────────────── 10 · controls & consent ────────────────────── */

export interface VoiceControl {
  title: string;
  body: string;
  icon: "shield" | "lock" | "radar" | "activity" | "gauge" | "network";
}

export const voiceControls: VoiceControl[] = [
  {
    title: "It Says It Is an AI",
    body:
      "The agent discloses what it is at the start of the call, in wording your team signs off. We will not ship an agent whose design depends on the caller believing it is a person, and we will not impersonate a named member of your staff.",
    icon: "shield",
  },
  {
    title: "Recording and Consent",
    body:
      "The consent script, when it is read, what is recorded, how long it is kept and who may play it back are agreed with your legal team during design and written into the engagement — not decided by whoever configures the trunk.",
    icon: "lock",
  },
  {
    title: "A Written Refusal List",
    body:
      "An explicit list of what the agent will never do: give clinical or financial advice, take card details, confirm anything it could not verify, argue with a caller, or discuss another person's record. Hitting the list ends the loop and routes to a person.",
    icon: "radar",
  },
  {
    title: "Escalation That Actually Fires",
    body:
      "Distress, repetition, a request for a human, a detected complaint, low confidence twice in a row, or any topic on the refusal list transfers the call. The triggers are tested as part of the evaluation suite, not assumed.",
    icon: "activity",
  },
  {
    title: "Redaction and Scoped Access",
    body:
      "PII is redacted from transcripts and logs to the standard your policy sets, recordings sit behind role-based access, and the agent's tool permissions grant exactly the fields its task needs and nothing adjacent.",
    icon: "network",
  },
  {
    title: "Cost and Volume Ceilings",
    body:
      "Per-call and per-day ceilings, concurrency limits and a documented rollback to your existing route. If something behaves unexpectedly at 2am, the call path reverts without waiting for anyone to wake up.",
    icon: "gauge",
  },
];

/* ───────────────────────────── 11 · the stack ───────────────────────────── */

export const voiceStack: { heading: string; items: string[] }[] = [
  {
    heading: "Telephony & Transport",
    items: ["SIP trunking", "Twilio Voice", "Asterisk", "FreeSWITCH", "WebRTC", "Existing PBX"],
  },
  {
    heading: "Speech in & Out",
    items: ["Deepgram", "Whisper", "AssemblyAI", "ElevenLabs", "Cartesia", "Azure Speech"],
  },
  {
    heading: "Reasoning & Orchestration",
    items: ["Claude", "GPT Realtime", "LiveKit Agents", "Pipecat", "Model Context Protocol", "Temporal"],
  },
  {
    heading: "Systems It Writes To",
    items: ["Scheduling systems", "CRM", "Ticketing", "ERP", "Webhooks", "Internal APIs"],
  },
  {
    heading: "Evaluation & QA",
    items: ["Fixed call test sets", "Latency budgets", "Task-completion scoring", "Escalation accuracy", "Regression gates", "Transcript review"],
  },
  {
    heading: "Observability",
    items: ["Per-turn traces", "Tool-call logs", "Cost per call", "Latency percentiles", "Alerting", "Call recordings"],
  },
  {
    heading: "Governance",
    items: ["Consent scripts", "PII redaction", "Retention policy", "Role-based playback", "Refusal list", "Audit log"],
  },
  {
    heading: "Runtime",
    items: ["Your cloud or ours", "Regional pinning", "Containerised", "Concurrency limits", "Documented rollback", "On-call runbook"],
  },
];

/* ──────────────────────────────── 12 · process ──────────────────────────── */

export const voicePhases: Phase[] = [
  {
    title: "Listen to Real Calls",
    body:
      "We sit with recordings and transcripts of the calls you actually get, not a description of them, and pick the one call type with the volume, the clear boundary and the low blast radius to go first.",
    output: "A scored shortlist of call types, with one recommended and the reasons the others were not",
    duration: "Week 1",
  },
  {
    title: "Write the Boundary",
    body:
      "Before any build: the disclosure wording, the consent position, the refusal list and the escalation triggers. These are the artefacts your legal, clinical or compliance reviewers need, and producing them first means approval runs alongside engineering instead of after it.",
    output: "Disclosure and consent scripts, refusal list and escalation matrix, signed off by a named owner",
    duration: "Week 1–2",
  },
  {
    title: "Design the Conversation",
    body:
      "What the agent says, what it must confirm back, how it handles an interruption, a silence, a wrong number and someone changing their mind. Written as a spec your team reads out loud and argues with before a line of code exists.",
    output: "A conversation spec with the confirmation and recovery paths written out",
    duration: "Week 2",
  },
  {
    title: "Wire the Tools",
    body:
      "Typed, scoped interfaces over the systems the agent needs — scheduling, CRM, ticketing — with permissions granted field by field, and a sandbox that mirrors your data shape closely enough for the tests to mean something.",
    output: "Tool interfaces, permission scopes and a working sandbox",
    duration: "Week 2–4",
  },
  {
    title: "Build the Evaluation Set",
    body:
      "A fixed set of real call scenarios, including the awkward ones: heavy accents, hands-free audio, two people talking, a caller who wants to complain. The agent is scored against it before anything reaches a live number.",
    output: "A versioned evaluation suite with a pass threshold agreed in advance",
    duration: "Week 3–5",
  },
  {
    title: "Shadow, Then a Test Number",
    body:
      "The agent runs against recorded traffic first, so you can read what it would have said without a caller hearing it. Then it takes live calls on a test or overflow number while your existing route carries on untouched.",
    output: "A shadow report and a live pilot on a bounded number",
    duration: "Week 5–8",
  },
  {
    title: "Staged Cutover",
    body:
      "Volume moves in steps you control, with monitoring, cost ceilings, alerting and a documented rollback at each one. The agent takes more traffic only when the pilot numbers justify it.",
    output: "A production call path with ceilings, alerting and a tested rollback",
    duration: "Week 8–10",
  },
  {
    title: "Tune and Hand Over",
    body:
      "After go-live we stay on: reading transcripts, fixing what the evaluation set missed, training the people who supervise the agent, and handing over a system your team can change without us.",
    output: "A runbook, a trained supervisor group and an agreed support period",
    duration: "Post-launch",
  },
];

/* ──────────────────────── 13 · illustrative scenarios ───────────────────── */

export const voiceCases: CaseSnapshot[] = [
  {
    index: "01",
    sector: "Multi-site clinic group",
    title: "Reschedules Taken Off the Front Desk",
    challenge:
      "Reception spent the first two hours of every day on booking changes while the people in front of them waited. Evening calls went to voicemail and were returned the next morning, by which point the slot had gone.",
    approach:
      "An agent on the overflow and after-hours route handling booking, rescheduling and cancellation against live availability, with notice-period rules applied on the call. Anything clinical, distressed or unverifiable transfers to the on-call process with the transcript attached.",
    measures: [
      { value: "3", label: "Call types in scope", note: "Book, move, cancel. Everything else is routed, by design." },
      { value: "0", label: "Clinical questions handled", note: "A hard boundary in the refusal list, tested in the evaluation suite." },
      { value: "24/7", label: "Line answered", note: "Out-of-hours calls end in a completed change rather than a voicemail." },
    ],
    basis: "Illustrative scenario — a composite of the deployment pattern, not a delivered client engagement.",
    stack: ["LiveKit Agents", "Deepgram", "Claude", "Scheduling API", "Twilio"],
    image: {
      photoKey: "voice-reception",
      alt: "A clinic reception area where appointment calls arrive throughout the day",
    },
  },
  {
    index: "02",
    sector: "Regional logistics operator",
    title: "Status Calls That End in an Action",
    challenge:
      "Delivery status was the single biggest call driver, and the answer alone rarely helped: callers who heard \"out for delivery\" rang back an hour later to change the window, which nobody could do on the first call.",
    approach:
      "An agent that identifies the consignment, reads the live status, and then offers the redirect or window change the caller usually wants next — writing both to the dispatch system. Exceptions and damage claims route to the right desk with the transcript already attached.",
    measures: [
      { value: "2", label: "Actions offered after the answer", note: "Redirect and window change, written to the dispatch system of record." },
      { value: "100%", label: "Calls transcribed", note: "By design: transcript, tool calls and outcome are logged for every call." },
      { value: "<700ms", label: "Turn latency target", note: "The budget the stack is designed and reported against during the pilot." },
    ],
    basis: "Illustrative scenario — a composite of the deployment pattern, not a delivered client engagement.",
    stack: ["Twilio Voice", "Whisper", "Cartesia", "Dispatch API", "MCP"],
    image: {
      photoKey: "voice-dispatch",
      alt: "A dispatch control room where delivery status calls are answered",
    },
  },
];

/* ───────────────────────────────── 14 · ROI ─────────────────────────────── */

export const voiceOutcomes: Stat[] = [
  {
    value: "First ring",
    label: "Answer time",
    note: "Every call, at every hour, at the same quality. There is no queue in front of an agent that has no lunch break.",
  },
  {
    value: "Peak = trough",
    label: "Quality under load",
    note: "A Monday-morning spike is handled the same way as a quiet Wednesday, without a seasonal hiring round behind it.",
  },
  {
    value: "Completed",
    label: "The metric we report",
    note: "Scoped on actions completed — booked, moved, captured, verified — rather than on calls contained, which is the number that flatters a bot.",
  },
  {
    value: 100,
    suffix: "%",
    label: "Reviewable calls",
    note: "Transcript, tool calls and outcome for every call, which is what lets operations and compliance sign the rollout off.",
  },
  {
    value: 6,
    suffix: "–10",
    label: "Weeks to a live pilot",
    note: "From a scoped call type to real traffic on a bounded number, with a shadow period before any volume moves.",
  },
  {
    value: "Hours back",
    label: "For the people you have",
    note: "The routine calls stop landing on the desk, so the time goes to the callers who genuinely need a person.",
  },
];

/* ───────────────────────────────── 15 · FAQ ─────────────────────────────── */

export const voiceFaqs: FaqEntry[] = [
  {
    q: "Will callers know they are talking to an AI?",
    a: "Yes, and the agent says so at the start of the call in wording your team signs off. We do not build agents whose design depends on a caller believing they are speaking to a person, and we will not voice-clone a named member of your staff. In practice the disclosure costs very little: callers mind an agent that cannot help them far more than they mind one that says what it is and then books the appointment.",
  },
  {
    q: "What happens when the agent cannot handle a call?",
    a: "It stops, says so plainly, and transfers to a named queue with a whisper to the receiving person and the transcript pushed into the ticket. It does not guess, loop, or keep the caller talking to improve a containment figure. The escalation triggers — a request for a human, detected distress, a complaint, low confidence twice over, anything on the refusal list — are part of the evaluation suite and are tested before go-live.",
  },
  {
    q: "How fast does it actually respond?",
    a: "We design to a sub-700ms budget from the caller finishing a sentence to the agent starting its reply, because past roughly a second a call starts to feel broken. The real figure depends on your telephony path, the models chosen and where they run, so we measure it on your traffic during the pilot and report the percentiles rather than quoting an average.",
  },
  {
    q: "Do we have to change our phone system?",
    a: "No, not to run a pilot. We can work with the numbers you already own, as an overflow branch or an out-of-hours route, leaving your main path exactly as it is. SIP trunking, Twilio and most existing PBX setups are straightforward to work alongside. Porting a main number is a decision for after the pilot has given you a reason to make it.",
  },
  {
    q: "What about accents, background noise and hands-free callers?",
    a: "Those are the normal case, not the edge case, so they go into the evaluation set from the start — along with two people talking at once, a caller who changes their mind halfway through, and someone ringing from a car. The honest answer is that very poor audio still fails; what matters is that it fails into a transfer to a person rather than into a confident wrong answer.",
  },
  {
    q: "Can it take payments?",
    a: "The agent does not take card details. Where a payment is part of the flow we hand off to a compliant payment process — a secure IVR step, a payment link sent by SMS, or a person — so card data never passes through the model or the transcript. That boundary is on the refusal list rather than left to configuration.",
  },
  {
    q: "What languages can it handle?",
    a: "The major European languages and several others are well served by the current speech and voice models. Quality varies more by dialect and audio conditions than by language, so we test the specific combination you need on your own call recordings before committing to it, rather than quoting a list from a vendor page.",
  },
  {
    q: "Can it make outbound calls as well as take them?",
    a: "Yes, with consent state, quiet hours, retry limits and do-not-call flags read from your CRM before a call is placed, and an opt-out honoured on the call itself rather than in a weekly batch. Outbound carries more regulatory weight than inbound in most jurisdictions, so the rules for a campaign are agreed in writing with your team before it runs.",
  },
  {
    q: "How is this different from the IVR we already have?",
    a: "An IVR makes the caller translate their problem into your menu, which is why people press whatever reaches a human fastest and your routing data is fiction. A voice agent asks an open question, works from the answer, and — this is the part that matters — completes the task rather than routing it. If all you need is a better menu, we will tell you that; it is cheaper than what we build.",
  },
  {
    q: "What does it cost to run?",
    a: "Per minute, and it is the sum of telephony, speech-to-text, the model and text-to-speech. We benchmark that stack on your own call types during the pilot and give you a cost-per-call figure with a ceiling, because the sensible comparison is against the loaded cost of the minutes it takes off your team, not against a licence fee. Ceilings and concurrency limits ship with the agent.",
  },
  {
    q: "Who owns the transcripts and recordings?",
    a: "You do. Retention periods, redaction standards, who may play a recording back and where the data physically sits are agreed during design and written into the engagement. We do not use your call data to train models, and that term goes in writing rather than staying an assurance.",
  },
  {
    q: "How do we know it has not got worse after a change?",
    a: "Every change is scored against a fixed set of real call scenarios before it ships — task completion, latency, interruption handling and escalation accuracy. A change that drops the score does not go out. Without that suite you are relying on complaints as your regression test, which is both slower and considerably more expensive.",
  },
];

/* ───────────────────────────────── 16 · CTA ─────────────────────────────── */

export const voiceCta = {
  title: "Bring Us One Call Type",
  accent: "and the Recordings to Go With It.",
  body:
    "Not a roadmap — a single call your team takes too often. We will tell you whether a voice agent can finish it, where we would stop it short, and what the first eight weeks would look like. If the answer is a better routing rule, you will get that answer too.",
  primary: { label: "Scope a voice agent", href: "/contact" },
  secondary: { label: "See every service", href: "/services" },
  footnote: "No deck, no sales sequence. A straight answer on fit within two working days.",
};
