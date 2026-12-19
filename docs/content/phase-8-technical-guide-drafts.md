# Phase 8 technical guide drafts

**Editorial status:** Enterprise RAG and Voice AI deployment are approved for live implementation under `/insights/enterprise-rag-implementation-guide` and `/insights/enterprise-voice-ai-deployment-guide`. The enterprise agent, MCP server, and workflow automation guides remain drafts and must not receive routes or sitemap entries. The live articles use the technical references, FAQs, and contextual links defined here and in the Phase 8 FAQ bank. They contain no client results, pricing, or jurisdictional compliance claims.

## Enterprise AI agents: moving a bounded workflow into production

An enterprise AI agent is useful when a task involves variable inputs or choices among a defined set of actions. That does not mean every workflow should become an agent. If the process is predictable and governed by fixed rules, conventional automation is usually easier to test and operate. For risk-management terminology and lifecycle review, consult NIST's [AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) and its [Generative AI Profile](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf); these are voluntary frameworks, not certifications.

Start with one workflow. Write down who initiates it, what information is available, what a successful result looks like, what it must never do, and when a person needs to take over. Record a baseline for the existing process before proposing an improvement. Without a baseline, a pilot can show that the system runs, but not that it helps.

Separate the system into understandable parts: the model interprets the request; retrieval supplies permitted context; tools expose the smallest set of actions needed; deterministic code validates and executes those actions; and an orchestration layer decides what happens next. Give each integration explicit input and output schemas. Use separate read and write capabilities where possible. Apply the calling user's permissions to data access rather than giving the agent a broad shared credential.

Before a pilot, build an evaluation set from representative tasks and edge cases. Check whether the system selected the right source, proposed the right action, respected permissions, refused unsupported requests, and transferred incomplete work with useful context. Track failures by category. A fluent answer is not evidence that a workflow was completed correctly.

For consequential actions, require a human confirmation or a second system check. Set limits on tool calls, retries, amount or scope of change, and execution time. Record enough information to investigate an incident without collecting unnecessary personal data. Add a safe way to disable the agent and revert the process to its manual path.

A pilot is ready to expand only when the process owner can explain the allowed behavior, the evaluation set covers known failure modes, the team can monitor quality and cost, and someone is accountable for updates. Expansion should add one capability or audience at a time. Link this guide to enterprise AI, agent development, consulting, and workflow automation pages after copy approval.

## MCP server development: expose useful tools with controlled access

The Model Context Protocol (MCP) standardizes how an AI application connects to external context and capabilities. In the current specification, a host contains an MCP client, and the client communicates with an MCP server. A server can expose tools, resources, or prompts. The protocol supplies an integration shape; the application still has to decide which systems and actions are safe to expose. See the [official MCP overview](https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro) and [specification](https://modelcontextprotocol.io/specification/2026-07-28/basic) when implementing.

Begin with the user task and the source system's existing access model. A read tool such as `lookup_order` should accept a narrow identifier, verify that the caller may see that order, and return only the fields needed to answer the question. A write tool such as `request_refund` should use a separate permission, validate amount and status in trusted application code, require confirmation where appropriate, and record the final result. Do not let the model construct arbitrary database queries or choose an unrestricted endpoint.

Design tool schemas as public interfaces: validate every input on the server; reject unknown fields where feasible; apply timeouts, rate limits, and bounded result sizes; return actionable errors without leaking secrets or internal stack traces. Treat tool descriptions and remote output as untrusted text. A document returned from a tool can contain instructions aimed at the model; it must not override the application's policy or grant more access.

Authentication and authorization need deliberate design. Use the protocol's current authorization guidance for remote HTTP deployments, and map each user to the permissions they are entitled to. Keep credentials outside prompts and model-visible results. Audit who invoked which tool, against which resource, with what outcome, while setting retention and redaction according to the actual risk and data policy. For local process integrations, ensure diagnostic logs do not corrupt the protocol transport.

Test the server through the client and transport you intend to support. Cover valid calls, invalid schemas, expired credentials, access denial, timeouts, duplicate writes, oversized outputs, and maliciously phrased source content. Put destructive or consequential tools behind clear user review. The official [tool specification](https://modelcontextprotocol.io/specification/2026-07-28/server/tools) describes validation and human confirmation considerations; recheck its version before publication because the protocol evolves. Link to MCP integration and custom agent services after approval.

## Enterprise RAG: retrieval quality is part of answer quality

Retrieval-augmented generation (RAG) retrieves material from a chosen corpus and provides relevant passages to a language model as context for a response. It is useful when an application needs to answer from changing or permissioned reference material. It does not guarantee correctness: a system can retrieve the wrong passage, miss the right one, or misstate what it found. Google's [RAG overview](https://cloud.google.com/use-cases/retrieval-augmented-generation) describes the retrieval and generation stages; its [grounding documentation](https://docs.cloud.google.com/gemini/platform/models/tools/grounding/ground-responses-using-rag) provides an implementation reference. The guide's evaluation advice is general and must be adapted to each system and corpus.

Start with the knowledge sources and their owners. Identify duplicates, stale versions, scanned files, tables, access groups, and update frequency. Preserve source identity, version, date, and access metadata through ingestion. If a user should not be able to read a source in its original system, retrieval should not disclose it to that user through the assistant.

Parsing and chunking shape what can be retrieved. Keep headings and relationships where they carry meaning, avoid splitting critical tables from their labels, and store enough metadata to filter by version and audience. Hybrid retrieval can combine semantic similarity with keyword matching for names, codes, and clause numbers. A reranker can reorder candidates, but adds latency and should be measured against the actual query set.

Create an evaluation set from real, approved questions and include unanswerable questions, ambiguous wording, permissions, and known document updates. Evaluate retrieval separately from generation: did the correct source appear near the top, did the answer accurately represent it, did the citation point to that source, and did the system abstain when evidence was insufficient? Review examples as well as aggregate scores. A high average can hide a serious failure on a small but important class of questions.

Plan for change after launch. Monitor unanswered questions, stale sources, access errors, citation failures, latency, and usage cost. Re-run the evaluation set before changing models, chunking, or retrieval settings. RAG, fine-tuning, and long context solve different problems; compare them against freshness, access control, behavior consistency, and operating constraints rather than treating one as a universal replacement for the others. Link to RAG and chatbot services and only relevant industry pages after approval.

## Voice AI deployment: define the call task and the handoff first

A voice agent handles a phone interaction through speech recognition, dialog logic or a language model, business tools, and speech synthesis. Set the task boundary before selecting a voice persona. Specify what callers can ask, what the system may do, which facts it may collect, and when a person should take over. Telephony provider material such as Twilio's [voice quality guidance](https://www.twilio.com/docs/voice/voice-insights/call-summary) is useful for understanding network latency and call quality, but it is provider-specific and does not replace testing the selected stack.

Map the call path end to end: inbound number and routing, greeting, caller intent, verification where needed, lookup or action, confirmation, and completion or transfer. Integrate with telephony and business systems through explicit interfaces. A booking action, for example, should check availability in the scheduling system and repeat the selected time before confirming. If the connection fails or a request falls outside policy, the system needs a clear recovery path.

Test speech performance in the conditions callers actually create: background noise, interruptions, varied speaking pace, names, numbers, accents, and supported languages. Measure latency at each stage because pauses affect whether a conversation feels responsive. Test barge-in and silence behavior, not only clean scripted recordings. A language or accent should be advertised only when the team has evaluated it adequately for the intended tasks.

Transfers should carry a concise reason, collected details, and relevant system state so callers do not have to start over. Test staff-unavailable and failed-transfer paths. Keep an option for a caller to reach a person where the service design requires it. Monitor task completion, appropriate transfers, abandonment, correction frequency, latency, and reviewed error samples; use call sampling and retention rules approved for the deployment.

Recording, notice, identity verification, and retention requirements depend on jurisdiction, sector, and how the calls are used. Have qualified reviewers assess the specific design before launch; a generic guide cannot determine the applicable rule. Keep sensitive data out of transcripts and logs unless needed, and set access and retention deliberately. Link to voice AI and relevant healthcare, hospitality, real-estate, or finance pages after approval.

## Workflow automation or AI agent? Choose by process behavior

Use deterministic workflow automation when the inputs, rules, and transitions are stable. Use a model for steps that benefit from interpreting language, extracting meaning from varied documents, or selecting among a bounded set of options. A system can combine the two: a model classifies a request, while ordinary code checks policy and executes a known transaction.

Map the current process before choosing a tool. List the trigger, required data, decision points, exceptions, systems touched, owner, and completion condition. Estimate current handling time, error and rework rates, and volume from actual records where available. Then account for implementation, model and infrastructure costs, integration maintenance, monitoring, human review, and exception handling. Do not assume that automating a step removes the surrounding work.

For AI-assisted steps, define what evidence the model receives and what output the next step expects. Validate structured output with application code. Keep consequential actions behind a human approval or an independent rule check. Use idempotency keys or equivalent controls for retries that could otherwise create duplicate payments, messages, or records. Log enough to diagnose failures and make a manual path available.

Compare options with a small pilot using representative cases, including edge cases and unsuccessful outcomes. Track completion quality and total operating effort, not just the share of steps executed without a person. If exceptions rise, the process itself may be poorly defined or the automation boundary may be too broad. Expand only after the process owner accepts the results and the team can support changes.

This decision framework is more useful than assuming that an agent is always more advanced or efficient. Link to AI workflow automation, custom agents and automation, and AI consulting pages after approval.

## Source and publication checks

Recheck fast-changing vendor specifications, product behavior, regulations, and linked documentation immediately before publication. Links above are technical references, not endorsements. Any region-specific voice, privacy, or data-handling guidance needs review against the actual deployment and relevant qualified advice. Add publication date, named technical reviewer/byline, page metadata, and only the approved internal links when converting a draft into a live article.
