/**
 * Copy and media for the bespoke /industries/marketing page.
 *
 * Images: every slot is used exactly once on the page, and none repeats an
 * image from another industry page. Local files live in
 * public/industries/marketing/ (converted from public/agentic-ai/new);
 * `photo` keys resolve through src/content/photos.json (synced from Unsplash
 * by scripts/unsplash-sync.mjs, credited on the page).
 *
 * The three market figures in `marketingRole` are published third-party
 * research, each with its source linked on the page. Every other number
 * describes how we work, not a claim about clients.
 */

import type { FinanceMedia } from "./finance";

const LOCAL = "/industries/marketing";

export type MarketingMedia = FinanceMedia;

export const marketingHero = {
  eyebrow: "AI for the marketing industry",
  title: "Custom AI marketing software that turns every signal into growth",
  accentWords: 3,
  lead:
    "We design and build AI marketing platforms for brands, agencies and growth teams: automation that runs campaigns end to end, analytics that tie spend to revenue, and personalisation that adapts to each customer in real time. Your strategists stay in charge. The software does the repetitive work.",
  note: "Built around your funnel, your data and your brand voice.",
  media: { src: `${LOCAL}/event-api-console.webp`, alt: "" },
  inset: { src: `${LOCAL}/genai-phone-hub.webp`, alt: "" },
  chips: [
    { label: "Audience segment · 12,480 matched", tone: "accent" },
    { label: "Email variant B · +18% opens (test)", tone: "pink" },
    { label: "Budget shifted → best-ROAS channel", tone: "violet" },
  ],
  assistant: { src: `${LOCAL}/chatbot-assistant.webp`, alt: "" },
};

export const marketingIntro = {
  eyebrow: "Why custom",
  title: "Transforming brands with custom marketing software",
  highlight: "custom marketing software",
  paragraphs: [
    "Most marketing teams run on a dozen tools that were never designed to talk to each other. Data sits in silos, reports are rebuilt by hand every Monday and personalisation stops at a first name in an email. We build the connective layer: software shaped around how your team actually plans, launches and measures.",
    "From workflow automation and personalisation engines to real-time analytics and omnichannel orchestration, every system starts with your process and your numbers. We add AI where it removes real effort, and keep people in the loop wherever brand judgement matters.",
  ],
  media: { photo: "mkt-intro", alt: "Colourful sticky notes pinned to a campaign planning board" } as MarketingMedia,
};

/** Decorative statement band: text wraps the organic SVG shape (technique 5). */
export const marketingManifesto = {
  eyebrow: "Our point of view",
  statement:
    "Great marketing is still a human craft. AI should take the spreadsheets, the copy-paste and the guesswork off the table, so your team spends its week on ideas, not admin.",
  media: { photo: "mkt-blob", alt: "A person studying a wall covered in yellow sticky notes" } as MarketingMedia,
};

/** Published research, linked on the page. */
export const marketingRole = {
  eyebrow: "The state of play",
  title: "The role of AI in modern marketing operations",
  highlight: "modern marketing operations",
  lead:
    "AI is changing how brands plan, run and measure campaigns. The research is clear that the gap between teams who build on it and teams who bolt it on is widening.",
  stats: [
    {
      value: 66,
      suffix: "%",
      label: "of marketers globally already use AI in their role, rising to 74% in the US.",
      source: "HubSpot, AI Trends for Marketers 2025",
      href: "https://blog.hubspot.com/marketing/state-of-ai-report",
    },
    {
      value: 15,
      prefix: "5–",
      suffix: "%",
      label: "of total marketing spend: the productivity gain generative AI could unlock in marketing.",
      source: "McKinsey, How generative AI can boost consumer marketing",
      href: "https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights/how-generative-ai-can-boost-consumer-marketing",
    },
    {
      value: 15,
      prefix: "3–",
      suffix: "%",
      label: "revenue uplift reported by companies that invest in AI across marketing and sales.",
      source: "McKinsey, AI-powered marketing and sales reach new heights",
      href: "https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights/ai-powered-marketing-and-sales-reach-new-heights-with-generative-ai",
    },
  ],
};

export const marketingChallenges = {
  eyebrow: "Overcoming key barriers",
  title: "Solving the marketing problems that off-the-shelf tools leave behind",
  items: [
    {
      title: "Unclear marketing ROI",
      body: "Spend lives in ad platforms, leads in the CRM and revenue in finance. Without one view, nobody can say which campaign actually paid off. We build attribution and analytics that join every channel to revenue, so budget follows results instead of opinions.",
      media: { photo: "mkt-ch-roi", alt: "A laptop showing marketing performance charts" } as MarketingMedia,
    },
    {
      title: "Manual reporting and dashboards",
      body: "Analysts lose days exporting CSVs and pasting them into slides. Automated pipelines pull from every source on a schedule and publish dashboards that are always current, with plain-language summaries written for leadership.",
      media: { photo: "mkt-ch-reporting", alt: "Hands typing on a laptop with a data spreadsheet open" } as MarketingMedia,
    },
    {
      title: "Personalisation that doesn't scale",
      body: "Hand-built segments go stale within weeks. Models that score intent and predict the next best message keep every audience fresh, and adapt offers on site, in email and in ads without a new brief each time.",
      media: { photo: "mkt-ch-personalise", alt: "A woman shopping on her phone with a card in hand" } as MarketingMedia,
    },
    {
      title: "Content production bottlenecks",
      body: "Every channel wants more variants, sizes and languages than the team can produce. Generative workflows draft copy and assets inside your brand rules, route them for approval and publish the winners.",
      media: { photo: "mkt-ch-content", alt: "A camera, monitor and microphone set up for recording" } as MarketingMedia,
    },
    {
      title: "Patchy performance tracking",
      body: "Broken UTMs, missing events and ad-blocked pixels leave holes in the data. We implement server-side tracking, event validation and anomaly alerts, so you find out about a broken funnel in minutes, not at month end.",
      media: { photo: "mkt-ch-tracking", alt: "A person holding printed performance charts over a laptop" } as MarketingMedia,
    },
    {
      title: "Slow time to insight",
      body: "By the time the report lands, the campaign is over. Natural-language analytics let anyone on the team ask a question of live data and get a chart and an answer back in seconds.",
      media: { photo: "mkt-ch-insights", alt: "Two colleagues discussing ideas at a whiteboard" } as MarketingMedia,
    },
    {
      title: "Blunt email segmentation",
      body: "One newsletter to the whole list trains people to ignore you. Behavioural segmentation and send-time optimisation put the right message in front of each subscriber when they are most likely to act.",
      media: { photo: "mkt-ch-email", alt: "An email inbox open on a laptop" } as MarketingMedia,
    },
  ],
};

export const marketingSolutions = {
  eyebrow: "What we build",
  title: "AI-driven marketing software that powers business growth",
  highlight: "AI-driven marketing software",
  lead:
    "Each platform is built for your stack, your data and your brand. Start with the workflow that hurts most, prove the result, then extend.",
  items: [
    {
      title: "Marketing automation platforms",
      body: "Unify campaign workflows that today span five tools into one orchestrated system: triggers, journeys, approvals and launches that run on time without manual hand-offs.",
      media: { photo: "mkt-sol-automation", alt: "A person working on a laptop at a desk" } as MarketingMedia,
    },
    {
      title: "Marketing analytics and attribution",
      body: "Dashboards and multi-touch attribution that join ad spend, web behaviour, CRM stages and revenue, with AI summaries that explain what changed and why.",
      media: { src: `${LOCAL}/campaign-dashboard.webp`, alt: "An analytics dashboard with order totals, a conversion funnel and recent activity" } as MarketingMedia,
    },
    {
      title: "Programmatic and bid optimisation",
      body: "Bidding and budget engines that rebalance spend across channels in near real time, guided by your margin targets rather than a platform's defaults.",
      media: { photo: "mkt-sol-bidding", alt: "Digital billboards lit up in Times Square at night" } as MarketingMedia,
    },
    {
      title: "Email and lifecycle marketing",
      body: "Behaviour-driven journeys, predictive send times and AI-assisted copy that keep every message relevant from welcome series to win-back.",
      media: { photo: "mkt-sol-email", alt: "A laptop on a dark desk beside a lamp and a coffee cup" } as MarketingMedia,
    },
    {
      title: "Social media management",
      body: "Plan, publish and measure across every network from one place, with AI that drafts posts, suggests timing and flags conversations worth joining.",
      media: { photo: "mkt-sol-social", alt: "Instagram and other social apps on a smartphone screen" } as MarketingMedia,
    },
    {
      title: "Generative content studios",
      body: "On-brand copy, images and video variants produced inside your guidelines, reviewed by your team and pushed straight into your CMS and ad accounts.",
      media: { src: `${LOCAL}/content-cms-editor.webp`, alt: "A CMS entry editor beside a live preview of the published product page" } as MarketingMedia,
    },
    {
      title: "Marketing CRM and customer data",
      body: "A single customer view that merges web, app, email and sales data, with lead scoring and segments your whole team can trust.",
      media: { photo: "mkt-sol-crm", alt: "Customer team members wearing headsets in a bright office" } as MarketingMedia,
    },
    {
      title: "Conversational and voice assistants",
      body: "Chat and voice agents that answer product questions, qualify leads and book demos around the clock, then hand off to your team with full context.",
      media: { src: `${LOCAL}/voice-assistant.webp`, alt: "A hand holding a phone running a voice assistant" } as MarketingMedia,
    },
    {
      title: "Personalisation and loyalty engines",
      body: "Recommendations, dynamic offers and reward logic that respond to each customer's behaviour on site, in app and at checkout.",
      media: { src: `${LOCAL}/personalised-storefront.webp`, alt: "An online storefront showing a personalised product grid with filters" } as MarketingMedia,
    },
    {
      title: "Agency operations software",
      body: "Client workspaces, approvals, resourcing and billing tied to campaign performance, so agencies see profit per client, not just hours logged.",
      media: { photo: "mkt-sol-agency", alt: "A team planning with sticky notes on a table" } as MarketingMedia,
    },
  ],
};

/** How an engagement runs: a pinned scroll story. */
export const marketingEngagement = {
  eyebrow: "How we deliver",
  title: "Custom marketing software development services",
  lead: "One team from first workshop to scale-up, so nothing gets lost between strategy and code.",
  steps: [
    {
      title: "Strategy and discovery",
      body: "We map your funnel, your data sources and the hours your team loses every week, then rank the opportunities by impact and effort.",
      media: { photo: "mkt-eng-strategy", alt: "People writing on yellow sticky notes in a workshop" } as MarketingMedia,
    },
    {
      title: "Product design and build",
      body: "Designers and engineers ship a working first version in weeks, tested with your marketers rather than presented to them.",
      media: { photo: "mkt-eng-build", alt: "Lines of code on a dark screen" } as MarketingMedia,
    },
    {
      title: "Martech integration",
      body: "We connect your CRM, CDP, ad platforms, analytics and CMS through clean APIs and webhooks, so data moves once and stays consistent.",
      media: { photo: "mkt-eng-integrate", alt: "Network cables plugged into a patch panel" } as MarketingMedia,
    },
    {
      title: "Data and model engineering",
      body: "Pipelines, warehouses and models for scoring, forecasting and generation, with evaluations and guardrails that keep outputs on brand.",
      media: { photo: "mkt-eng-data", alt: "A monitoring dashboard with live metrics" } as MarketingMedia,
    },
    {
      title: "Launch, measure and scale",
      body: "We release in stages, measure against the metric we agreed up front and keep improving the system as your campaigns grow.",
      media: { photo: "mkt-eng-scale", alt: "A long-exposure rocket launch arcing over water at night" } as MarketingMedia,
    },
  ],
};

export const marketingStakeholders = {
  eyebrow: "Who we build for",
  title: "Tailored AI marketing solutions for the people who own growth",
  items: [
    {
      title: "Digital and advertising agencies",
      body: "Run more clients on the same team with automated reporting, creative variants and margin-aware media buying.",
      media: { photo: "mkt-who-agency", alt: "Two people working at monitors in a creative studio" } as MarketingMedia,
    },
    {
      title: "CRM and lifecycle managers",
      body: "Segments, journeys and lead scores that update themselves, so every customer gets the right next message.",
      media: { photo: "mkt-who-crm", alt: "A man in a suit smiling while working on a laptop" } as MarketingMedia,
    },
    {
      title: "Product marketing managers",
      body: "Launch faster with market research, positioning drafts and sales enablement content generated from your own sources.",
      media: { photo: "mkt-who-pmm", alt: "A speaker presenting a product on stage at a conference" } as MarketingMedia,
    },
  ],
};

export const marketingSectors = {
  eyebrow: "Marketing disciplines",
  title: "AI-powered software for every marketing discipline",
  lead: "Every discipline has its own data, rhythm and definition of a good week. Hover or tap a card to see what we build for it.",
  items: [
    {
      title: "Social media marketing",
      body: "Publishing calendars, AI caption drafts, social listening and engagement analytics across every network.",
      media: { photo: "mkt-sec-social", alt: "A phone on a tripod surrounded by ring lights" } as MarketingMedia,
    },
    {
      title: "Influencer marketing",
      body: "Creator discovery, fit scoring, contract tracking and campaign ROI in one workspace.",
      media: { photo: "mkt-sec-influencer", alt: "Two ring lights on stands beside a window" } as MarketingMedia,
    },
    {
      title: "Email marketing",
      body: "Predictive segments, send-time optimisation and generated variants tested automatically.",
      media: { photo: "mkt-sec-email", alt: "Hands typing on a laptop" } as MarketingMedia,
    },
    {
      title: "Content marketing",
      body: "Briefs, outlines and drafts grounded in your research, with editorial review built in.",
      media: { photo: "mkt-sec-content", alt: "A laptop, a mug, a notepad and a phone on a wooden desk" } as MarketingMedia,
    },
    {
      title: "SEO and AI search",
      body: "Technical audits, content gap analysis and visibility tracking for search engines and AI answer engines.",
      media: { photo: "mkt-sec-seo", alt: "A search engine home page on a computer screen" } as MarketingMedia,
    },
    {
      title: "Performance and paid media",
      body: "Cross-channel budget pacing, creative testing and anomaly alerts for every ad account.",
      media: { photo: "mkt-sec-ppc", alt: "Performance analytics graphs on a laptop screen" } as MarketingMedia,
    },
  ],
};

export const marketingBenefits = {
  eyebrow: "What you can optimise",
  title: "Key benefits of partnering with AsNexa for marketing software",
  items: [
    { title: "Faster campaign execution", body: "Automated workflows replace manual set-up, so launches take hours instead of days." },
    { title: "Decisions grounded in data", body: "One trusted view of spend, engagement and revenue, updated as it happens." },
    { title: "Personal at any scale", body: "Every customer sees offers and messages shaped by their own behaviour." },
    { title: "More content, same team", body: "Generative workflows multiply output while your editors keep the final say." },
    { title: "Lower acquisition cost", body: "Budgets move towards what converts, and wasted spend gets flagged early." },
    { title: "Privacy by design", body: "Consent, data residency and access controls are built in, not bolted on." },
  ],
};

export const marketingSegments = {
  eyebrow: "Who we work with",
  title: "Explore the range of marketing businesses we support",
  items: [
    { title: "Startups", body: "Get a first marketing platform live fast: a focused MVP that proves the loop and the analytics to show it working before the next raise." },
    { title: "Scale-ups", body: "Growth exposes every manual process. We automate campaign operations and unify reporting before tool sprawl slows you down." },
    { title: "Small and mid-sized businesses", body: "Enterprise-grade automation sized for a lean team, without an enterprise budget or a year-long roll-out." },
    { title: "Enterprises", body: "Governed data layers, multi-brand orchestration and AI that clears security, privacy and procurement review." },
  ],
};

export const marketingStack = {
  eyebrow: "Technology",
  title: "Expertise in advanced development technologies",
  tabs: [
    { label: "AI and ML", items: ["Claude", "GPT", "Gemini", "Llama", "Mistral", "Whisper", "Stable Diffusion", "LangGraph", "OpenAI Agents SDK", "scikit-learn", "PyTorch"] },
    { label: "Martech", items: ["HubSpot", "Salesforce Marketing Cloud", "Klaviyo", "Braze", "Segment", "GA4", "Mixpanel", "Meta Marketing API", "Google Ads API", "LinkedIn Marketing API"] },
    { label: "Data", items: ["PostgreSQL", "pgvector", "BigQuery", "Snowflake", "Redis", "Kafka", "dbt", "Airflow"] },
    { label: "Backend", items: ["Python", "FastAPI", "Node.js", "TypeScript", "GraphQL", "REST", "Webhooks"] },
    { label: "Frontend", items: ["Next.js", "React", "Tailwind CSS", "React Native"] },
    { label: "Cloud", items: ["AWS", "Google Cloud", "Azure", "Cloudflare", "Docker", "Kubernetes"] },
  ],
};

export const marketingCta = {
  mid: {
    eyebrow: "Let's build it together",
    title: "Build your marketing software with a team that speaks campaign",
    body: "Tell us the workflow that eats your team's week. We'll map it, show where AI helps and where it shouldn't, and scope a first phase you can measure.",
    media: { photo: "mkt-cta-mid", alt: "" } as MarketingMedia,
  },
  final: {
    title: "Show us the campaign problem you want solved",
    body: "Ready to automate workflows, personalise campaigns and prove marketing ROI? Talk to the engineers who will build it.",
    media: { photo: "mkt-cta-final", alt: "" } as MarketingMedia,
  },
};

export const marketingFaq = [
  {
    q: "What is marketing software development and how does it support growth?",
    a: "It is the design and build of the systems a marketing team runs on: campaign automation, analytics, CRM and content operations. Off-the-shelf tools make you adopt their process. Custom software fits your funnel, your data and your reporting, which is where the compounding return comes from.",
  },
  {
    q: "How does AI marketing software improve campaign ROI?",
    a: "By connecting spend to revenue, moving budget towards what converts, personalising messages to each customer and cutting the manual work around every launch. You see what is working sooner and act on it faster.",
  },
  {
    q: "Why build custom marketing software instead of using existing tools?",
    a: "Most teams should keep the tools that work and build only the missing layer: the integrations, models and workflows that are specific to their business. We help you decide what to buy, what to build and how to connect the two.",
  },
  {
    q: "Can you integrate with HubSpot, Salesforce, GA4 and our ad platforms?",
    a: "Yes. We integrate through official APIs and webhooks with the major CRMs, marketing clouds, analytics tools and ad networks, and use server-side pipelines where browser tracking falls short.",
  },
  {
    q: "Will AI-generated content stay on brand?",
    a: "We ground generation in your brand guidelines, approved examples and product facts, add automated checks for tone and claims, and keep a human approval step before anything is published.",
  },
  {
    q: "How long does a marketing platform build take?",
    a: "A focused first workflow, such as automated reporting or a lead-scoring model, usually reaches a working pilot in a few weeks. Larger platforms are delivered in stages, each with its own success measure.",
  },
  {
    q: "How much does custom marketing software cost?",
    a: "It depends on the workflows, integrations and data involved. After a free consultation we scope a fixed first phase, so you know the cost before you commit.",
  },
  {
    q: "Do you handle data privacy and consent?",
    a: "Yes. We build consent management, data minimisation and regional data residency into the architecture, encrypt data in transit and at rest, and log access so it can be audited.",
  },
];
