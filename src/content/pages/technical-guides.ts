import type { FaqEntry } from "@/content/ds/kit-types";

export type TechnicalGuide = {
  slug: string;
  metaTitle: string;
  title: string;
  description: string;
  topic: string;
  answerFirst: { question: string; answer: string };
  content: string;
  faqs: FaqEntry[];
};

export const technicalGuides: TechnicalGuide[] = [
  {
    slug: "enterprise-rag-implementation-guide",
    metaTitle: "Enterprise RAG Implementation Guide",
    title: "Enterprise RAG: Ingestion, Retrieval, Evaluation, and Access Control",
    description:
      "A practical guide to building enterprise RAG systems, from source inventory and permission-aware retrieval to evaluation, citations, freshness, and monitoring.",
    topic: "Retrieval",
    answerFirst: {
      question: "What does an enterprise RAG system need to work reliably?",
      answer:
        "An enterprise RAG system needs an owned, current knowledge corpus, permission-aware retrieval, answer and retrieval evaluation, useful citations, and monitoring for source changes and failures. Retrieval can ground answers in selected material, but does not guarantee correctness.",
    },
    content: `Retrieval-augmented generation (RAG) retrieves material from a chosen corpus and provides relevant passages to a language model as context for a response. It is useful when an application needs to answer from changing or permissioned reference material. It does not guarantee correctness: a system can retrieve the wrong passage, miss the right one, or misstate what it found. Google's [RAG overview](https://cloud.google.com/use-cases/retrieval-augmented-generation) describes the retrieval and generation stages; its [grounding documentation](https://docs.cloud.google.com/gemini/platform/models/tools/grounding/ground-responses-using-rag) provides an implementation reference. The evaluation advice below is general and must be adapted to each system and corpus.

## Start with sources and ownership

Identify the knowledge sources and their owners. Review duplicates, stale versions, scanned files, tables, access groups, and update frequency. Preserve source identity, version, date, and access metadata through ingestion. If a user should not be able to read a source in its original system, retrieval should not disclose it to that user through the assistant.

## Make parsing and retrieval measurable

Parsing and chunking shape what can be retrieved. Keep headings and relationships where they carry meaning, avoid splitting critical tables from their labels, and store enough metadata to filter by version and audience. Hybrid retrieval can combine semantic similarity with keyword matching for names, codes, and clause numbers. A reranker can reorder candidates, but adds latency and should be measured against the actual query set.

## Evaluate retrieval and answers separately

Create an evaluation set from real, approved questions and include unanswerable questions, ambiguous wording, permissions, and known document updates. Evaluate retrieval separately from generation: did the correct source appear near the top, did the answer accurately represent it, did the citation point to that source, and did the system abstain when evidence was insufficient? Review examples as well as aggregate scores. A high average can hide a serious failure on a small but important class of questions.

## Plan for change after launch

Monitor unanswered questions, stale sources, access errors, citation failures, latency, and usage cost. Re-run the evaluation set before changing models, chunking, or retrieval settings. RAG, fine-tuning, and long context solve different problems; compare them against freshness, access control, behavior consistency, and operating constraints rather than treating one as a universal replacement for the others.

For implementation, see our [RAG chatbot development service](/services/rag-chatbots) and [AI chatbot development service](/services/ai-chatbots). Related sector workflows include [healthcare](/industries/healthcare), [finance](/industries/finance), [insurance](/industries/insurance), and [legal operations](/industries/legal).`,
    faqs: [
      {
        q: "What is a RAG system?",
        a: "A RAG system retrieves relevant content from a selected knowledge source and supplies it to a language model to ground an answer, often with source citations.",
      },
      {
        q: "Does RAG eliminate hallucinations?",
        a: "No. Retrieval can miss or select the wrong source, and generation can still misstate evidence. Evaluate retrieval and answers, show citations, and define refusal and escalation behavior.",
      },
      {
        q: "When is RAG preferable to fine-tuning?",
        a: "RAG is often a fit when answers should use changing or permissioned reference material; fine-tuning can help shape behavior or format. The choice depends on the task and data.",
      },
    ],
  },
  {
    slug: "enterprise-voice-ai-deployment-guide",
    metaTitle: "Enterprise Voice AI Deployment Guide",
    title: "Voice AI Deployment: Telephony, Turn-Taking, Transfer, and QA",
    description:
      "Plan a voice AI deployment around bounded call tasks, telephony integration, speech quality, human handoff, monitoring, and jurisdiction-specific review.",
    topic: "Voice AI",
    answerFirst: {
      question: "What should teams plan before deploying a voice AI agent?",
      answer:
        "Define the call task, allowed actions, data collected, and handoff conditions first. Then test telephony integrations, speech quality, interruptions, latency, transfer failures, and the jurisdiction-specific notice and retention requirements for the deployment.",
    },
    content: `A voice agent handles a phone interaction through speech recognition, dialog logic or a language model, business tools, and speech synthesis. Set the task boundary before selecting a voice persona. Specify what callers can ask, what the system may do, which facts it may collect, and when a person should take over. Telephony provider material such as Twilio's [voice quality guidance](https://www.twilio.com/docs/voice/voice-insights/call-summary) is useful for understanding network latency and call quality, but it is provider-specific and does not replace testing the selected stack.

## Map the call path and recovery behavior

Map the call path end to end: inbound number and routing, greeting, caller intent, verification where needed, lookup or action, confirmation, and completion or transfer. Integrate with telephony and business systems through explicit interfaces. A booking action, for example, should check availability in the scheduling system and repeat the selected time before confirming. If the connection fails or a request falls outside policy, the system needs a clear recovery path.

## Test speech under real call conditions

Test speech performance in the conditions callers actually create: background noise, interruptions, varied speaking pace, names, numbers, accents, and supported languages. Measure latency at each stage because pauses affect whether a conversation feels responsive. Test barge-in and silence behavior, not only clean scripted recordings. Advertise a language or accent only when the team has evaluated it adequately for the intended tasks.

## Design handoff and quality review

Transfers should carry a concise reason, collected details, and relevant system state so callers do not have to start over. Test staff-unavailable and failed-transfer paths. Keep an option for a caller to reach a person where the service design requires it. Monitor task completion, appropriate transfers, abandonment, correction frequency, latency, and reviewed error samples; use call sampling and retention rules approved for the deployment.

## Review privacy and recording for the deployment

Recording, notice, identity verification, and retention requirements depend on jurisdiction, sector, and how the calls are used. Have qualified reviewers assess the specific design before launch; this guide does not determine the applicable rule. Keep sensitive data out of transcripts and logs unless needed, and set access and retention deliberately.

For implementation, see our [AI voice agent development service](/services/ai-voice-agents). Related workflows include [healthcare operations](/industries/healthcare), [hospitality](/industries/hospitality), and [real estate](/industries/real-estate).`,
    faqs: [
      {
        q: "What can an AI voice agent handle?",
        a: "A bounded call task such as answering common questions, collecting details, routing a call, or booking through an approved system, with transfer when it reaches its limits.",
      },
      {
        q: "Can an AI voice agent transfer a call to a person?",
        a: "Yes, if the telephony integration supports it. Design the transfer to include context and provide a fallback for unavailable staff or a failed handoff.",
      },
      {
        q: "How should voice AI quality be measured?",
        a: "Use task completion, correct routing, transfer quality, latency, caller abandonment, and reviewed error samples, with metrics appropriate to the call purpose.",
      },
    ],
  },
];
