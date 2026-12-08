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
  /** Three "What it does" cells in the showcase. Factual labels only. */
  highlights?: { value: string; label: string }[];
};

export const projectCategories = [
  "All",
  "AI Tool",
  "Platform",
  "Ecommerce",
  "Dashboard",
  "DevOps",
  "Personal",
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
      "Operations teams managing Digital FTEs across multiple clients had no single view of agent activity, approvals, or system health. Performance data lived in separate tools, Oracle for ERP records and Odoo for invoicing, so reviewing and approving agent work meant switching between several dashboards.",
    solution:
      "Built a real-time analytics dashboard that consolidates FTE performance, agent activity, and operational metrics in one interface. Integrated Oracle and Odoo data sources so ERP and invoicing records flow in automatically, and added an approval workflow that lets managers review and approve agent actions without leaving the platform.",
    results:
      "Gave operations leadership a single pane of glass for Digital FTE oversight, removing the need to cross-reference multiple tools for day-to-day approvals and monitoring.",
    role: "Architected the data layer and dashboard, wiring the Oracle and Odoo integrations and the approval workflow end-to-end.",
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
      "A warranty provider handled claims and verification manually, with no way to monitor agent performance or let customers track their own warranty requests once submitted.",
    solution:
      "Built a unified Ronin platform combining digital warranty management with a comprehensive operations dashboard. Automated claims processing and verification workflows cut manual review, while real-time monitoring and agent performance tracking gave the operations team oversight, and a customer self-service portal let customers follow their claims.",
    results:
      "Turned a manual warranty workflow into an automated, monitored platform with self-service for customers and full visibility for operations.",
    role: "Full-stack: platform architecture, claims and verification workflows, and the monitoring dashboards.",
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
      "An Islamic education provider needed a digital learning platform where students could track progress, teachers could manage classes, and course enrollment could be paid for online.",
    solution:
      "Built an interactive Quran learning platform with AI-powered student progress tracking and personalized learning paths, plus teacher dashboards for class management and integrated payment processing for course enrollment.",
    results:
      "Closed the loop from enrollment to learning: students get progress tracking and tailored paths, teachers get dashboards, and the provider gets online payments.",
    role: "Full-stack: student and teacher dashboards, learning paths, and payments.",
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
      "An ERP team ran Odoo in isolation. Invoicing, product catalogs, and recipes were managed by hand and didn't sync with the external services the business actually worked in.",
    solution:
      "Built a custom Odoo integration hub connecting ERP systems to external services. Automated invoicing, product catalog management, and recipe management, with bi-directional data sync so changes in Odoo propagate to connected platforms and vice versa.",
    results:
      "Replaced manual data entry with automated, two-way sync between Odoo and the external platforms the team used daily.",
    role: "Designed and built the integration layer and the sync workflows.",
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
    images: ["GTM100 campaign.png", "GTM100.png"],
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
      "Agencies wanted to embed branded AI assistants on client sites but lacked a platform to manage per-client knowledge bases and measure how the assistants actually performed.",
    solution:
      "Built an AI chatbot SaaS platform that lets agencies deploy branded assistants with custom knowledge bases. RAG-powered responses backed by Qdrant vector storage keep answers grounded in each client's content, and comprehensive analytics show usage and performance.",
    results:
      "Gave agencies a managed path to branded assistants: custom knowledge per client, grounded answers, and usage analytics in one product.",
    role: "Full-stack: the RAG pipeline, vector storage layer, and analytics.",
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
      "Incoming work items arrived unstructured, requiring manual triage, validation, and routing before anyone could act on them, a bottleneck that grew with volume.",
    solution:
      "Built an AI task automation engine that processes, validates, and routes incoming work items automatically. Redpanda provides event streaming for the intake pipeline, with smart task lists and auto-generated workflows carrying each item from arrival to assignment.",
    results:
      "Automated the intake-to-routing pipeline, removing the manual triage step between incoming work and an actionable queue.",
    role: "AI and backend engineering: event pipeline, routing logic, and workflow generation. Private client work.",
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
    images: ["openAI WORKFLOE.png"],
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
    slug: "personal-portfolio",
    seoDescription:
      "The founder's spec-driven portfolio site, built with Next.js 16, Tailwind CSS v4 and Framer Motion to present AI agent, SaaS and full-stack work.",
    year: "2026",
    title: "Personal Portfolio",
    category: "Personal",
    tags: ["Next.js", "Tailwind", "Framer Motion"],
    description:
      "This site is a spec-driven personal portfolio built with Next.js 16, Tailwind CSS v4, and Framer Motion. It showcases AI agent development, SaaS products, and full-stack engineering expertise.",
    href: "/",
    github: "https://github.com/Awais68",
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS v4", "Framer Motion"],
    problem:
      "I needed a site that demonstrated spec-driven development, AI agent work, and SaaS builds: a portfolio that itself demonstrates the process, not just the output.",
    solution:
      "This site is a spec-driven personal portfolio built with Next.js 16, Tailwind CSS v4, and Framer Motion, structured so every page is written as a small spec before implementation.",
    results:
      "The site you're reading: a living case study of spec-driven development and the Operations Deck design system.",
    role: "Design, architecture, and full implementation.",
    images: ["/images/portfolio.png"],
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
      "Built an AI-powered recipe platform featuring 150+ chef profiles, 2.5K+ recipes, AI recipe generation, and an interactive cooking assistant.",
    results:
      "Created a comprehensive recipe platform with 150+ chefs, 2.5K+ recipes, and AI-powered generation capabilities.",
    role: "Full-stack development with AI/ML integration.",
    images: [
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80"
    ],
    year: "2025",
  },
  {
    slug: "ecommerce-marketplace",
    seoDescription:
      "A fashion retail marketplace with product catalogue, cart and a responsive design that works on any screen. An e-commerce build by AsNexa Technologies.",
    title: "E-commerce Marketplace",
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
      "AI and robotics learners lacked a structured, accessible documentation platform covering humanoid robotics fundamentals through advanced concepts in a cohesive learning path.",
    solution:
      "Built a comprehensive educational platform using Docusaurus with 8 structured modules covering AI fundamentals, robotics kinematics, sensor integration, control systems, and humanoid robot architecture. Deployed on GitHub Pages for free, universal access.",
    results:
      "Delivered 8 comprehensive learning modules providing a complete educational pathway from AI basics to humanoid robotics implementation.",
    role: "Designed curriculum structure, built the documentation platform, and authored technical content.",
    images: [
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80"
    ],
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
      "A support team answered the same routine requests by hand, re-reading the help centre and past tickets for every one. Anything that needed an actual change, such as a record updated or a status corrected, meant leaving the ticket and doing it in another system, and escalations reached the next tier as a raw transcript with no context attached.",
    solution:
      "Built a support agent with retrieval over the real help centre and ticket history, so every answer is grounded in the client's own material and carries its source. Routine requests are resolved end to end through a scoped, permissioned tool layer that performs the change instead of describing it, with anything outside the written boundary stopped at an escalation gate that hands the human the reasoning, the sources, and the record rather than a transcript.",
    results:
      "Took the repeatable part of the support queue off the team: routine tickets are resolved in place, and the ones that still need a person arrive with context already assembled.",
    role: "Designed the retrieval pipeline, the permissioned tool layer, and the escalation boundary. Private client work.",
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
