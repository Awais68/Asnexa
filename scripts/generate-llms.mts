// Writes public/llms.txt and public/llms-full.txt from the same content
// modules the pages and sitemap are built from, so the files can't drift from
// the site. Run after changing services, industries or projects:
//
//   npm run llms
//
// Node strips the TypeScript types itself (Node 22.6+). Only modules whose
// value imports are relative can be loaded here; anything that needs the
// bundler (aliases, TSX) is restated below with a comment pointing at it.
import { writeFileSync } from "node:fs";
import { serviceDetails, profile, faqs } from "../src/pf/data/site.ts";
import { getServicePage } from "../src/pf/data/service-pages.ts";
import { projects } from "../src/pf/data/projects.ts";
import { services } from "../src/content/services.ts";
import { servicePages } from "../src/content/service-pages.ts";
import { industries } from "../src/content/industries.ts";
import { enterpriseHero } from "../src/content/enterprise-ai.ts";
import { SERVICE_SLUG_REDIRECTS } from "../src/pf/lib/service-redirects.ts";

const SITE = "https://asnexatech.com";
const EMAIL = "asnexatechnologies@gmail.com";
const ENTITY = "AsNexa Technologies — an applied AI studio founded by Awais Niaz";
const url = (p: string) => (p === "/" ? SITE : `${SITE}${p}`);

// ── Service catalogue (mirrors src/app/services/[slug]/*.tsx) ───────────────
// PfServiceDetail: BESPOKE_SLUGS have their own route files.
const PF_BESPOKE = ["generative-ai-development", "ai-agent-development"];
// AsnexaServiceDetail: slugsWithDedicatedPage.
const ASNEXA_DEDICATED = ["enterprise-ai", "ai-voice-agents"];

type Svc = { name: string; path: string; summary: string };

const bespoke: Svc[] = [
  {
    name: "Enterprise AI Development",
    path: "/services/enterprise-ai",
    summary: enterpriseHero.lead,
  },
  {
    // Copy lives in src/content/pages/voice-agents.ts (needs the bundler).
    name: "AI Voice Agents",
    path: "/services/ai-voice-agents",
    summary:
      "Inbound and outbound phone agents that answer on the first ring, complete the task the caller rang about, and hand the rest to a person with the context attached. Every call is transcribed.",
  },
];

const pfDetail = serviceDetails.filter((s) => !(s.slug in SERVICE_SLUG_REDIRECTS));
const pfServices: Svc[] = pfDetail.map((s) => ({
  name: s.title,
  path: `/services/${s.slug}`,
  summary: s.seoDescription ?? s.description,
}));

const asnexaServices: Svc[] = services
  .filter((s) => !ASNEXA_DEDICATED.includes(s.slug) && !s.pendingApproval && servicePages[s.slug])
  .map((s) => ({
    name: s.name,
    path: `/services/${s.slug}`,
    summary: servicePages[s.slug].seoDescription ?? servicePages[s.slug].description,
  }));

const allServices = [...bespoke, ...pfServices, ...asnexaServices];
const seen = new Set<string>();
const serviceList = allServices.filter((s) => !seen.has(s.path) && seen.add(s.path));

/** Prices appear on the page only where the compact template or the FTE page renders them. */
const pricingVisible = (slug: string) =>
  slug === "ai-agent-development" || (!PF_BESPOKE.includes(slug) && !getServicePage(slug));

const industryH1 = (i: (typeof industries)[number]) => i.h1 ?? i.name;
const industrySummary = (i: (typeof industries)[number]) =>
  i.seoDescription ?? `${i.useCase.title}: ${i.useCase.description}`;

// ── llms.txt ────────────────────────────────────────────────────────────────
const keyPages: [string, string, string][] = [
  ["Home", "/", "What we build, who for, and how an engagement runs."],
  ["About", "/about", "The studio, its founder Awais Niaz, how we work and where our clients are."],
  ["Services", "/services", `All ${serviceList.length} services with scope and process.`],
  ["Industries", "/#industries", `${industries.length} industries we build AI systems for.`],
  ["Work", "/work", "How we deliver: discovery, build, launch and operate."],
  ["Projects", "/projects", `${projects.length} shipped projects, each with problem, solution, stack and results.`],
  ["Insights", "/insights", "Notes on building and running AI agents in production."],
  ["Blog", "/blog", "Articles, published on Medium."],
  ["Careers", "/company/careers", "Open roles and how we hire."],
  ["Contact", "/contact", `Email ${EMAIL}; we reply within 1 business day.`],
];

const short = (s: string, n = 220) => (s.length > n ? `${s.slice(0, n - 1).replace(/\s+\S*$/, "")}…` : s);

const llms = [
  "# AsNexa Technologies",
  "",
  `> ${ENTITY}. We build AI agents, voice agents, chatbots, RAG assistants and workflow automations, plus the web and mobile products that run them, for teams worldwide.`,
  "",
  "AsNexa Technologies is an applied AI studio. We scope each system around one business outcome, wire it into the tools a team already uses, keep a human approval step on high-stakes actions, and log every action the system takes. We work remotely with clients in North America, the UK and Europe, the Middle East and Asia-Pacific.",
  "",
  "- Company: AsNexa Technologies",
  "- Founder: Awais Niaz",
  "- Website: " + SITE,
  `- Email: ${EMAIL}`,
  "- Based in: Pakistan; serving clients worldwide",
  `- Medium: ${profile.social.medium}`,
  "",
  "## Key pages",
  "",
  ...keyPages.map(([n, p, d]) => `- [${n}](${url(p)}): ${d}`),
  "",
  "## Services",
  "",
  `- [All services](${url("/services")}): overview of every service, how an engagement runs, and FAQs.`,
  ...serviceList.map((s) => `- [${s.name}](${url(s.path)}): ${short(s.summary)}`),
  "",
  "## Industries",
  "",
  ...industries.map((i) => `- [${industryH1(i)}](${url(`/industries/${i.slug}`)}): ${short(industrySummary(i))}`),
  "",
  "## Projects",
  "",
  ...projects.map((p) => `- [${p.title}](${url(`/projects/${p.slug}`)}): ${short(p.seoDescription ?? p.description)}`),
  "",
  "## Founder",
  "",
  `- [Awais Niaz](${url("/about")}): founder of AsNexa Technologies. LinkedIn ${profile.social.linkedin}, GitHub ${profile.social.github}.`,
  "",
  "## Optional",
  "",
  `- [Full content for LLMs](${url("/llms-full.txt")}): every service, industry and project on this site as plain text.`,
  `- [Sitemap](${url("/sitemap.xml")})`,
  "",
].join("\n");

// ── llms-full.txt ───────────────────────────────────────────────────────────
const out: string[] = [];
const push = (...lines: string[]) => out.push(...lines);

push(
  "# AsNexa Technologies",
  "",
  `> ${ENTITY}.`,
  "",
  "AsNexa Technologies is an applied AI studio. We build AI agents, voice agents, chatbots, RAG assistants and workflow automations, plus the web and mobile products that run them. Each system is scoped around one business outcome, wired into the tools a team already uses, and measured from the first week it goes live. High-stakes actions stay behind a human approval step, and every action is logged.",
  "",
  "- Company: AsNexa Technologies",
  "- Founder: Awais Niaz",
  `- Website: ${SITE}`,
  `- Email: ${EMAIL}`,
  `- Contact page: ${url("/contact")} (we reply within 1 business day)`,
  "- Based in: Pakistan; serving clients in North America, the UK and Europe, the Middle East and Asia-Pacific",
  `- Medium: ${profile.social.medium}`,
  "",
  "## Founder",
  "",
  `Awais Niaz founded AsNexa Technologies and leads its engineering. LinkedIn: ${profile.social.linkedin}. GitHub: ${profile.social.github}. More on ${url("/about")}.`,
  "",
  "## Services",
  ""
);

for (const s of bespoke) {
  push(`### ${s.name}`, "", `URL: ${url(s.path)}`, "", s.summary, "");
}

for (const s of pfDetail) {
  push(`### ${s.title}`, "", `URL: ${url(`/services/${s.slug}`)}`, "", s.subtitle, "", s.description, "");
  if (s.included.length) push("Included:", ...s.included.map((i) => `- ${i}`), "");
  if (s.tech.length) push(`Tech: ${s.tech.join(", ")}`, "");
  if (s.howItWorks.length)
    push("How it works:", ...s.howItWorks.map((h, i) => `${i + 1}. ${h.title}: ${h.description}`), "");
  if (pricingVisible(s.slug) && s.pricing.length)
    push(
      "Pricing:",
      ...s.pricing.map((t) => `- ${t.name}: ${t.price}${t.unit} (${t.features.join("; ")})`),
      ""
    );
  if (s.faqs.length) push("FAQ:", ...s.faqs.flatMap((f) => [`- Q: ${f.q}`, `  A: ${f.a}`]), "");
}

for (const s of services.filter(
  (s) => !ASNEXA_DEDICATED.includes(s.slug) && !s.pendingApproval && servicePages[s.slug]
)) {
  const page = servicePages[s.slug];
  push(`### ${s.name}`, "", `URL: ${url(`/services/${s.slug}`)}`, "", page.description, "");
  if (s.includes.length) push("Included:", ...s.includes.map((i) => `- ${i}`), "");
  if (page.process.length)
    push("How it works:", ...page.process.map((p, i) => `${i + 1}. ${p.title}: ${p.text}`), "");
  if (page.faqs.length) push("FAQ:", ...page.faqs.flatMap((f) => [`- Q: ${f.q}`, `  A: ${f.a}`]), "");
}

push("## Industries", "");
for (const i of industries) {
  push(`### ${industryH1(i)}`, "", `URL: ${url(`/industries/${i.slug}`)}`, "");
  if (i.subhead) push(i.subhead, "");
  push(`Example use case: ${i.useCase.title}. ${i.useCase.description}`, "");
  if (i.capabilities?.length)
    push("Capabilities:", ...i.capabilities.map((c) => `- ${c.title}: ${c.description}`), "");
  if (i.outcomes?.length) push("Outcomes we design for:", ...i.outcomes.map((o) => `- ${o}`), "");
  if (i.guardrail) push(`Guardrail: ${i.guardrail}`, "");
  const rel = i.services
    .map((slug) => serviceList.find((s) => s.path === `/services/${SERVICE_SLUG_REDIRECTS[slug] ?? slug}`))
    .filter(Boolean) as Svc[];
  if (rel.length) push(`Related services: ${rel.map((s) => `${s.name} (${url(s.path)})`).join(", ")}`, "");
}

push("## Projects", "");
for (const p of projects) {
  push(`### ${p.title}`, "", `URL: ${url(`/projects/${p.slug}`)}`);
  if (p.year) push(`Year: ${p.year}`);
  push(`Category: ${p.category}`);
  if (p.client) push(`Client: ${p.client}`);
  if (p.href && !p.isPrivate) push(`Live: ${p.href}`);
  push("", p.description, "");
  if (p.problem) push("The problem:", p.problem, "");
  if (p.solution) push("The solution:", p.solution, "");
  if (p.stack?.length) push(`Tech stack: ${p.stack.join(", ")}`, "");
  if (p.results) push("Results:", p.results, "");
}

push("## FAQ", "", ...faqs.flatMap((f) => [`- Q: ${f.q}`, `  A: ${f.a}`]), "");

writeFileSync("public/llms.txt", llms);
writeFileSync("public/llms-full.txt", out.join("\n"));
console.log(
  `[llms] ${serviceList.length} services, ${industries.length} industries, ${projects.length} projects written.`
);
