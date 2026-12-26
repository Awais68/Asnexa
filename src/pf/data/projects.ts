// ─────────────────────────────────────────────────────────────
// Projects: every case-study page at /projects/[slug] and the
// project count quoted across the site come from this list.
// Kept out of site.ts so modules defined before it there (profile)
// can read the count at load time.
// ─────────────────────────────────────────────────────────────

export type Project = {
  /** URL slug for the case-study page at /projects/[slug]. */
  slug: string;
  title: string;
  /** Short accent line under the title in the portfolio showcase. */
  subtitle?: string;
  category: string;
  tags: string[];
  description: string;
  /** Meta description, 120–160 chars. Falls back to `description`. */
  seoDescription?: string;
  /** Page part of <title>. Defaults to "<title> — Case Study" when that fits 60 chars with the brand, else the bare title. */
  metaTitle?: string;
  /** Live link to the deployed product (omitted for private client work). */
  href?: string;
  github?: string;
  isPrivate?: boolean;
  images?: string[];
  /** General client context, kept deliberately generic for NDA work. */
  client?: string;
  /** Link to a demo video for the project, if available. */
  demoVideo?: string;
  /** Year(s) the project was built / shipped. */
  year?: string;
  /** Clean technology list rendered as the "Tech Stack" section. */
  stack?: string[];
  /** 2–3 sentences on the client's situation before the build. */
  problem?: string;
  /** What was built and the key architecture decisions. */
  solution?: string;
  /** Outcomes + the developer's role. Qualitative, no fabricated metrics. */
  results?: string;
  /** One-line role note shown under Results & Impact. */
  role?: string;
  /** Walkthrough facts checked against the linked public source, not outcome claims. */
  verifiedDetails?: { heading: string; body: string; source: string; sourceLabel: string }[];
  /** Three "What it does" cells in the showcase. Factual labels only. */
  highlights?: { value: string; label: string }[];
  /** Scope figures shown as "By the numbers". Counts of the build itself only, never outcomes we cannot show. */
  metrics?: { value: string; label: string }[];
};

export const projectCategories = [
  "All",
  "AI Tool",
  "Platform",
  "Ecommerce",
  "Dashboard",
  "DevOps",
  "Website",
];

// EDIT ME: swap these placeholders for your own real work. `href` is the live
// link, optional `github` adds a "View on GitHub" icon link, `isPrivate` hides
// the link and shows a "Private client work" label instead.
// `images` is an array of filenames under /public/images/projects/. The first
// image is the thumbnail; all images show in the project detail carousel.
const projectList: Project[] = [
  {
    slug: "ksor-knowledge-system-of-record",
    seoDescription:
      "KSOR keeps company knowledge as governed markdown and serves it to AI agents over MCP, with citations, and declines when the record has no answer.",
    title: "KSOR",
    subtitle: "Knowledge System of Record for AI agents",
    category: "AI Tool",
    tags: ["MCP", "System of Record", "AI Agents", "Governance"],
    description:
      "KSOR is a Knowledge System of Record built as a Forward Deployed Engineer product: a company's knowledge lives as governed markdown, and an MCP server lets Claude, ChatGPT and other AI agents answer from that record with citations. When the record does not cover a question, the agent declines instead of guessing.",
    href: "https://ksor-site-one.vercel.app/",
    github: "https://github.com/Awais68/KSOR",
    year: "2026",
    stack: ["MCP", "TypeScript", "JavaScript", "Markdown", "YAML", "llms.txt"],
    highlights: [
      { value: "MCP", label: "Agent door for Claude & ChatGPT" },
      { value: "Cited", label: "Every answer sourced" },
      { value: "Governed", label: "Approvers per audience" },
    ],
    problem:
      "Teams deploying AI agents had no single source of truth the agents were allowed to answer from. Knowledge sat in scattered docs with no ownership or approval state, so an agent could repeat a draft, an outdated policy, or simply invent an answer.",
    solution:
      "Built KSOR as a repository with two halves: governed markdown under knowledge/ and the serving code under system/. A governance file (.ksor/governance.yaml) defines audiences and approvers, and only approved documents are served. An MCP server acts as the agent door, so Claude, ChatGPT and any MCP-capable client answer from the record with citations and decline when the record is silent. A human docs site renders the same record with a governance ladder, never publishes drafts, and exposes llms.txt for AI crawlers.",
    results:
      "Gives AI agents one governed, citable source to answer from, with an explicit refusal path instead of hallucinated answers. Released publicly with the source on GitHub.",
    role: "Product design and engineering as a Forward Deployed Engineer product: governance model, MCP server and docs site.",
    verifiedDetails: [
      {
        heading: "One record, two interfaces",
        body: "The public repository separates the knowledge record from the code that serves it. Markdown lives under knowledge/, serving code under system/, and audience and approval rules under .ksor/governance.yaml. The human-facing documentation site and the MCP process serve the same record but deploy separately. This makes the source documents portable even if the serving implementation changes.",
        source: "https://github.com/Awais68/KSOR#readme",
        sourceLabel: "Read the repository architecture and deployment guide",
      },
      {
        heading: "An explicit boundary for answers",
        body: "The documented agent interface answers from the record with citations and declines when the record does not cover a question. Governance defines who may approve or withdraw a document for each audience. These are the repository's documented design boundaries; they are not a measured claim about answer accuracy or production adoption.",
        source: "https://github.com/Awais68/KSOR#readme",
        sourceLabel: "Explore the documented governance model",
      },
    ],
    images: [
      "/images/projects/showcase/ksor-home.jpg",
      "/images/projects/showcase/ksor-record.jpg",
    ],
  },
  {
    slug: "axiomra",
    seoDescription:
      "Website for Axiomra, a US custom AI company: a Three.js and GSAP front end, an AI chat assistant, and an Express and MongoDB backend that captures leads.",
    title: "Axiomra",
    subtitle: "Custom AI development agency website",
    category: "AI Tool",
    tags: ["React", "Three.js", "AI Chat", "Lead Capture"],
    description:
      "Axiomra.co is the website for a US-based custom AI development company, built as client work. It pairs a Three.js and GSAP animated front end with an AI chat assistant, WhatsApp contact, and an Express + MongoDB backend that captures leads and powers an admin panel.",
    href: "https://axiomra.co/",
    client: "Axiomra (USA)",
    year: "2026",
    stack: [
      "React 18",
      "Vite",
      "Tailwind CSS",
      "Three.js",
      "GSAP",
      "Framer Motion",
      "Express",
      "MongoDB",
      "Vercel",
    ],
    highlights: [
      { value: "AI chat", label: "Visitor assistant" },
      { value: "Leads", label: "Stored + emailed" },
      { value: "Admin", label: "JWT-secured panel" },
    ],
    problem:
      "A US AI development company needed a site that showed its technical depth at first glance and turned visitors into qualified leads. Contact requests had to be captured reliably and reviewed by the team, not lost in an inbox.",
    solution:
      "Built a React 18 + Vite single-page site with Tailwind, Framer Motion, GSAP and a Three.js scene via React Three Fiber, plus an AI chat assistant and a WhatsApp button. An Express + Mongoose API on Vercel serverless functions stores contact-form leads in MongoDB, sends email notifications, and serves a JWT-protected admin panel. The build runs a CSP check and generates the sitemap automatically.",
    results:
      "Delivered the live axiomra.co site with lead capture, email alerts and an admin panel in production for a US client.",
    role: "Full-stack engineering: front end, 3D and motion, API, database and deployment. Client work; source is private.",
    images: ["/images/projects/showcase/axiomra-home.jpg"],
  },
  {
    slug: "upwork-automation",
    seoDescription:
      "A private Upwork automation that finds jobs, vets clients, scores fit and drafts proposals. Every client-facing action waits for a typed human approval.",
    title: "Upwork Automation",
    subtitle: "Human-approved proposal and client pipeline",
    category: "AI Tool",
    tags: ["AI Agents", "Automation", "Python", "Next.js"],
    description:
      "A private Upwork automation system that finds jobs, verifies clients, scores fit, writes and improves proposals, and tracks everything on a read-only dashboard. Every client-facing action waits for a typed human approval.",
    isPrivate: true,
    client: "Private client",
    year: "2026",
    stack: ["Python", "LLM agents", "Next.js 15", "React 19", "Neon Postgres"],
    highlights: [
      { value: "14", label: "Enforcement guards" },
      { value: "Human", label: "Approval on every send" },
      { value: "0", label: "Unapproved submissions" },
    ],
    problem:
      "Winning work on Upwork meant reading hundreds of listings, checking whether each client was real, and writing a tailored proposal by hand. Full automation was not an option: a bad send wastes Connects and can put the account at risk.",
    solution:
      "Built a three-layer system. A rules layer gives the LLM agents written doctrine for job gates, fit scoring, the proposal writer and humanizer, and the approval grammar. An enforcement layer of 14 stdlib-only Python guards runs scoring, injection and scam scanning, a contact-info firewall, a Connects budget, a letter-overlap check and a hash-chained ledger. A Next.js 15 + React 19 dashboard reads a Neon mirror and cannot submit proposals or spend Connects; client-facing writes need a typed approval such as APPROVE <preview_id>.",
    results:
      "Turns job discovery, client verification and proposal drafting into a reviewed queue while keeping a human on every outbound message.",
    role: "Architecture and engineering of the agents, guard layer and dashboard. Private client work: no public link or source.",
    images: ["/images/projects/showcase/upwork-automation.jpg"],
  },
  {
    slug: "sn-collections",
    seoDescription:
      "A luxury fashion store with an AI support agent that answers from live order, stock and payment data, plus Stripe and cash-on-delivery checkout.",
    title: "SN Collections",
    subtitle: "Luxury fashion store with a 24/7 support agent",
    category: "Ecommerce",
    tags: ["Ecommerce", "AI Agent", "Stripe", "COD"],
    description:
      "SN Collections is a luxury fashion e-commerce store with a built-in AI customer support agent that answers from live order, stock and payment data around the clock. Checkout supports Stripe card payments and cash on delivery.",
    href: "https://sn-collections-e-commerce.vercel.app/",
    github: "https://github.com/Awais68/e-commerce-with-support-agent",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Stripe", "AI Agent", "Tailwind CSS"],
    highlights: [
      { value: "24/7", label: "AI support agent" },
      { value: "Stripe", label: "Card checkout" },
      { value: "COD", label: "Cash on delivery" },
    ],
    problem:
      "A fashion store's customers kept asking the same questions about orders, stock and payments, and answers depended on someone being online. Checkout also had to serve both card buyers and customers who only pay on delivery.",
    solution:
      "Built a Next.js + TypeScript storefront with Stripe checkout and webhook confirmation, NayaPay transaction support, and cash-on-delivery orders. A Customer Agent page lets shoppers ask the agent, which answers from live order, stock and payment data, open a ticket, or track an existing ticket. Accounts hold orders and addresses, and internal APIs handle order lookup, cancellation and dispatch.",
    results:
      "Shipped a live store where routine order and stock questions are answered by the agent at any hour, with ticket escalation for the rest and three payment paths at checkout.",
    role: "Full-stack engineering: storefront, payments, support agent and order APIs.",
    images: [
      "/images/projects/showcase/sn-collections-home.jpg",
      "/images/projects/showcase/sn-collections-support-agent.jpg",
    ],
  },
  {
    slug: "movie-ticket-booking",
    seoDescription:
      "A movie ticket booking site: choose a city and seats for films now showing, reserve early access to upcoming releases, and apply promo codes at checkout.",
    title: "Movie Ticket Booking",
    subtitle: "Movie site with ticket booking and reservations",
    category: "Platform",
    tags: ["Next.js", "Booking", "Entertainment"],
    description:
      "A movie website with ticket booking: pick a city and seats for films now showing, reserve early access to upcoming releases with live countdowns, and apply promo codes at checkout.",
    href: "https://nora-fatehi.vercel.app/",
    github: "https://github.com/Awais68/nora-fatehi",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    highlights: [
      { value: "Seats", label: "City + seat booking" },
      { value: "Countdown", label: "Upcoming releases" },
      { value: "Promo", label: "Codes at checkout" },
    ],
    problem:
      "Moviegoers had to jump between ticketing sites, trailers and social posts to follow a film slate. There was no single place to see what is showing, what is coming, and book a seat.",
    solution:
      "Built a Next.js + TypeScript site with a Now Showing section that books by city and seat through a booking modal, a Coming Soon section with countdowns plus Notify Me and Book Early Access, and an offers ticker whose promo codes apply at checkout. Performance videos, a filterable filmography and a gallery round it out. Pricing is demo pricing.",
    results:
      "Delivered a working booking flow from film selection to seat choice and checkout, with reservations for upcoming releases, deployed live.",
    role: "Design and full-stack implementation.",
    images: [
      "/images/projects/showcase/movie-booking-home.jpg",
      "/images/projects/showcase/movie-booking-now-showing.jpg",
      "/images/projects/showcase/movie-booking-coming-soon.jpg",
    ],
  },
  {
    slug: "leather-erp",
    seoDescription:
      "An ERP for a leather manufacturer that tracks raw hides, materials, production, stock and orders in one system, replacing the spreadsheets the team ran on.",
    title: "Leather ERP",
    subtitle: "ERP for a leather manufacturing company",
    category: "Dashboard",
    tags: ["ERP", "Manufacturing", "Dashboard"],
    description:
      "An ERP system for managing a leather company's operations: raw hides and materials, production, stock and orders in one place instead of spreadsheets.",
    isPrivate: true,
    year: "2026",
    stack: ["ERP", "Dashboard", "Vercel"],
    highlights: [
      { value: "Stock", label: "Materials + goods" },
      { value: "Production", label: "Work tracking" },
      { value: "Orders", label: "One system" },
    ],
    problem:
      "A leather company tracked materials, production and orders across separate spreadsheets and notebooks, so stock levels and order status were hard to see at any moment.",
    solution:
      "Building an ERP that brings inventory, production and order management for the leather business into one application, deployed on Vercel.",
    results:
      "Moves the company's day-to-day operations into a single system. Private client work; no public link.",
    role: "ERP design and development. Private client work.",
    images: [
      "/images/projects/showcase/leather-erp-workshop.jpg",
      "/images/projects/showcase/leather-erp-craft.jpg",
    ],
  },
  {
    slug: "digital-fte-dashboard",
    seoDescription:
      "A real-time dashboard we built to track Digital FTE performance, agent activity and approvals across clients, with Oracle and Odoo data in one view.",
    title: "Digital FTE Dashboard",
    subtitle: "Real-time oversight for AI employees",
    highlights: [
      { value: "Oracle", label: "ERP data, synced in" },
      { value: "Odoo", label: "Invoicing records" },
      { value: "Approvals", label: "Review agent actions in place" },
    ],
    category: "Dashboard",
    tags: ["Next.js", "Charts", "SaaS", "Analytics"],
    description:
      "A real-time analytics dashboard tracking digital FTE performance, agent activity, and operational metrics across multiple clients. Features interactive charts, Oracle & Odoo integrations, and approval workflow tracking.",
    client: "Enterprise clients (Digital FTE program)",
    year: "2025–2026",
    stack: [
      "Next.js",
      "TypeScript",
      "Oracle",
      "Odoo",
      "REST APIs",
      "Analytics",
    ],
    problem:
      "Operations leads running Digital FTEs for several clients had no single place to see what the agents were doing. ERP records sat in Oracle, invoicing in Odoo, and agent logs somewhere else again, so approving one agent action meant opening three tools, cross-checking by hand, and trusting that nothing had changed in between. As the number of agents grew, review became the bottleneck: work waited for a human who could not see enough to sign it off quickly.",
    solution:
      "We built one real-time dashboard over a single data contract. Oracle ERP data and Odoo invoicing records are pulled in through REST integrations and normalised, so an agent's action, the record it touched and its downstream invoice line sit side by side. Five operational views (overview, Oracle, Odoo, logs and approvals) share that model. The approvals view is a queue: each pending agent action arrives with its source records attached, and a manager approves, edits or rejects it in place. Decisions are recorded in the log view alongside the agent's activity.",
    results:
      "Approvals moved from a three-tool cross-check to one queue where the evidence is already on screen. Operations leadership now has a single view of agent activity and system health across clients, and every approved or rejected action is traceable after the fact.",
    role: "Architected the data layer and dashboard, built the Oracle and Odoo integrations, and designed the approval workflow end to end.",
    metrics: [
      { value: "2", label: "Systems of record wired in: Oracle and Odoo" },
      { value: "5", label: "Operational views on one data model" },
      { value: "1", label: "Approval queue, replacing a three-tool check" },
    ],
    images: [
      "/agentic-ai/digital-fte-ai-employee-ad-16x9.jpg",
      "FTE Dashboard.png",
      "digital fte dashboard.png",
      "FTE Oracle info.png",
      "FTE Odoo server.png",
      "FTE Logs maintain.png",
      "FTE Approval.png",
      "ftesss.png",
    ],
  },
  
  {
    slug: "e-commerce-storefront",
    seoDescription:
      "An e-commerce storefront for a retail client with catalogue, cart, checkout and order management, built for fast page loads and a checkout people finish.",
    year: "2024",
    title: "E-Commerce Storefront",
    category: "Ecommerce",
    tags: ["Next.js", "E-commerce", "Storefront", "UI/UX"],
    description:
      "A modern e-commerce storefront with product catalog, shopping cart, checkout flow, and order management. Built for fast page loads and a checkout that does not lose people halfway through.",
    href: "https://final-hackathon-pink.vercel.app/",
    github: "https://github.com/Awais68",
    client: "Retail client",
    stack: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Node.js"],
    problem:
      "An online store needed a fast, modern storefront with a complete shopping journey (browsing, cart, and checkout) plus a manageable way to handle incoming orders after launch.",
    solution:
      "Built a performant storefront with a product catalog, shopping cart, checkout flow, and order management on the admin side. Chose Next.js for server rendering so pages load quickly and the store stays fast as the catalog grows.",
    results:
      "Delivered a full purchase funnel from catalog browsing through order management, replacing a fragmented shopping experience with one coherent store.",
    role: "Designed and implemented the frontend and order flow end-to-end.",
    images: ["E-commerce Dashboard.png", "ecommerce.png"],
  },
  {
    slug: "one-sight-analytics-dashboard",
    seoDescription:
      "An admin analytics dashboard that puts sales, customer insight, inventory forecasts and business performance in one view for an operations team.",
    title: "One Sight Analytics Dashboard",
    category: "Dashboard",
    tags: ["Next.js", "Analytics", "Dashboard", "Admin"],
    description:
      "Admin analytics dashboard providing one-sight visibility into sales metrics, customer insights, inventory forecasting, and business performance tracking.",
    href: "https://ecommerce-git-main-hamzajiis-projects.vercel.app/",
    github: "https://github.com/Awais68",
    client: "Business operations team",
    stack: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Analytics"],
    problem:
      "Business operators lacked a unified view of sales, customers, and inventory, which made it hard to forecast stock and track performance in a single place.",
    solution:
      "Developed an admin analytics dashboard that pulls sales metrics, customer insights, inventory forecasting, and performance tracking into one 'one-sight' view, so decisions no longer require stitching together separate reports.",
    results:
      "Centralized the data behind business decisions, giving operators one place to review sales and inventory rather than multiple spreadsheets and tools.",
    role: "Built the dashboard, its visualizations, and the admin interface.",
    images: ["analytic dashboard.png", "admin analytics one-sight.png"],
  },
  {
    slug: "azure-cloud-dashboard",
    seoDescription:
      "An Azure monitoring and management dashboard that tracks cloud resources, performance metrics and deployments in one place. A DevOps build by AsNexa.",
    title: "Azure Cloud Dashboard",
    category: "DevOps",
    tags: ["Azure", "Cloud", "Infrastructure", "DevOps"],
    description:
      "Azure cloud infrastructure monitoring and management dashboard with resource tracking, performance metrics, and deployment oversight.",
    isPrivate: true,
    stack: ["Azure", "React", "TypeScript", "REST APIs"],
    problem:
      "A cloud environment needed visibility into resource usage, deployments, and performance so the team could monitor and manage its infrastructure centrally instead of relying on ad-hoc console checks.",
    solution:
      "Built an Azure cloud monitoring and management dashboard covering resource tracking, performance metrics, and deployment oversight, giving the team one place to understand infrastructure health.",
    results:
      "Provided centralized visibility over cloud resources and deployments, making infrastructure status far easier to review at a glance.",
    role: "Implemented the dashboard and its Azure integrations.",
    images: ["azuredasboard.png", "azurestarting.png"],
  },
  
  {
    slug: "grafana-monitoring-stack",
    seoDescription:
      "A Grafana monitoring stack for real-time observability: infrastructure metrics, alerting and custom dashboards for cloud environments. Built by AsNexa.",
    title: "Grafana Monitoring Stack",
    category: "DevOps",
    tags: ["Grafana", "Monitoring", "Observability", "Analytics"],
    description:
      "Comprehensive monitoring stack using Grafana for real-time observability, infrastructure metrics, and custom dashboarding for cloud environments.",
    isPrivate: true,
    stack: ["Grafana", "Azure Cloud", "Observability", "Custom Dashboards"],
    problem:
      "Cloud infrastructure had no unified observability layer, making it difficult to spot performance issues across environments in real time.",
    solution:
      "Deployed a Grafana-based monitoring stack with custom dashboards for real-time observability of infrastructure metrics across cloud environments, so the team can watch system health without manual polling.",
    results:
      "Established real-time observability for the platform, turning scattered environment checks into one set of always-on dashboards.",
    role: "Set up the monitoring stack and configured the dashboards.",
    images: ["Grafana azure.png", "grafana.png"],
  },
  {
    slug: "docker-kubernetes-ops",
    seoDescription:
      "Container operations on Docker and Kubernetes with automated deployments, scaling and cluster monitoring. A DevOps case study from AsNexa Technologies.",
    title: "Docker & Kubernetes Ops",
    category: "DevOps",
    tags: ["Docker", "Kubernetes", "DevOps", "Containerization"],
    description:
      "Container orchestration and operations management with Docker and Kubernetes, featuring automated deployments, scaling, and cluster monitoring.",
    isPrivate: true,
    stack: ["Docker", "Kubernetes", "CI/CD", "Cluster Monitoring"],
    problem:
      "Application deployments were manual and hard to scale, with no containerization strategy in place for the workloads the team was shipping.",
    solution:
      "Introduced Docker and Kubernetes for container orchestration, with automated deployments, horizontal scaling, and cluster monitoring, making the environment reproducible and the pipeline repeatable.",
    results:
      "Automated the deployment pipeline and enabled horizontal scaling, replacing manual, error-prone releases with containerized, monitored workloads.",
    role: "Implemented the containerization strategy and the surrounding ops workflows.",
    images: ["Docker k8S.png"],
  },
  {
    slug: "ronin-e-warranty-management-dashboard",
    seoDescription:
      "A warranty platform for Ronin with automated claims and verification, live agent monitoring, and a self-service portal where customers track claims.",
    metaTitle: "Ronin E-Warranty Management Dashboard",
    title: "Ronin E-Warranty System & Management Dashboard",
    category: "Platform",
    tags: ["Next.js", "AI", "Management", "Warranty", "Claims", "Portal"],
    description:
      "A unified Ronin platform combining digital warranty management with a comprehensive operations dashboard. Features automated claims processing, verification workflows, real-time monitoring, agent performance tracking, and a customer self-service portal.",
    isPrivate: true,
    client: "Warranty operations team",
    stack: ["Next.js", "TypeScript", "AI", "Tailwind CSS", "REST APIs"],
    problem:
      "A warranty provider handled claims and verification by hand. Operations had no live view of agent performance, and once a customer submitted a claim they had no way to follow it, so the team spent its time answering status questions instead of processing claims.",
    solution:
      "We treated the warranty flow as a pipeline: capture, verify, process, notify. Verification steps were automated, and the same pipeline is exposed through three surfaces: an operations dashboard with real-time monitoring, agent performance tracking for team leads, and a customer self-service portal where claimants submit, review and track their warranty.",
    results:
      "The warranty workflow became a monitored platform instead of a manual queue. Customers check status themselves, and operations sees every claim's stage and every agent's throughput in one place.",
    role: "Full-stack: platform architecture, claims and verification workflows, and the monitoring dashboards.",
    metrics: [
      { value: "3", label: "Surfaces: operations, agents, customers" },
      { value: "4", label: "Pipeline stages: capture, verify, process, notify" },
      { value: "Live", label: "Agent performance monitoring" },
    ],
    images: [
      "Ronin Management Dashoard.png",
      "RoninGeneralInfo.png",
      "RoninReviewsubmit.png",
      "Ronin E-warranty.png",
      "ROninWarranty.png",
    ],
  },
  {
    slug: "widget-os-dashboard",
    seoDescription:
      "A widget-based dashboard for managing micro-apps, user settings and system resources, with a drag-and-drop widget builder for custom workspace layouts.",
    title: "Widget OS Dashboard",
    category: "Dashboard",
    tags: ["Next.js", "SaaS", "Platform", "Customization"],
    description:
      "A widget-based operating system dashboard for managing micro-applications, user settings, and system resources. Includes a drag-and-drop widget creator for fully customized workspace layouts.",
    isPrivate: true,
    stack: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Drag & Drop"],
    problem:
      "Teams managing many micro-applications needed a workspace that adapts to each user instead of a fixed, one-size-fits-all dashboard layout.",
    solution:
      "Built a widget-based operating system dashboard where users manage micro-applications, settings, and system resources. A drag-and-drop widget creator lets each user compose a fully customized workspace layout rather than working inside a rigid grid.",
    results:
      "Gave users a genuinely customizable workspace, replacing a fixed dashboard with a layout each operator can shape to their own workflow.",
    role: "Full-stack implementation including the drag-and-drop widget engine.",
    images: [
      "widgetOS Dashboard.png",
      "widget creator.png",
      "customize dashboard.png",
    ],
  },
  {
    slug: "al-quran-learning-platform",
    seoDescription:
      "A Quran learning platform with AI progress tracking, personalised learning paths, teacher dashboards and online payments for enrolment. Built by AsNexa.",
    year: "2025–2026",
    title: "Al-Quran Learning Platform",
    category: "Platform",
    tags: ["Next.js", "EdTech", "AI", "Learning"],
    description:
      "An interactive Quran learning platform with AI-powered student progress tracking, personalized learning paths, teacher dashboards, and integrated payment processing for course enrollment.",
    href: "https://alquraninstituteonline.com/",
    github: "https://github.com/Awais68",
    client: "Islamic education provider",
    stack: [
      "Next.js",
      "TypeScript",
      "AI",
      "Tailwind CSS",
      "Payment Processing",
    ],
    problem:
      "An Islamic education provider needed one place where students could follow their progress, teachers could manage their classes, and enrolment could be paid for online. Without it, each of those jobs depended on manual follow-up.",
    solution:
      "We designed the platform around its three actors and gave each a focused surface: a student dashboard with AI-assisted progress tracking and a personalised learning path, teacher dashboards for class management, and online payments for enrolment with payment slips the provider can verify.",
    results:
      "Enrolment, learning and payment now live in one product that is live at alquraninstituteonline.com. Students see their progress, teachers manage classes in one place, and the provider takes fees online.",
    role: "Full-stack: student and teacher dashboards, learning paths, and payments.",
    metrics: [
      { value: "3", label: "Actors served: students, teachers, provider" },
      { value: "Online", label: "Enrolment payments with verifiable slips" },
      { value: "Live", label: "In production for the provider" },
    ],
    images: [
      "al-quranStudent Dashboard.png",
      "al-quran Hero sect.png",
      "payment slip Al-Quran.png",
    ],
  },
  {
    slug: "odoo-integration-hub",
    seoDescription:
      "An Odoo integration hub that syncs ERP data both ways with external platforms and automates invoicing, product catalogues and recipe management.",
    title: "Odoo Integration Hub",
    category: "Platform",
    tags: ["Odoo", "ERP", "Integration", "Invoicing"],
    description:
      "Custom Odoo integration platform connecting ERP systems with external services. Features automated invoicing, product catalog management, recipe management, and bi-directional data sync with third-party platforms.",
    isPrivate: true,
    client: "Digital FTE operations team",
    year: "2025–2026",
    stack: ["Odoo", "ERP", "Next.js", "REST APIs", "Bi-directional Sync"],
    problem:
      "An ERP team ran Odoo in isolation. Invoices, the product catalogue and recipes were maintained by hand and re-typed into the external services the business actually worked in, so the same record existed in several places, slightly differently, and month-end reconciliation was spent finding out which one was right.",
    solution:
      "Rather than patch Odoo with one-off scripts, we built a dedicated integration hub with bi-directional sync. Three modules were automated: invoicing (including invoices raised by Digital FTE agents), product catalogue management, and recipe management. Changes written in Odoo propagate to the connected platforms and changes made outside flow back.",
    results:
      "Manual re-entry was replaced by a single source of truth that both sides write to. Invoices created by agents land in Odoo without a person re-keying them, and the catalogue and recipes stay consistent across platforms.",
    role: "Designed and built the integration layer, the sync workflows and the field mapping.",
    metrics: [
      { value: "3", label: "Modules automated: invoicing, catalogue, recipes" },
      { value: "2-way", label: "Sync between Odoo and external platforms" },
      { value: "Auto", label: "Agent-raised invoices posted to Odoo" },
    ],
    images: [
      "odoo invoice.png",
      "INVOICINGlist.png",
      "invoice via DigitalFTE.png",
      "productDetails.png",
      "recipe.png",
    ],
  },
  {
    slug: "obsidian-plugin-suite",
    seoDescription:
      "A suite of Obsidian plugins that adds automation workflows, smart templates and organisation tools for power users of the note-taking app. Built by AsNexa.",
    title: "Obsidian Plugin Suite",
    category: "Platform",
    tags: ["Productivity", "Plugin", "Tools"],
    description:
      "A suite of productivity plugins for Obsidian, enhancing note-taking with automation workflows, smart templates, and intelligent organization features for power users.",
    isPrivate: true,
    stack: ["TypeScript", "Obsidian API", "Plugin SDK"],
    problem:
      "Power users of Obsidian wanted note-taking to handle repetitive workflows automatically instead of relying on manual templates and tagging every time.",
    solution:
      "Created a suite of Obsidian plugins adding automation workflows, smart templates, and intelligent organization features, so the mechanics of maintaining a vault become automated.",
    results:
      "Extended Obsidian into an automation-friendly workspace where repetitive note workflows run with less manual upkeep.",
    role: "Plugin design and development across the suite.",
    images: ["OBSIDIAN.png", "obsidianperfect.png"],
  },
  {
    slug: "gtm100-campaign-manager",
    seoDescription:
      "An AI go-to-market campaign manager that runs multi-channel campaigns, targets audiences and tracks performance from one dashboard. Case study by AsNexa.",
    title: "GTM100 Campaign Manager",
    subtitle: "AI go-to-market campaign automation",
    highlights: [
      { value: "Multi-channel", label: "Campaign execution" },
      { value: "Targeting", label: "AI audience selection" },
      { value: "Analytics", label: "Performance tracking" },
    ],
    category: "AI Tool",
    tags: ["AI", "Marketing", "Automation"],
    description:
      "AI-powered go-to-market campaign manager that automates multi-channel campaign execution, tracking, and optimization with intelligent audience targeting and performance analytics.",
    href: "https://v0-campaign-setup-and-optimization.vercel.app/",
    github: "https://github.com/Awais68",
    isPrivate: true,
    stack: ["AI", "Next.js", "TypeScript", "Marketing Automation", "Analytics"],
    problem:
      "A marketing team ran go-to-market campaigns across multiple channels without automated execution or centralized tracking, so campaign status had to be assembled by hand.",
    solution:
      "Built an AI-powered go-to-market campaign manager that automates multi-channel campaign execution, tracking, and optimization, with intelligent audience targeting and performance analytics feeding back into the next run.",
    results:
      "Automated multi-channel campaign operations and consolidated tracking so campaigns run and report with far less manual coordination.",
    role: "AI and full-stack engineering. Private client work, with implementation details shared under NDA.",
    images: ["gtm100-campaign.png", "GTM100.png"],
  },
  {
    slug: "ai-chatbot-builder",
    seoDescription:
      "A chatbot SaaS that lets agencies embed branded assistants on client sites, answering from custom knowledge bases with RAG and Qdrant vector search.",
    title: "AI Chatbot Builder",
    subtitle: "Branded RAG assistants for agencies",
    highlights: [
      { value: "RAG", label: "Per-client knowledge base" },
      { value: "Qdrant", label: "Vector storage" },
      { value: "Analytics", label: "Usage and performance" },
    ],
    category: "AI Tool",
    tags: ["AI", "Chatbot", "RAG", "Vector DB"],
    description:
      "An AI chatbot SaaS platform enabling agencies to embed branded assistants on client sites with custom knowledge bases. Features RAG-powered responses, Qdrant vector storage, and comprehensive analytics.",
    stack: ["Next.js", "TypeScript", "RAG", "Qdrant", "Vector DB", "OpenAI"],
    problem:
      "Agencies wanted to put branded AI assistants on their clients' websites, but each client had different content, tone and boundaries. Off-the-shelf widgets could not keep each client's knowledge separate, and gave the agency no view of how the assistants were being used or how well they performed.",
    solution:
      "We built a multi-tenant SaaS where each agency client gets an isolated knowledge base. Client content is embedded and stored in Qdrant per client, and answers are generated with retrieval-augmented generation from that client's material, so each assistant stays grounded in its own business. Each assistant carries the client's branding and is embedded on the client's site, and an analytics layer shows the agency usage and performance per assistant.",
    results:
      "Agencies got one managed product for launching a branded, grounded assistant per client, instead of stitching a separate tool together for each site. Per-client knowledge keeps answers on-brand and on-topic, and the analytics give the agency something concrete to report back to its clients.",
    role: "Full-stack: the ingestion and RAG pipeline, the per-tenant Qdrant storage layer, the embeddable widget and the analytics.",
    metrics: [
      { value: "1", label: "Knowledge base per client, stored in Qdrant" },
      { value: "RAG", label: "Answers grounded in that client's content" },
      { value: "Per client", label: "Branding and usage analytics" },
    ],
    images: ["chatbot.png", "Qdrantclient vector db.png"],
  },
  {
    slug: "task-automation-engine",
    seoDescription:
      "An AI task engine that validates and routes incoming work automatically, built on Redpanda event streaming with smart task lists and generated workflows.",
    year: "2025",
    title: "Task Automation Engine",
    subtitle: "AI intake, validation and routing",
    highlights: [
      { value: "Redpanda", label: "Event streaming intake" },
      { value: "Auto", label: "Validation + routing" },
      { value: "Workflows", label: "Generated per task" },
    ],
    category: "AI Tool",
    tags: ["Python", "AI", "Automation", "Redpanda"],
    description:
      "An intelligent task automation engine that processes, validates, and routes incoming work items automatically using AI. Features Redpanda event streaming, smart task lists, and auto-generated workflows.",
    href: "https://planner-jade-nine.vercel.app/",
    github: "https://github.com/Awais68",
    isPrivate: true,
    stack: ["Python", "AI", "Redpanda", "Event Streaming", "OpenAI"],
    problem:
      "Work items arrived unstructured from several channels and had to be triaged, validated and routed by hand before anyone could act on them. The step grew with volume and was the main source of delay.",
    solution:
      "We designed intake as an event stream. Items land on Redpanda, an AI step classifies and validates each one, and items flow into smart task lists with a generated workflow attached.",
    results:
      "Manual triage between arrival and an actionable queue was removed. Items reach the right list already validated and with a next-step workflow.",
    role: "AI and backend engineering: the event pipeline, routing logic and workflow generation. Private client work.",
    metrics: [
      { value: "1", label: "Event stream for all intake (Redpanda)" },
      { value: "3", label: "AI steps: classify, validate, route" },
      { value: "Auto", label: "Workflow generated per task" },
    ],
    images: [
      "TODOList.png",
      "Todocreator auto.png",
      "todoPerfect.png",
      "Redpanda.png",
    ],
  },
  {
    slug: "openai-workflow-automation",
    seoDescription:
      "An OpenAI-powered workflow engine that runs multi-step processes with rule-based routing, decision steps and direct calls to external APIs and services.",
    title: "OpenAI Workflow Automation",
    subtitle: "Multi-step processes with AI decision steps",
    highlights: [
      { value: "OpenAI", label: "Decision steps" },
      { value: "Rules", label: "Routing between steps" },
      { value: "APIs", label: "External services wired in" },
    ],
    category: "AI Tool",
    tags: ["AI", "Workflow", "Automation", "OpenAI"],
    description:
      "An OpenAI-powered workflow engine that automates complex multi-step processes with rule-based routing, decision steps, and direct integration with external APIs and services.",
    isPrivate: true,
    stack: ["OpenAI", "Python", "API Integration", "Workflow Engine"],
    problem:
      "Complex multi-step business processes relied on manual hand-offs between tools, with no intelligent routing or decision-making along the way.",
    solution:
      "Built an OpenAI-powered workflow engine that automates complex multi-step processes. It handles intelligent routing and decision-making at each step and integrates with external APIs and services so the workflow runs inside the tools the business already uses.",
    results:
      "Converted manual process chains into automated workflows that route themselves and make decisions at every step.",
    role: "Architecture and implementation of the workflow engine.",
    images: ["openai-workfloe.png"],
  },
  {
    slug: "jewelry-vara-e-commerce",
    seoDescription:
      "A premium jewellery storefront with custom catalogue layouts, high-resolution hero imagery and a checkout that stays out of the way. Built by AsNexa.",
    title: "Jewelry Vara E-Commerce",
    category: "Ecommerce",
    tags: ["Next.js", "E-commerce", "UI/UX", "Storefront"],
    description:
      "A premium jewelry e-commerce storefront with elegant product showcasing, custom catalog layouts, high-resolution hero imagery, and a checkout that stays out of the way.",
    isPrivate: true,
    client: "Jewelry brand",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "E-commerce"],
    problem:
      "A jewelry brand needed a premium online storefront that presented products as hero imagery, with a catalog layout elegant enough to match the brand.",
    solution:
      "Built a premium jewelry storefront with custom catalog layouts, high-resolution hero imagery, and a checkout built around the product as the hero of every page.",
    results:
      "Delivered a high-end brand presentation that makes the product imagery the centerpiece of the shopping experience.",
    role: "Frontend design and implementation of the storefront.",
    images: ["Jewelry Vara Hero.png"],
  },
  {
    slug: "ai-chatbot-chainlit",
    seoDescription:
      "A conversational AI chatbot built on Chainlit that keeps context across a conversation and answers in natural language. A compact build by AsNexa Technologies.",
    title: "AI Chatbot (Chainlit)",
    category: "AI Tool",
    tags: ["Python", "Chainlit", "AI/ML", "NLP"],
    description:
      "Intelligent conversational AI chatbot with natural language processing and contextual responses.",
    href: "https://chatbot-chainlit-gbyv.onrender.com/",
    github: "https://github.com/Awais68",
    stack: ["Python", "Chainlit", "AI/ML", "NLP"],
    problem:
      "Users needed an intelligent conversational AI assistant that could understand natural language, maintain context across conversations, and provide relevant, helpful responses.",
    solution:
      "Built an AI chatbot using Chainlit framework with Python, implementing NLP capabilities for natural language understanding and contextual response generation.",
    results:
      "Delivered an NLP-powered conversational AI chatbot capable of intelligent, contextual interactions.",
    role: "Full-stack AI development with Chainlit and Python.",
    images: [
      "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800&q=80"
    ],
    year: "2025",
  },
  {
    slug: "school-lms-platform",
    seoDescription:
      "A school learning management system with course enrolment, faculty management and a multi-subject curriculum. An education platform built by AsNexa.",
    title: "School LMS Platform",
    category: "Platform",
    tags: ["Next.js", "React", "Tailwind CSS", "TypeScript", "Education"],
    description:
      "Comprehensive Learning Management System with course enrollment, faculty management, and multi-subject curriculum.",
    href: "https://school-lms-frontend-ten.vercel.app/",
    github: "https://github.com/Awais68",
    stack: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    problem:
      "Educational institutions needed a comprehensive LMS to manage course enrollment, faculty, and multi-subject curriculum with certification programs.",
    solution:
      "Built a full-featured School LMS platform with course management, faculty administration, student enrollment, and certification tracking across 8+ subjects.",
    results:
      "Delivered a complete LMS supporting 8+ subjects with certification programs, streamlining educational operations.",
    role: "Full-stack development of the LMS platform.",
    images: ["/images/school.png"],
    year: "2025",
  },
  {
    slug: "ai-recipe-generator",
    seoDescription:
      "A recipe platform that generates recipes with AI, hosts chef profiles and offers an interactive cooking assistant. A consumer AI build by AsNexa Technologies.",
    title: "AI Recipe Generator",
    category: "AI Tool",
    tags: ["Next.js", "AI/ML", "TypeScript", "Tailwind CSS"],
    description:
      "Smart recipe platform with AI-powered recipe generation, chef profiles, and interactive cooking assistant.",
    href: "https://java-s-lq3y.vercel.app/",
    github: "https://github.com/Awais68",
    stack: ["Next.js", "AI/ML", "TypeScript", "Tailwind CSS"],
    problem:
      "Home cooks and food enthusiasts needed an intelligent platform for discovering and generating recipes with AI assistance and chef expertise.",
    solution:
      "Built a recipe discovery interface with featured chef cards, cuisine categories and separate entry points for AI recipe generation and cooking questions.",
    results:
      "The public demo presents recipe discovery and cooking-assistance flows in one interface. Displayed catalogue totals are demo content, not independently verified adoption or business results.",
    role: "Full-stack development with AI/ML integration.",
    verifiedDetails: [
      {
        heading: "Two entry points for cooking assistance",
        body: "The public demo gives visitors separate entry points for generating a recipe and asking an AI question. Both appear in the main navigation and again as prominent home-page actions. Visitors can choose whether they want to create a dish or ask for cooking help before entering either flow. The home page also includes a login link.",
        source: "https://java-s-lq3y.vercel.app/",
        sourceLabel: "Explore the public recipe demo",
      },
      {
        heading: "Recipe discovery on the home page",
        body: "A featured-chef panel presents cuisine specialties, including Italian cuisine, Asian fusion, French pastry and Mediterranean cooking. A separate tip panel gives cooking advice, while the footer groups recipe discovery into Italian, Asian, Mexican and Healthy categories. These observations describe the visible demo interface. Its displayed chef, recipe and rating figures have not been independently verified as real usage or customer outcomes.",
        source: "https://java-s-lq3y.vercel.app/",
        sourceLabel: "View the demo's discovery interface",
      },
    ],
    images: [
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80"
    ],
    year: "2025",
  },
  {
    slug: "ecommerce-marketplace",
    seoDescription:
      "A fashion retail marketplace with product catalogue, cart and a responsive design that works on any screen. An e-commerce build by AsNexa Technologies.",
    title: "E-Commerce Marketplace",
    category: "Ecommerce",
    tags: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    description:
      "Modern shopping platform with product catalog, cart functionality, and responsive design for fashion retail.",
    isPrivate: true,
    stack: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    problem:
      "A fashion retail client needed a modern, full-featured e-commerce marketplace with product catalog, shopping cart, and responsive design.",
    solution:
      "Built a complete e-commerce marketplace with product catalog, cart functionality, checkout flow, and responsive design optimized for fashion retail.",
    results:
      "Delivered a full-stack shopping experience with modern UI/UX for fashion e-commerce.",
    role: "Full-stack e-commerce development. Private client work.",
    images: [
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80"
    ],
    year: "2025",
  },
  {
    slug: "physical-ai-robotics-book",
    seoDescription:
      "An open learning platform for physical AI and humanoid robotics: eight modules from AI basics to kinematics, sensors and control, on Docusaurus.",
    title: "Physical AI Robotics Book",
    category: "Platform",
    tags: ["Docusaurus", "React", "Markdown", "GitHub Pages", "Education"],
    description:
      "Educational documentation platform for AI and humanoid robotics with comprehensive learning modules.",
    href: "https://awais68.github.io/physical-AI-Homanoid-Book/",
    github: "https://github.com/Awais68/physical-AI-Homanoid-Book",
    stack: ["Docusaurus", "React", "Markdown", "GitHub Pages"],
    problem:
      "Learners interested in physical AI and humanoid robotics had to piece the subject together from scattered papers, videos and vendor docs, mostly in English and with no progression from fundamentals to applied work.",
    solution:
      "We built an open documentation platform on Docusaurus with a structured curriculum: eight modules from AI fundamentals through kinematics, sensors and control to humanoid architecture, plus sections on ethics, pedagogy and an edge-kit implementation guide. The interface is available in 12 languages, including Arabic and Urdu, and the site deploys free on GitHub Pages.",
    results:
      "A free, structured learning path that a reader can follow in their own language, including Arabic and Urdu. It is open source, so educators can fork it for their own courses.",
    role: "Designed the curriculum structure, built the documentation platform and its localisation, and authored the technical content.",
    metrics: [
      { value: "8", label: "Learning modules" },
      { value: "12", label: "Interface languages, incl. Arabic and Urdu" },
      { value: "Free", label: "Hosting on GitHub Pages" },
    ],
    images: ["/images/projects/physical-ai-book-home.webp"],
    year: "2025",
  },
  {
    slug: "customer-support-agent",
    seoDescription:
      "A support agent grounded in the help centre and past tickets. It resolves routine requests through scoped APIs and escalates the rest with full context.",
    title: "Customer Support Agent",
    subtitle: "Grounded support agent that resolves, not just replies",
    highlights: [
      { value: "RAG", label: "Help centre + past tickets" },
      { value: "Tools", label: "Scoped API permissions" },
      { value: "Handoff", label: "Escalates with full context" },
    ],
    category: "AI Tool",
    tags: ["AI Agent", "RAG", "Support", "Tool Calling"],
    description:
      "A support agent grounded in the client's help centre and past tickets. It resolves routine requests end to end through scoped API permissions instead of only explaining the fix, and escalates the rest with the full context already attached.",
    isPrivate: true,
    year: "2025–2026",
    stack: [
      "Next.js",
      "TypeScript",
      "RAG",
      "Qdrant",
      "OpenAI",
      "Tool Calling",
    ],
    problem:
      "A support team answered the same routine requests by hand, re-reading the help centre and past tickets every time. Anything that needed a real change, such as updating a record or correcting a status, meant leaving the ticket for another system. Escalations reached the next tier as a raw transcript, so the second agent started from zero.",
    solution:
      "We wrote the boundary down before building: which requests an agent may own, and which it must hand back. Retrieval over the real help centre and ticket history grounds every answer in the client's own material and attaches the source. A permissioned tool layer performs routine changes through scoped APIs instead of describing them. Anything outside the written boundary stops at an escalation gate, and the handoff carries the reasoning, the sources consulted and the records touched.",
    results:
      "The repeatable part of the queue is resolved in place, with a cited source on every answer. Tickets that still need a person arrive already explained, so the second tier starts from the context, not the transcript. Because tool access is scoped per action, widening what the agent may do is a reviewed change, not a prompt edit.",
    role: "Designed the retrieval pipeline, the permissioned tool layer, and the escalation boundary. Private client work.",
    metrics: [
      { value: "2", label: "Grounding sources: help centre and ticket history" },
      { value: "3", label: "Outcomes per ticket: answer, act, or escalate" },
      { value: "Scoped", label: "API permissions, granted per action" },
    ],
    images: ["/images/projects/showcase/customer-support-agent.jpg"],
  },
  {
    slug: "blue-sea-chat-app-2",
    seoDescription:
      "Blue Sea, a real-time chat and messaging app with instant delivery and a clean modern interface. A real-time web build by AsNexa Technologies.",
    title: "Blue Sea Chat App",
    category: "Platform",
    tags: ["Next.js", "WebSocket", "TypeScript", "Real-time"],
    description:
      "Real-time chat and messaging platform with instant communication and modern UI.",
    href: "https://blue-sea-chat-application.vercel.app/",
    github: "https://github.com/Awais68",
    stack: ["Next.js", "WebSocket", "TypeScript", "Real-time"],
    problem:
      "Teams and communities needed a modern, real-time messaging platform that supports instant communication with a clean, responsive interface.",
    solution:
      "Built a real-time chat application using Next.js and WebSocket for instant message delivery. Includes real-time messaging and a consistent experience on desktop and mobile.",
    results:
      "Delivered a fully functional real-time chat platform with instant messaging capabilities and modern design.",
    role: "Full-stack development including WebSocket integration and real-time features.",
    images: ["/images/bluechat.png"],
    year: "2025",
  },
  {
    slug: "skintone-glow-skincare",
    seoDescription:
      "A skincare storefront built around full-bleed product photography: one scroll through collection, ingredients, impact and reviews into a single cart.",
    title: "SkinTone For Glow SkinCare",
    category: "Ecommerce",
    tags: ["Next.js", "E-commerce", "Storefront", "UI/UX"],
    description:
      "A skincare brand storefront built around full-bleed product photography: a single-scroll landing experience with collection, ingredient, impact, and review sections feeding one cart.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    problem:
      "A skincare brand needed a storefront that sold on brand feel rather than a product grid. The existing plan was a conventional catalogue page, which buried the ingredient story and the social proof that the buying decision actually rests on.",
    solution:
      "Built a single-scroll storefront where the hero is full-bleed imagery with an overlay nav, and the rest of the page is ordered as the buyer reads it: collection, why the brand, impact, ingredients, then reviews. Cart state persists across every section so a product can be added from wherever it is discovered.",
    results:
      "Delivered a storefront that leads with brand imagery and keeps the ingredient and review sections on the same scroll as the buy action, instead of behind separate pages.",
    role: "Design and frontend implementation of the storefront.",
    images: ["/images/skintone.png"],
    year: "2026",
  },
  {
    slug: "noor-haramain-travels",
    seoDescription: "A Hajj and Umrah website concept for a Karachi operator: worship-first packages, a five-stop journey timeline and WhatsApp enquiries to an advisor.",
    title: "Noor Haramain Travels",
    subtitle: "Hajj and Umrah journeys from Karachi",
    highlights: [
      { value: "3", label: "Featured Umrah and Hajj packages" },
      { value: "5", label: "Stops on the journey timeline" },
      { value: "WhatsApp", label: "Enquiries to an advisor" },
    ],
    category: "Website",
    tags: ["Travel", "Hajj & Umrah", "Next.js", "Website"],
    description: "A concept website for a Karachi Hajj and Umrah operator: packages built around worship, a journey timeline from Karachi to the Holy Cities, and enquiries routed straight to an advisor on WhatsApp.",
    href: "https://noor-haramain-travels.vercel.app/",
    year: "2026",
    stack: ["Next.js", "Static prerendering", "Responsive design", "WhatsApp deep links"],
    problem: "Pilgrims choosing a Hajj or Umrah operator compare on trust as much as price: how close the hotel is to the Haram, who handles the visa, and whether someone will pick up the phone in Makkah. Most operator sites in Karachi lead with a price list and a phone number, which answers none of that.",
    solution: "We designed and built a calm, worship-first website as a concept for a Karachi operator. Featured packages (Standard Umrah, 15 nights; Premium Umrah, 14 nights; Premium Hajj, 25 nights) state the nights in each city, hotel grade, room sharing and walking distance to the Haram up front. A five-stop timeline (Karachi, Jeddah or Madinah, Makkah, Madinah, home) explains the journey, a services section lists the six things the operator arranges, and every enquiry button opens WhatsApp with a pre-filled message to an advisor. Arabic headings sit alongside English.",
    results: "A complete, responsive operator site that answers the questions pilgrims actually ask before the first call. It was built as a concept: prices, contacts and testimonials are marked as sample content, ready to be replaced with the operator's own.",
    role: "Design and full front-end build: information architecture, package and journey components, and the WhatsApp enquiry flow.",
    metrics: [
      { value: "3", label: "Featured packages with nights, hotels and distance" },
      { value: "5", label: "Stops on the Karachi-to-Haram timeline" },
      { value: "6", label: "Services the operator arranges" },
    ],
    images: ["/images/projects/noor-haramain-hero.webp", "/images/projects/noor-haramain-packages.webp", "/images/projects/noor-haramain-journey.webp"],
  },
  {
    slug: "haque-travel-tours",
    seoDescription: "A travel agency website for Haque Travel & Tours: ten services, six packages, a trip planner and quote requests that arrive pre-filled from any page.",
    title: "Haque Travel & Tours",
    subtitle: "A full-service travel agency site with quote-led booking",
    highlights: [
      { value: "10", label: "Service pages under one roof" },
      { value: "6", label: "Packages with book-to-quote links" },
      { value: "4", label: "Offices: Karachi, Lahore, Islamabad, Dubai" },
    ],
    category: "Website",
    tags: ["Travel", "Umrah", "Tours", "Vite", "Website"],
    description: "A multi-service travel agency website for Pakistani travellers: flights, Umrah, northern-area tours, visas and transfers, with a trip-planner widget and quote requests that arrive pre-filled.",
    href: "https://travelers-site-2uy5.vercel.app/",
    year: "2026",
    stack: ["Vite single-page app", "Responsive design", "WebP media", "WhatsApp deep links"],
    problem: "A travel agency selling everything from Umrah to Hunza tours, visas and car rental had to present ten very different services without burying any of them, and turn browsing into an enquiry the team could quote quickly. Generic enquiry forms left staff calling back just to find out what the customer wanted.",
    solution: "We built a full agency site organised around how people book. A hero trip-planner with tabs for flights, Umrah, tours, visas and cars collects the route, dates and travellers first. Ten service pages sit under one services hub, six packages and five destinations carry book buttons that open the quote form pre-filled with the package and dates, and a floating action bar keeps Quote, Packages, WhatsApp and Call one tap away on mobile. An interactive route map, a four-step booking explainer, an FAQ and travel guides answer the common questions before the call.",
    results: "Every booking path ends in a quote request that already says what the traveller wants, so staff reply with options instead of questions. The site covers the agency's full catalogue and four offices in one consistent design, and it is responsive from the trip planner down to the floating action bar.",
    role: "Design and full front-end build: the trip planner, service and package architecture, quote pre-fill, route map and mobile action bar.",
    metrics: [
      { value: "10", label: "Service pages under one services hub" },
      { value: "6 + 5", label: "Packages and destinations with pre-filled quotes" },
      { value: "4", label: "Booking steps explained before the call" },
    ],
    images: ["/images/projects/haque-travel-hero.webp", "/images/projects/haque-travel-packages.webp", "/images/projects/haque-travel-network.webp"],
  },
];

/**
 * Display order: AI work leads (KSOR second, Axiomra third), then the rest in
 * the order they appear in projectList.
 */
const leadOrder = [
  "digital-fte-dashboard",
  "ksor-knowledge-system-of-record",
  "axiomra",
  "upwork-automation",
  "sn-collections",
  "customer-support-agent",
  "ai-chatbot-builder",
  "noor-haramain-travels",
  "haque-travel-tours",
  "task-automation-engine",
  "openai-workflow-automation",
  "gtm100-campaign-manager",
  "ai-chatbot-chainlit",
  "ai-recipe-generator",
  "movie-ticket-booking",
  "leather-erp",
];

function rank(slug: string): number {
  const i = leadOrder.indexOf(slug);
  return i === -1 ? leadOrder.length : i;
}

export const projects: Project[] = projectList
  .map((p, i) => ({ p, i }))
  .sort((a, b) => rank(a.p.slug) - rank(b.p.slug) || a.i - b.i)
  .map(({ p }) => p);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Number of shipped projects listed above; quote this instead of a hardcoded figure. */
export const projectCount = projects.length;
