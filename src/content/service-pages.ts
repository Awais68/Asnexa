import type { FaqItem, IconName } from "./types";

export interface ServicePageData {
  slug: string;
  /** Page part of <title> when the service name alone is too generic; the layout template adds the brand. */
  metaTitle?: string;
  headline: string;
  headlineAccent: string;
  description: string;
  /** Meta description, 120–160 chars. Falls back to `description`. */
  seoDescription?: string;
  benefits: { icon: IconName; title: string; text: string }[];
  process: { title: string; text: string }[];
  faqs: FaqItem[];
  cta: { title: string; text: string };
}

export const servicePages: Record<string, ServicePageData> = {
  "ai-voice-agents": {
    slug: "ai-voice-agents",
    headline: "AI Voice Agents that",
    headlineAccent: "answer, route and act.",
    description:
      "Phone agents that handle inbound calls, capture requests, qualify leads and hand callers to your team with a summary — 24 hours a day, every day of the week.",
    benefits: [
      {
        icon: "phone",
        title: "24/7 inbound call handling",
        text: "Calls are answered on the first ring, day or night. The agent captures the caller's intent, confirms details and either resolves the request or routes it.",
      },
      {
        icon: "workflow",
        title: "Warm handoff with context",
        text: "When a caller needs a person, the agent transfers the call with a written summary so your team picks up where the conversation left off.",
      },
      {
        icon: "message",
        title: "Scheduling and intake",
        text: "Voice agents can book appointments, collect intake information and confirm next steps, all without putting anyone on hold.",
      },
      {
        icon: "plug",
        title: "CRM and calendar sync",
        text: "Call records, transcripts and bookings land in your CRM and calendar automatically — no manual data entry after the call.",
      },
    ],
    process: [
      { title: "Map the call flows", text: "We document the calls your team handles most, the questions asked and the actions taken." },
      { title: "Script and configure", text: "The voice agent is scripted for your brand voice, trained on your policies and connected to your systems." },
      { title: "Test with real scenarios", text: "We run test calls against realistic situations, including edge cases and handoff triggers." },
      { title: "Launch and monitor", text: "The agent goes live with dashboards for call volume, resolution rate and escalation reasons." },
    ],
    faqs: [
      { q: "What is an AI voice agent?", a: "An AI voice agent is a phone-based assistant that answers calls, understands spoken requests using speech recognition and language models, and either resolves them or routes them to your team with a summary." },
      { q: "Can the voice agent handle multiple languages?", a: "Yes. We configure language support based on your caller demographics. The agent detects the language and responds accordingly." },
      { q: "What happens when the agent can't answer a question?", a: "The agent follows handoff rules: it transfers the call to a person and passes along a summary of the conversation so far." },
      { q: "Does it integrate with our existing phone system?", a: "In most cases, yes. We integrate through SIP trunking, cloud telephony APIs or your existing contact centre platform." },
      { q: "How is the voice agent different from an IVR?", a: "An IVR uses fixed menus and button presses. A voice agent understands natural speech, asks follow-up questions and can take actions like booking or looking up records." },
    ],
    cta: { title: "Let your phone lines work around the clock", text: "Tell us about your call volumes and we will scope a voice agent that handles the calls your team doesn't need to." },
  },

  "ai-chatbots": {
    slug: "ai-chatbots",
    seoDescription:
      "Conversational AI chatbots that qualify leads, answer set FAQs, collect requests and guide visitors to the next step, on your website and messaging apps.",
    // Distinct intent from /services/rag-chatbots: scripted lead and FAQ
    // conversations, not answers retrieved from documents.
    metaTitle: "AI Chatbots for Lead Qualification & FAQs",
    headline: "AI Chatbots for",
    headlineAccent: "lead qualification and FAQs.",
    description:
      "Conversational assistants for a defined purpose: qualifying a lead, answering set FAQs, collecting a request or guiding a visitor to the right next step — across your website and messaging channels.",
    benefits: [
      {
        icon: "message",
        title: "Lead qualification on autopilot",
        text: "The chatbot asks the right questions, scores the visitor and routes qualified leads to your sales team with the conversation attached.",
      },
      {
        icon: "workflow",
        title: "Scripted and guided flows",
        text: "Every conversation follows a designed path. The bot handles branching logic, validates inputs and collects structured data.",
      },
      {
        icon: "phone",
        title: "Human escalation built in",
        text: "When a visitor asks for a person or the conversation reaches a boundary, the bot hands off to your team with full context.",
      },
      {
        icon: "globe",
        title: "Multi-channel deployment",
        text: "One chatbot across your website, WhatsApp, Facebook Messenger and other channels your customers already use.",
      },
    ],
    process: [
      { title: "Define the conversation scope", text: "We identify the top conversations — lead capture, FAQ handling, request intake — and map each flow." },
      { title: "Design and build", text: "The chatbot is scripted with your brand voice, integrated with your CRM and tested across channels." },
      { title: "Train and test", text: "We run conversations against real scenarios, refine responses and validate the escalation paths." },
      { title: "Deploy and iterate", text: "The bot goes live with analytics. We review conversation logs and improve flows based on real usage." },
    ],
    faqs: [
      { q: "What is an AI chatbot?", a: "An AI chatbot is a conversational assistant that handles defined conversations on your website or messaging channels — qualifying leads, answering FAQs, collecting requests and routing visitors." },
      { q: "How is a chatbot different from a RAG chatbot?", a: "A chatbot follows scripted flows for a defined purpose. A RAG chatbot retrieves answers from your documents and cites sources. We build both depending on what the conversation needs." },
      { q: "Can the chatbot hand off to a live agent?", a: "Yes. Escalation rules are built in — the bot transfers the conversation with a summary when a visitor requests a person or reaches a topic outside its scope." },
      { q: "What channels does it work on?", a: "Website chat, WhatsApp, Facebook Messenger, SMS and other messaging platforms. The same logic runs across all channels." },
      { q: "How long does it take to launch?", a: "Scope-dependent, but most chatbot projects reach a testable version within two to four weeks after discovery." },
    ],
    cta: { title: "Put your first line of support on autopilot", text: "Tell us about the conversations you want automated and we will scope a chatbot that handles them." },
  },

  "rag-chatbots": {
    slug: "rag-chatbots",
    seoDescription:
      "RAG chatbots that answer from your approved documents, cite the passage they used, and say so when they can't find an answer. Built by AsNexa.",
    // Distinct intent from /services/ai-chatbots: answers retrieved from your
    // documents with citations, not scripted flows.
    metaTitle: "RAG Chatbots That Cite Your Documents",
    headline: "RAG Chatbots that",
    headlineAccent: "cite answers from your documents.",
    description:
      "Assistants that retrieve answers from your approved documents, cite the passage they drew from and say so when they cannot find an answer — giving your team and customers reliable, source-backed information.",
    benefits: [
      {
        icon: "library",
        title: "Approved-source retrieval",
        text: "The assistant retrieves answers only from your approved documents, policies and knowledge base — not from the open web.",
      },
      {
        icon: "compass",
        title: "Citations to the passage",
        text: "Every answer includes a reference to the source document and section, so users can verify and read further.",
      },
      {
        icon: "workflow",
        title: "Content update workflow",
        text: "When your documents change, the knowledge base updates on a schedule or on demand — keeping answers current.",
      },
      {
        icon: "plug",
        title: "Access control and audit",
        text: "Role-based access controls ensure users see only the sources they are authorised for. Every query and answer is logged.",
      },
    ],
    process: [
      { title: "Audit the knowledge base", text: "We review your documents, identify gaps and structure the sources for retrieval." },
      { title: "Build the retrieval pipeline", text: "Documents are indexed with embeddings, chunked for accuracy and connected to the language model." },
      { title: "Test answer quality", text: "We run evaluation suites against known questions to measure accuracy, citation quality and refusal on out-of-scope queries." },
      { title: "Deploy and maintain", text: "The assistant goes live with monitoring. We set up content refresh pipelines and drift alerts." },
    ],
    faqs: [
      { q: "What is a RAG chatbot?", a: "RAG stands for Retrieval-Augmented Generation. A RAG chatbot retrieves relevant passages from your approved documents before generating an answer, so responses are grounded in your actual content rather than general knowledge." },
      { q: "What types of documents can it use?", a: "PDFs, Word documents, web pages, wiki articles, help centre content, internal policies — essentially any text-based source your organisation approves." },
      { q: "What happens when the answer is not in the documents?", a: "The assistant says it cannot find the answer rather than guessing. This is a core design principle — no hallucinated answers on topics outside the approved sources." },
      { q: "How do citations work?", a: "Each answer includes a reference to the source document, section and, where possible, the specific passage. Users can click through to verify." },
      { q: "Can different users see different sources?", a: "Yes. Role-based access controls restrict which documents each user group can query, so sensitive content stays within the right audience." },
    ],
    cta: { title: "Give your team answers they can trust", text: "Tell us about your documents and use case and we will scope a RAG assistant that answers from your approved sources." },
  },

  "ai-automation": {
    slug: "ai-automation",
    seoDescription:
      "AI workflow automation that reads, sorts and routes information between your tools, from lead routing to document extraction, with a person on key steps.",
    headline: "AI Automation that",
    headlineAccent: "moves work between your tools.",
    description:
      "Workflows that read, sort and route information between your tools — with a person reviewing the steps that matter. From lead routing to document extraction to approval chains.",
    benefits: [
      {
        icon: "workflow",
        title: "Lead and ticket routing",
        text: "Incoming leads, tickets and requests are classified, scored and routed to the right team or queue automatically.",
      },
      {
        icon: "library",
        title: "Document data extraction",
        text: "AI reads invoices, contracts, forms and reports, pulls structured data and writes it into your systems — no manual re-keying.",
      },
      {
        icon: "compass",
        title: "Human review checkpoints",
        text: "Consequential actions go through approval gates. A person reviews, edits or approves before the workflow continues.",
      },
      {
        icon: "plug",
        title: "Cross-system orchestration",
        text: "Workflows connect your CRM, ERP, help desk, email and file storage so data flows without copy-paste between tabs.",
      },
    ],
    process: [
      { title: "Map the workflow", text: "We document the steps, the systems involved and the decisions that require a person." },
      { title: "Design the automation", text: "Triggers, conditions, actions and review gates are designed and connected to your tools." },
      { title: "Build and test", text: "The workflow is built, tested against real data and refined based on edge cases." },
      { title: "Launch and optimise", text: "The automation goes live with monitoring. We track processing volume, error rates and time saved." },
    ],
    faqs: [
      { q: "What is AI automation?", a: "AI automation uses language models and machine learning to handle tasks that previously required a person to read, classify, extract or route information — with human review where the stakes are high." },
      { q: "How is this different from traditional automation?", a: "Traditional automation follows fixed rules. AI automation understands unstructured content — emails, documents, images — and makes classification decisions that rules-based systems cannot." },
      { q: "What tools can it connect to?", a: "CRMs, ERPs, help desks, email, cloud storage, databases and most tools with an API. We confirm integrations during discovery." },
      { q: "What if the AI makes a mistake?", a: "Human review checkpoints catch errors before they become actions. The system is designed so consequential steps require approval." },
      { q: "How do you measure the value?", a: "We agree a baseline metric — time per task, error rate, throughput — before build, and measure the improvement after launch." },
    ],
    cta: { title: "Stop moving data between tools by hand", text: "Tell us about the workflow you want automated and we will scope a system that handles it." },
  },

  "mcp-integrations": {
    slug: "mcp-integrations",
    seoDescription:
      "Model Context Protocol servers that give AI assistants scoped, auditable access to your tools and data, so agents can act inside the systems you use.",
    headline: "MCP Integrations that",
    headlineAccent: "connect AI to your tools.",
    description:
      "Model Context Protocol servers that give AI assistants scoped, auditable access to your tools and data — so agents can read, write and act inside the systems your team already uses.",
    benefits: [
      {
        icon: "plug",
        title: "Custom MCP servers",
        text: "We build MCP servers tailored to your tools — CRM, ERP, help desk, databases — giving AI assistants the access they need and nothing more.",
      },
      {
        icon: "workflow",
        title: "Scoped tool permissions",
        text: "Every tool call is scoped to what the agent needs. Read-only where appropriate, write access where approved, with role-based controls.",
      },
      {
        icon: "library",
        title: "Full audit trail",
        text: "Every tool call, its parameters and its result are logged. You know exactly what the AI did, when and on whose behalf.",
      },
      {
        icon: "compass",
        title: "Connector maintenance",
        text: "APIs change. We maintain your MCP servers so they stay current with vendor updates, schema changes and new tool versions.",
      },
    ],
    process: [
      { title: "Inventory the tools", text: "We document which systems the AI needs to access, what operations are required and who approves." },
      { title: "Design the access layer", text: "MCP servers are designed with scoped permissions, rate limits and logging built in." },
      { title: "Build and test", text: "Servers are built, tested against real scenarios and validated for security and correctness." },
      { title: "Deploy and maintain", text: "Servers go live with monitoring. We handle vendor API changes and add new tools as needed." },
    ],
    faqs: [
      { q: "What is MCP?", a: "MCP (Model Context Protocol) is an open standard that lets AI assistants connect to external tools and data sources through a consistent, secure interface — developed by Anthropic and adopted across the industry." },
      { q: "Why use MCP instead of direct API integrations?", a: "MCP provides a standard interface with built-in scoping, logging and permission controls. Direct integrations work but lack the structured access control and auditability that MCP provides by design." },
      { q: "What tools can MCP connect to?", a: "Any tool with an API: CRMs, ERPs, databases, help desks, file storage, communication platforms and custom internal systems." },
      { q: "Is MCP secure?", a: "MCP servers enforce scoped permissions, so the AI only accesses what it needs. All tool calls are logged with full parameters and results for auditing." },
      { q: "What happens when a vendor changes their API?", a: "We monitor for breaking changes and update your MCP servers so the integration keeps working without disrupting your AI workflows." },
    ],
    cta: { title: "Give your AI assistants the tools they need", text: "Tell us which systems your AI needs to access and we will scope the MCP servers to connect them." },
  },

  "ai-consulting": {
    slug: "ai-consulting",
    seoDescription:
      "AI consulting workshops and prototypes that find where AI fits your operations, then a production build for the use cases worth pursuing. One team.",
    headline: "AI Consulting &",
    headlineAccent: "Custom AI Solutions.",
    description:
      "Workshops and prototypes to find where AI fits your operations, then a custom build for the use cases worth pursuing. Strategy, proof-of-concept and production — from one team.",
    benefits: [
      {
        icon: "compass",
        title: "Opportunity mapping",
        text: "We work with leadership and process owners to find where AI returns the most, based on your data, operations and goals.",
      },
      {
        icon: "brain",
        title: "Proof-of-concept builds",
        text: "Before a full build, we prototype the top use cases against real data so you can evaluate feasibility and value.",
      },
      {
        icon: "workflow",
        title: "Build vs. buy guidance",
        text: "Not everything needs a custom build. We advise on when to use off-the-shelf tools and when a custom solution is worth the investment.",
      },
      {
        icon: "plug",
        title: "End-to-end delivery",
        text: "From strategy through production, one team handles consulting, build, integration and support — no handoff between vendors.",
      },
    ],
    process: [
      { title: "Discovery workshops", text: "Sessions with leadership and teams to understand operations, pain points and goals." },
      { title: "Opportunity assessment", text: "We rank use cases by impact, feasibility and data readiness, with a recommended roadmap." },
      { title: "Proof of concept", text: "The top use cases are prototyped and tested against real scenarios before committing to a full build." },
      { title: "Production build", text: "Approved use cases move to production with the same team, same context, no re-explaining." },
    ],
    faqs: [
      { q: "What does AI consulting include?", a: "Discovery workshops, opportunity mapping, data readiness assessment, proof-of-concept builds and a roadmap with prioritised use cases — all leading to a decision on what to build." },
      { q: "Do we need to have AI experience to start?", a: "No. The consulting engagement is designed to meet you where you are, whether you are exploring AI for the first time or looking to scale existing initiatives." },
      { q: "What if the conclusion is that AI is not the right fit?", a: "That is a valid outcome. We will tell you if a use case is better served by traditional automation, a process change or no change at all." },
      { q: "Can you build what you recommend?", a: "Yes. We handle consulting, build and support with the same team — so the people who understand your problem are the ones building the solution." },
      { q: "How long does the consulting phase take?", a: "Typically two to four weeks for discovery and opportunity mapping. Proof-of-concept timelines depend on the use cases selected." },
    ],
    cta: { title: "Find where AI fits your business", text: "Book a discovery call and we will map the opportunities, assess readiness and scope the work worth doing." },
  },

  "web-development": {
    slug: "web-development",
    seoDescription:
      "Fast, accessible marketing sites, customer portals and web apps on a modern, maintainable stack, from landing pages to dashboards and e-commerce builds.",
    headline: "Web Development that",
    headlineAccent: "ships fast and scales.",
    description:
      "Fast, accessible marketing sites, portals and web apps built on a modern, maintainable stack. From marketing pages to customer dashboards to full e-commerce builds.",
    benefits: [
      {
        icon: "globe",
        title: "Marketing sites and portals",
        text: "High-performance sites that load fast, rank well and give visitors a clear path to action. Built with accessibility and SEO from the start.",
      },
      {
        icon: "layout",
        title: "Customer dashboards",
        text: "Authenticated portals where your customers manage accounts, view data and interact with your services.",
      },
      {
        icon: "server",
        title: "CMS and e-commerce",
        text: "Content-managed sites and online stores built on modern platforms, designed for your team to update without touching code.",
      },
      {
        icon: "workflow",
        title: "AI-ready architecture",
        text: "Every site we build is designed to integrate with AI features — chatbots, voice agents, search and automation — when you are ready.",
      },
    ],
    process: [
      { title: "Discovery and planning", text: "We define the site structure, user journeys and technical requirements." },
      { title: "Design and prototype", text: "Visual design and interactive prototypes, reviewed and refined before development begins." },
      { title: "Build and test", text: "Development in short cycles with performance, accessibility and SEO testing throughout." },
      { title: "Launch and support", text: "Staged deployment with monitoring. We hand over documentation and can stay on for ongoing development." },
    ],
    faqs: [
      { q: "What tech stack do you use?", a: "We choose the stack per project. Common choices include Next.js, React, TypeScript and Tailwind CSS for the frontend, with headless CMS and serverless backends where appropriate." },
      { q: "Do you build e-commerce sites?", a: "Yes. We build online stores on modern platforms with custom design, payment integration and inventory management." },
      { q: "Is SEO included?", a: "Yes. Performance, semantic HTML, structured data, metadata and accessibility are built in — not added after the fact." },
      { q: "Can you redesign an existing site?", a: "Yes. We can rebuild an existing site on a modern stack, migrate content and improve performance without losing search rankings." },
      { q: "Do you provide ongoing support?", a: "Yes. We offer support plans for maintenance, content updates and feature additions after launch." },
    ],
    cta: { title: "Build a site that works as hard as your team", text: "Tell us about your project and we will scope a build that fits your goals, timeline and budget." },
  },

  "mobile-app-development": {
    slug: "mobile-app-development",
    seoDescription:
      "iOS and Android apps from first prototype to store release, cross-platform or native, sharing code where it makes sense and built for real usage.",
    headline: "Mobile Apps from",
    headlineAccent: "prototype to store.",
    description:
      "iOS and Android apps, from first prototype to store release, sharing code where it makes sense. Cross-platform or native, built for real users and real usage patterns.",
    benefits: [
      {
        icon: "smartphone",
        title: "Cross-platform or native",
        text: "We build with React Native for shared codebases or native Swift and Kotlin when the use case demands platform-specific performance.",
      },
      {
        icon: "workflow",
        title: "Offline-friendly flows",
        text: "Apps that work reliably on poor connections — syncing data when connectivity returns without losing user progress.",
      },
      {
        icon: "globe",
        title: "Store submission support",
        text: "We handle App Store and Google Play submission, review guidelines and the iteration cycle to get your app approved and published.",
      },
      {
        icon: "plug",
        title: "Backend and API integration",
        text: "The app connects to your existing backend, APIs and third-party services — or we build the backend alongside it.",
      },
    ],
    process: [
      { title: "Define and design", text: "We map user flows, design the interface and build an interactive prototype for testing." },
      { title: "Develop", text: "Iterative development with regular builds for testing on real devices." },
      { title: "Test and refine", text: "QA across devices, OS versions and network conditions. Beta testing with real users." },
      { title: "Launch and iterate", text: "Store submission, monitoring and post-launch iterations based on analytics and user feedback." },
    ],
    faqs: [
      { q: "Do you build for both iOS and Android?", a: "Yes. We build for both platforms, either with shared code using React Native or with separate native builds when needed." },
      { q: "How long does a mobile app take to build?", a: "Scope-dependent. A focused MVP can reach beta in six to eight weeks; more complex apps take longer. We agree milestones after discovery." },
      { q: "Can the app integrate with AI features?", a: "Yes. We build mobile apps with AI chatbots, voice agents and smart features integrated from the start or added later." },
      { q: "Do you handle app store submissions?", a: "Yes. We manage the submission process, handle review feedback and iterate until the app is approved." },
      { q: "What about post-launch updates?", a: "We offer ongoing development and support for feature additions, bug fixes and OS version updates." },
    ],
    cta: { title: "Take your product mobile", text: "Tell us about the app you need and we will scope a build from prototype to store release." },
  },
};

export const servicePageBySlug = (slug: string): ServicePageData | undefined =>
  servicePages[slug];
