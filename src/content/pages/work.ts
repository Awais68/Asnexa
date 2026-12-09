/**
 * Case snapshots index. Archetype B (bento grid hero).
 *
 * IMPORTANT, and the reason this file reads the way it does: AsNexa has no
 * client-approved case studies yet. Every snapshot below is an illustrative
 * scenario we wrote — a realistic composite of the workflow, the constraints
 * and the measures we would put on it. The `basis` field on each one is
 * required by the type and is rendered on the card, so a reader never has to
 * infer which of these were delivered. None of them were.
 */
import type { BentoTile, CaseSnapshot, FaqEntry, Phase, Stat } from "@/content/ds/kit-types";
import type { HeroContent } from "@/components/archetypes/types";
import { pageHeroes } from "../hero";

const ILLUSTRATIVE = "Illustrative scenario written by AsNexa. Not a delivered client engagement.";

export const workHero: HeroContent = {
  eyebrow: "Case snapshots",
  titleLines: ["Six workflows,"],
  accentLine: "worked through honestly.",
  lead:
    "We have no client-approved case studies to publish yet, so we did the next most useful thing: wrote out six workflows the way we would actually scope them — the constraint, the approach, the measures, and the part we would refuse to automate. Every one is labelled as illustrative, on the card.",
  primary: { label: "Discuss your workflow", href: "/contact" },
  secondary: { label: "How we measure", href: "#measures" },
  media: pageHeroes.work,
};

export const heroTiles: BentoTile[] = [
  {
    title: "Written by us, not delivered for a client",
    body: "Every snapshot on this page is a scenario. When a client approves a real one, it will replace a scenario and say so.",
    icon: "shield",
    span: "2x1",
  },
  {
    title: "The measures are the point",
    body: "Each one names what we would measure and what counts as failure — the part that usually goes missing from a case study.",
    icon: "gauge",
  },
  {
    title: "Control room",
    image: { photoKey: "work-hero", alt: "A control room with wall-mounted monitors showing dashboards" },
    span: "1x2",
  },
  {
    title: "Sectors covered",
    stat: {
      value: 6,
      label: "Workflows",
      note: "Across healthcare, logistics, insurance, legal operations, field service and retail.",
    },
  },
  {
    title: "Each one names its refusal",
    body: "What the system is not allowed to decide on its own, and who signs instead.",
    icon: "lock",
    span: "2x1",
  },
];

export const snapshots: CaseSnapshot[] = [
  {
    index: "01",
    sector: "Healthcare",
    title: "After-hours booking calls, triaged before the morning",
    challenge:
      "A multi-site clinic group loses appointments overnight. Voicemail is cleared at 8am, by which time a share of callers have booked elsewhere, and urgent symptoms sit unread in a queue alongside prescription queries.",
    approach:
      "A voice agent that answers, identifies the caller against the practice system, and handles booking, rescheduling and cancellation only. Anything symptom-related is read back, recorded verbatim and escalated — never assessed. The front desk opens to a sorted queue with the urgent items at the top and a transcript attached to each.",
    measures: [
      { value: 70, suffix: "%", label: "Calls fully handled", note: "Target for booking-type calls only. Symptom calls are counted as successful escalations, not failures." },
      { value: 0, label: "Clinical judgements made", note: "A hard design constraint: the agent records and routes symptoms, and is not permitted to triage them." },
      { value: 100, suffix: "%", label: "Calls with a transcript", note: "Every call, including escalations, stores an audio reference and a text transcript against the patient record." },
    ],
    basis: ILLUSTRATIVE,
    stack: ["Telephony integration", "Practice management API", "Retrieval over clinic policy", "Human escalation queue"],
    image: { photoKey: "work-voice", alt: "A reception desk with a telephone and appointment screen" },
  },
  {
    index: "02",
    sector: "Transportation & logistics",
    title: "Where-is-my-load, answered from the telematics feed",
    challenge:
      "A freight operator's dispatch team spends its mornings answering status calls that the tracking data could already answer, and its afternoons on the exceptions that actually need a human — in that order, which is the wrong order.",
    approach:
      "A retrieval assistant over the telematics and TMS feeds answers status questions on whichever channel the customer used, and cites the timestamp and source of every figure it gives. Anything with a delay, a damage flag or a detention charge is withheld from the automated answer and routed to a named dispatcher with the context pre-assembled.",
    measures: [
      { value: 60, suffix: "%", label: "Status queries deflected", note: "Design target for routine where-is-my-load questions during business hours." },
      { value: 15, suffix: " min", label: "Exception time-to-human", note: "Target from flag raised to a named dispatcher holding the case, with context attached." },
      { value: 100, suffix: "%", label: "Answers carrying a timestamp", note: "Enforced in the response schema: a position without a time is not a usable answer." },
    ],
    basis: ILLUSTRATIVE,
    stack: ["Telematics feed", "TMS integration", "Exception queue", "Multi-channel reply"],
    image: { photoKey: "work-ops", alt: "A warehouse worker scanning inventory with a handheld device" },
  },
  {
    index: "03",
    sector: "Insurance",
    title: "First notice of loss captured in one call",
    challenge:
      "Claims arrive by phone in a form nobody can process: a narrative, half the policy number, and three facts the adjuster will need that were never asked for. The second call to collect them costs more than the first.",
    approach:
      "A voice agent captures the notification against a structured schema, looks up the policy to confirm cover exists, and asks only the questions the policy type requires. It never states whether a claim is covered, never quotes a figure, and hands to a human the moment liability or distress is detectable in the call.",
    measures: [
      { value: 90, suffix: "%", label: "Notifications complete first time", note: "Target share needing no follow-up call for missing mandatory fields." },
      { value: 0, label: "Coverage decisions made", note: "A design constraint. The agent confirms a policy exists; an adjuster decides what it covers." },
      { value: 1, label: "Named adjuster per claim", note: "Assigned at capture, so the handover has an owner rather than a queue." },
    ],
    basis: ILLUSTRATIVE,
    stack: ["Policy admin lookup", "Structured capture schema", "Sentiment-based escalation", "Adjuster handover"],
    image: { photoKey: "work-compliance", alt: "An auditor examining paperwork with a magnifier at a desk" },
  },
  {
    index: "04",
    sector: "Legal operations",
    title: "A contract review pass that cites its own clauses",
    challenge:
      "An in-house team reviews hundreds of supplier contracts a quarter against a playbook that exists mostly in two people's heads. The bottleneck is not judgement; it is finding the clause that matters in a forty-page document.",
    approach:
      "A retrieval assistant indexes the executed contract set and the written playbook, then produces a first-pass review: which playbook positions are met, which are not, and the exact clause text supporting each statement. Nothing is redlined automatically. A lawyer accepts, rejects or edits each finding, and the acceptance rate becomes the evaluation signal.",
    measures: [
      { value: 200, label: "Clauses in the eval set", note: "Scale of the labelled set we would build before the first prompt, drawn from past reviews with known outcomes." },
      { value: 100, suffix: "%", label: "Findings with a quoted clause", note: "A finding without the supporting passage is suppressed rather than shown — enforced in the schema." },
      { value: 0, label: "Automatic redlines", note: "The assistant proposes; a qualified person edits the document. No exceptions in the design." },
    ],
    basis: ILLUSTRATIVE,
    stack: ["Document ingestion", "Clause-level retrieval", "Playbook index", "Lawyer review loop"],
    image: { photoKey: "work-knowledge", alt: "Rows of archive shelving filled with document boxes" },
  },
  {
    index: "05",
    sector: "Field service",
    title: "Shift notes that become a searchable maintenance history",
    challenge:
      "Ten years of maintenance knowledge sits in handwritten job sheets, photos on engineers' phones and an email thread per site. The planner's real question — has this failed here before — takes a day to answer, so nobody asks it.",
    approach:
      "Ingest the job sheets, transcribe the voice notes and index them per asset. An engineer on site asks in plain language and gets prior failures on that specific unit, with the source document attached. Where the record is thin, the assistant says so rather than generalising from a similar asset — the failure mode we would watch for most closely.",
    measures: [
      { value: 80, suffix: "%", label: "Asset history coverage", note: "Target share of assets with at least three indexed historical records before go-live." },
      { value: 100, suffix: "%", label: "Answers linking a source document", note: "Every claim about a past failure links the job sheet it came from." },
      { value: 3, label: "Evaluation rounds before rollout", note: "Scored against engineer-labelled answers; widened only after the score holds." },
    ],
    basis: ILLUSTRATIVE,
    stack: ["OCR and transcription", "Per-asset index", "Mobile interface", "Confidence thresholds"],
    image: { photoKey: "work-field", alt: "A field technician using a tablet during a site inspection" },
  },
  {
    index: "06",
    sector: "Retail & e-commerce",
    title: "Order and returns handled, with a hard stop before money moves",
    challenge:
      "Seasonal volume triples and the support queue with it. Most of the queue is four questions. The remainder includes refunds, which is exactly where an automated mistake becomes a chargeback and a complaint.",
    approach:
      "An assistant handles order status, delivery windows, returns initiation and address changes end to end against the commerce platform. Refunds, goodwill credits and anything touching a payment method stop at a human approval step with a one-click decision and the full context attached. Volume scales; the approval step does not get skipped.",
    measures: [
      { value: 65, suffix: "%", label: "Contacts resolved without a human", note: "Design target across the four highest-volume intents, measured at peak rather than average." },
      { value: 0, suffix: "", label: "Automated refunds", note: "A guardrail, not a limitation: every refund requires a named human approval, at any volume." },
      { value: 30, suffix: " sec", label: "Target first response", note: "Across channels during peak. Slower than instant by choice, so a retrieval step can run first." },
    ],
    basis: ILLUSTRATIVE,
    stack: ["Commerce platform API", "Returns workflow", "Approval queue", "Multi-channel inbox"],
    image: { photoKey: "work-retail", alt: "A shop assistant using a tablet at a store counter" },
  },
];

/** How a measure becomes a measure. */
export const measurementRules: Phase[] = [
  {
    title: "Name the failure first",
    body: "Before a target, we write down what counts as a wrong answer for this workflow, and who it lands on. A system with no defined failure cannot be evaluated, only admired.",
    output: "A written failure definition, agreed with the team that owns the workflow.",
  },
  {
    title: "Label real cases",
    body: "A hundred or more cases from the actual history, with the right answer attached by someone qualified to say so. Disagreements get resolved here, not after launch.",
    output: "A versioned evaluation set with inter-rater disagreements logged.",
  },
  {
    title: "Score before building",
    body: "Run the naive approach — a keyword search, a single prompt — against the set. That is the baseline anything else has to beat to justify its complexity.",
    output: "A baseline score, and often a cheaper solution than the one that was requested.",
  },
  {
    title: "Gate the release",
    body: "No change ships if it regresses the set. The gate runs in CI next to the unit tests, because an evaluation nobody runs is documentation.",
    output: "An automated evaluation gate in the deployment pipeline.",
  },
  {
    title: "Watch the handoff rate",
    body: "After launch, the most informative number is how often the system stops and asks. A falling handoff rate with a flat quality score is the thing to be suspicious of.",
    output: "A live dashboard with handoff rate, quality score and cost per resolution.",
  },
];

/** What we would want to be judged on, if these were real. */
export const judgeUsOn: Stat[] = [
  {
    value: "Handoff",
    label: "Rate, not deflection",
    note: "A system that escalates appropriately is working. Deflection alone can be bought by making it harder to reach a person.",
  },
  {
    value: "Source",
    label: "Coverage of answers",
    note: "The share of answers that cite a retrievable passage. Anything under 100% in a retrieval system is a design defect.",
  },
  {
    value: "Regression",
    label: "Caught before release",
    note: "How many quality regressions the evaluation gate stops. If the answer is never, the set is too easy.",
  },
  {
    value: "Handover",
    label: "Changes made without us",
    note: "Changes your team shipped to the system unaided in the first quarter after handover.",
  },
];

export const workFaqs: FaqEntry[] = [
  {
    q: "Why are these scenarios rather than real case studies?",
    a: "Because publishing a client's outcome without their written approval is not ours to do, and writing a plausible one and leaving the labelling vague is worse. These six are written by us, marked as illustrative on every card, and will be replaced one at a time by real engagements as clients agree to be named.",
  },
  {
    q: "Are the numbers in the snapshots made up?",
    a: "They are design targets, not measurements — the kind of target we would set at the start of an engagement and then argue about with evidence. Each one carries a note saying what it is. None of them is a result we have achieved for a client, because we would have said so.",
  },
  {
    q: "Can you show us something real under NDA?",
    a: "We can talk through work in general terms on a call, and we are happy for you to speak to a reference where a client has agreed to act as one. What we will not do is show you another client's system or data because you signed a document we wrote.",
  },
  {
    q: "Which of these is closest to our situation?",
    a: "Probably none of them exactly, and the differences are the interesting part. Send us the workflow and we will tell you which constraints transfer and which do not — usually the integration surface and the approval step are what differ, not the model work.",
  },
  {
    q: "Why does every snapshot have something the system is not allowed to do?",
    a: "Because that is the design decision that determines whether the thing is safe to deploy, and it is the one most often left until after launch. Naming the refusal is part of scoping, not a caveat added at the end.",
  },
];

export const workCta = {
  title: "Bring us the workflow that",
  accent: "does not fit any of these.",
  body:
    "The interesting conversations start where a snapshot stops matching. Describe what you are actually dealing with and we will tell you which parts of this transfer.",
  primary: { label: "Request a Consultancy Session", href: "/contact" },
  secondary: { label: "Read how we work", href: "/about" },
};
