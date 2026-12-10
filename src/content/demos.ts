/**
 * Deterministic demo scripts. Everything here is fictional sample data:
 * no calls are placed, no records are written and no AI API is called.
 */

export type DemoStepKind = "user" | "agent" | "system" | "review" | "source";

export interface DemoStep {
  kind: DemoStepKind;
  label: string;
  text: string;
  /** Optional structured detail rendered as key/value rows. */
  detail?: Record<string, string>;
}

export interface DemoFlow {
  id: "voice" | "crm" | "rag";
  tab: string;
  title: string;
  service: string;
  intro: string;
  steps: DemoStep[];
  result: { title: string; rows: Record<string, string>; note: string };
  /** Small sample metrics for the bento tiles, clearly labelled as sample. */
  tiles: { label: string; value: string }[];
}

export const demoFlows: DemoFlow[] = [
  {
    id: "voice",
    tab: "Voice agent",
    title: "Booking Call With Human Handoff",
    service: "ai-voice-agents",
    intro: "A caller to the fictional Harbor Physio clinic asks to book, then asks something only staff should answer.",
    steps: [
      { kind: "user", label: "Caller", text: "Hi, I'd like to book a follow-up appointment for next week." },
      {
        kind: "agent",
        label: "Voice agent",
        text: "Happy to help. I can see two openings next week: Tuesday at 10:30 or Thursday at 2:15. Which works better?",
      },
      {
        kind: "system",
        label: "Calendar lookup (sample)",
        text: "Checked fictional calendar · 2 openings matched",
        detail: { Calendar: "Harbor Physio · sample", Openings: "Tue 10:30 · Thu 14:15" },
      },
      { kind: "user", label: "Caller", text: "Thursday. Also, should I keep doing my exercises if my knee feels worse?" },
      {
        kind: "agent",
        label: "Voice agent",
        text: "I've noted Thursday at 2:15 as a request. For questions about your treatment, I'll connect you with a member of the team now.",
      },
      {
        kind: "review",
        label: "Handoff to staff",
        text: "Transferred with summary",
        detail: {
          Reason: "Clinical question, outside agent scope",
          Summary: "Follow-up requested Thu 14:15 · asks about exercises",
          Routed: "Front desk (sample)",
        },
      },
    ],
    result: {
      title: "Simulated outcome",
      rows: { "Booking request": "Thu 14:15 (held for staff confirmation)", Handoff: "Front desk, with summary", "Agent advice given": "None" },
      note: "Simulation only. No call was placed and nothing was booked.",
    },
    tiles: [
      { label: "Steps", value: "6" },
      { label: "Handoff", value: "Staff" },
      { label: "Data", value: "Sample" },
    ],
  },
  {
    id: "crm",
    tab: "Lead → CRM",
    title: "Lead-to-CRM automation with review",
    service: "ai-automation",
    intro: "A web inquiry from a fictional company is classified, drafted into a CRM record, and held for a person to approve.",
    steps: [
      {
        kind: "user",
        label: "Web form (sample)",
        text: "We run 3 clinics and want a chatbot to handle appointment questions after hours.",
        detail: { Company: "Northwind Dental (fictional)", Region: "Canada" },
      },
      {
        kind: "system",
        label: "Classify",
        text: "Need matched to services",
        detail: { Service: "AI Chatbots", Industry: "Healthcare", Size: "3 locations" },
      },
      {
        kind: "agent",
        label: "Draft record",
        text: "Drafted CRM lead with summary and suggested next step: discovery call.",
        detail: { Stage: "New lead", "Next step": "Discovery call", Owner: "Unassigned" },
      },
      {
        kind: "review",
        label: "Human review",
        text: "Waiting for a teammate to approve, edit or discard before anything is saved.",
      },
    ],
    result: {
      title: "Simulated outcome",
      rows: { "CRM record": "Staged in sample CRM (not saved)", Reviewer: "Required before save", Notification: "None sent" },
      note: "Simulation only. No CRM was contacted and no email was sent.",
    },
    tiles: [
      { label: "Fields mapped", value: "7" },
      { label: "Review", value: "Required" },
      { label: "Data", value: "Sample" },
    ],
  },
  {
    id: "rag",
    tab: "RAG answer",
    title: "Answer backed by a cited source",
    service: "rag-chatbots",
    intro: "A visitor asks a policy question. The assistant searches an approved, fictional document and cites the passage.",
    steps: [
      { kind: "user", label: "Visitor", text: "How much notice do I need to give to cancel an appointment?" },
      {
        kind: "system",
        label: "Retrieve",
        text: "Searched 1 approved source · 1 passage matched",
        detail: { Source: "Harbor Physio Patient Policy v2 (fictional)", Section: "§3 Cancellations" },
      },
      {
        kind: "source",
        label: "Excerpt [1]",
        text: "“Appointments may be cancelled or moved free of charge with at least 24 hours’ notice. Later cancellations may incur a fee set out in §5.”",
      },
      {
        kind: "agent",
        label: "Assistant",
        text: "You can cancel or move an appointment free of charge with at least 24 hours' notice. Later cancellations may carry a fee [1].",
      },
    ],
    result: {
      title: "Simulated outcome",
      rows: { Answer: "Grounded in 1 passage", Citation: "Patient Policy v2 §3 [1]", "Out-of-source guesses": "None" },
      note: "Simulation using a fictional document. No AI model was called.",
    },
    tiles: [
      { label: "Sources", value: "1" },
      { label: "Citations", value: "1" },
      { label: "Data", value: "Fictional" },
    ],
  },
];

export interface AskPreset {
  q: string;
  a: string;
  suggest?: { label: string; service: string };
}

/** “Ask AsNexa” presets. Deterministic answers, no live AI. */
export const askPresets: AskPreset[] = [
  {
    q: "Which service fits after-hours customer calls?",
    a: "An AI Voice Agent can answer common calls, take requests and pass anything outside its scope to your team with a summary.",
    suggest: { label: "Brief: AI Voice Agents", service: "ai-voice-agents" },
  },
  {
    q: "Should I use a chatbot or a RAG chatbot?",
    a: "Use a conversational chatbot for a defined flow, like qualifying leads. Use a RAG chatbot when answers must come from your documents and cite them where available.",
    suggest: { label: "Brief: RAG Chatbots", service: "rag-chatbots" },
  },
  {
    q: "Can you connect AI to our existing tools?",
    a: "Yes. Automations and MCP integrations can connect assistants to CRMs, calendars and internal systems with scoped access and review steps.",
    suggest: { label: "Brief: MCP Integrations", service: "mcp-integrations" },
  },
  {
    q: "Do you work with teams in the UK and Canada?",
    a: "Yes. We work with teams in the USA, Canada and the UK through remote collaboration, with meeting times agreed for your time zone.",
    suggest: { label: "Start a project brief", service: "" },
  },
];
