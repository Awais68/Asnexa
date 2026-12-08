// ─────────────────────────────────────────────────────────────
// The assistant's knowledge, as retrievable sections.
//
// Every file in src/data/ is registered in KNOWLEDGE_SOURCES below and turned
// into sections of a few hundred words, each tied to the real page that
// renders it, so a citation always links somewhere a visitor can read more.
// A test fails when a new src/data/ file is not registered here.
//
// Imports are relative with .ts extensions (no "@/" alias) so that
// scripts/eval-chat.ts can load this with plain `node`.
// ─────────────────────────────────────────────────────────────

import * as certificationsData from "../../data/certifications.ts";
import * as digitalFte from "../../data/digital-fte.ts";
import * as generativeAi from "../../data/generative-ai.ts";
import { projects } from "../../data/projects.ts";
import { servicePages } from "../../data/service-pages.ts";
import * as site from "../../data/site.ts";
import * as skills from "../../data/skills.ts";
import { products } from "../../data/products.ts";
import { serviceHref } from "../service-redirects.ts";
import { capabilities, capabilityTiers } from "../../data/capabilities.ts";
import { externalPosts, MEDIUM_URL } from "../../data/blog-external.ts";

export type KnowledgeSection = {
  /** Stable id, e.g. "service-pages:rag-chatbot-development:offerings". */
  id: string;
  /** Heading the model sees. */
  title: string;
  /** Title of the page `url` points at, used for citations. */
  pageTitle: string;
  /** Site-relative URL of the page that renders this content. */
  url: string;
  body: string;
};

/** Sections stay under this so six of them fit the prompt budget. */
export const MAX_SECTION_CHARS = 2400;

// ── Flattening ───────────────────────────────────────────────

/** Presentation-only fields that carry no facts. */
const SKIP_KEY = /^(icon|color|image|images|preview|file|scene|highlight|accent|tint|lib|logo|avatar|cover|imageSecondary|photo)$|Alt$/;

/** Plain text from any data value: strings and numbers, depth first. */
export function flatten(value: unknown): string {
  if (typeof value === "string") return value.trim();
  if (typeof value === "number") return String(value);
  if (Array.isArray(value)) {
    const parts = value.map(flatten).filter(Boolean);
    return value.every((v) => typeof v === "string" || typeof v === "number")
      ? parts.join(", ")
      : parts.map((p) => `- ${p}`).join("\n");
  }
  if (typeof value === "object" && value !== null) {
    return Object.entries(value)
      .filter(([k]) => !SKIP_KEY.test(k))
      .map(([, v]) => flatten(v))
      .filter(Boolean)
      .join(". ")
      .replace(/\.\.\s/g, ". ")
      .replace(/([?!:])\. /g, "$1 ");
  }
  return "";
}

/**
 * Splits text that runs past MAX_SECTION_CHARS into numbered parts at line
 * breaks, so one long FAQ list doesn't crowd everything else out of the prompt.
 */
function split(section: KnowledgeSection): KnowledgeSection[] {
  if (section.body.length <= MAX_SECTION_CHARS) return [section];
  const parts: string[] = [];
  let current = "";
  for (const line of section.body.split("\n")) {
    if (current && current.length + line.length + 1 > MAX_SECTION_CHARS) {
      parts.push(current);
      current = "";
    }
    current = current ? `${current}\n${line}` : line.slice(0, MAX_SECTION_CHARS);
  }
  if (current) parts.push(current);
  return parts.map((body, i) => ({
    ...section,
    id: `${section.id}:${i + 1}`,
    title: `${section.title} (part ${i + 1})`,
    body,
  }));
}

function section(
  id: string,
  title: string,
  url: string,
  pageTitle: string,
  body: string
): KnowledgeSection[] {
  return split({ id, title, url, pageTitle, body: body.trim() });
}

// ── Per-file builders ────────────────────────────────────────

function fromSite(): KnowledgeSection[] {
  const {
    serviceDetails,
    caseStudies,
    experience,
    testimonials,
    faqs,
    publishedBlogPosts: blogPosts,
    skillsDetailed,
    techStack,
    skillsRow1,
    skillsRow2,
    industries,
    whatsDifferent,
    comparisonRows,
    process,
    profile,
  } = site;
  const projectSlugs = new Set(projects.map((p) => p.slug));

  return [
    ...serviceDetails.flatMap((d) => {
      const url = serviceHref(d.slug);
      return [
        ...section(
          `site:service:${d.slug}`,
          `${d.title}: overview and pricing`,
          url,
          d.title,
          `${d.title}: ${d.subtitle}
${d.description}
Included: ${d.included.join("; ")}
Tech: ${d.tech.join(", ")}
Pricing: ${d.pricing
            .map(
              (p) =>
                `${p.name} ${p.price}${p.unit}${p.popular ? " (most popular)" : ""} [${p.features.join(", ")}]`
            )
            .join(" | ")}`
        ),
        ...section(
          `site:service-process:${d.slug}`,
          `${d.title}: process and FAQs`,
          url,
          d.title,
          `Process: ${d.howItWorks.map((h, i) => `${i + 1}. ${h.title}: ${h.description}`).join(" ")}
${d.faqs.map((f) => `Q: ${f.q} A: ${f.a}`).join("\n")}`
        ),
      ];
    }),
    ...caseStudies.flatMap((c) =>
      section(
        `site:case-study:${c.slug}`,
        `${c.title}: case study`,
        projectSlugs.has(c.slug) ? `/projects/${c.slug}` : "/projects?filter=case-studies",
        `${c.title}: Case Study`,
        `${c.category}${c.year ? ` · ${c.year}` : ""}
Tech stack: ${c.stack.join(", ")}
Overview: ${c.description}
The Problem: ${c.problem}
The Solution: ${c.solution}
Results & Impact: ${c.results}
Highlights: ${c.highlights.join("; ")}
How it was solved: ${c.conclusion}`
      )
    ),
    ...section(
      "site:experience",
      "Work experience and career history",
      "/about#experience",
      "About: Experience",
      `Where ${profile.name} has worked, most recent first:\n` +
        experience.map((e) => `${e.role}, ${e.company} (${e.period}): ${e.description}`).join("\n")
    ),
    ...section(
      "site:testimonials",
      "Client testimonials (Fiverr and Upwork)",
      "/about#testimonials",
      "About: Testimonials",
      testimonials.map((t) => `${t.name} (${t.role}, ${t.rating}/5): "${t.quote}"`).join("\n")
    ),
    ...section(
      "site:faq",
      "Frequently asked questions",
      "/#faq",
      "FAQ",
      faqs.map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n")
    ),
    ...section(
      "site:process",
      "How engagements work",
      "/#process",
      "How engagements work",
      `${process.map((p) => `${p.step} ${p.title}: ${p.description}`).join("\n")}
What's different:
${whatsDifferent.map((w) => `- ${w.title}: ${w.description}`).join("\n")}
Industries served: ${industries.join(", ")}`
    ),
    ...section(
      "site:comparison",
      "Human employee vs Digital FTE (AI employee)",
      "/about",
      "About",
      comparisonRows.map((r) => `${r.label}: human = ${r.human}; AI agent = ${r.agent}`).join("\n")
    ),
    ...section(
      "site:skills",
      "Core skills and primary stack",
      "/platform/stack",
      "Tech Stack",
      `${skillsDetailed.map((s) => `${s.name}: ${s.description}`).join("\n")}
Primary stack: ${techStack.map((t) => t.name).join(", ")}
Full tools list: ${Array.from(new Set([...skillsRow1, ...skillsRow2].map((s) => s.name))).join(", ")}`
    ),
    ...section(
      "site:bio",
      `About ${profile.name}`,
      "/about",
      "About",
      `${profile.bioLong}\nAvailability: ${profile.availability}`
    ),
    ...blogPosts.flatMap((p) =>
      section(
        `site:blog:${p.href.replace("/blog/", "")}`,
        `Blog: ${p.title}`,
        p.href,
        p.title,
        `"${p.title}" (${p.date}, ${p.categories.join("/")}) by ${p.author}
${p.excerpt}
${(p.content ?? "").replace(/^#+\s*/gm, "").slice(0, MAX_SECTION_CHARS - 400)}`
      ).slice(0, 1)
    ),
  ];
}

function fromProjects(): KnowledgeSection[] {
  return projects.flatMap((p) =>
    section(
      `projects:${p.slug}`,
      p.title,
      `/projects/${p.slug}`,
      `${p.title}: Case Study`,
      [
        `Category: ${p.category}`,
        p.year ? `Year: ${p.year}` : "",
        p.client ? `Client: ${p.client}` : "",
        `Tags: ${p.tags.join(", ")}`,
        p.stack?.length ? `Tech stack: ${p.stack.join(", ")}` : "",
        `Summary: ${p.description}`,
        p.problem ? `The Problem: ${p.problem}` : "",
        p.solution ? `The Solution: ${p.solution}` : "",
        p.results ? `Results & Impact: ${p.results}` : "",
        p.role ? `Role: ${p.role}` : "",
        p.href ? `Live: ${p.href}` : "",
        p.github ? `GitHub: ${p.github}` : "",
        p.isPrivate ? "Private client work, no public link." : "",
      ]
        .filter(Boolean)
        .join("\n")
    )
  );
}

/** Long service landing pages, cut along their own page sections. */
function fromServicePages(): KnowledgeSection[] {
  return servicePages.flatMap((page) => {
    const url = serviceHref(page.slug);
    const name = page.hero.badge;
    const parts: [string, string, unknown][] = [
      ["intro", "overview and the problem", [page.hero, page.tooling, page.problem]],
      ["offerings", "what is offered", page.offerings],
      ["expertise", "expertise and capabilities", [page.expertise, page.capabilities]],
      ["industries", "industries", page.industries],
      ["process", "process and why work with Awais", [page.process, page.why]],
    ];
    return parts.flatMap(([key, label, value]) =>
      section(`service-pages:${page.slug}:${key}`, `${name}: ${label}`, url, name, flatten(value))
    );
  });
}

/** Every export of a page-content module becomes one section on `url`. */
function fromModule(
  prefix: string,
  mod: Record<string, unknown>,
  url: string,
  pageTitle: string,
  titles: Record<string, string>
): KnowledgeSection[] {
  return Object.entries(mod)
    .filter(([key, value]) => typeof value === "object" && value !== null && !key.endsWith("Slugs"))
    .flatMap(([key, value]) =>
      section(`${prefix}:${key}`, `${pageTitle}: ${titles[key] ?? key}`, url, pageTitle, flatten(value))
    );
}

function fromDigitalFte(): KnowledgeSection[] {
  return fromModule("digital-fte", digitalFte, "/services/ai-agent-development", "AI Agent Development (Digital FTE)", {
    fteHero: "overview",
    fteProblem: "the problem it solves",
    fteDefinition: "what a Digital FTE is",
    fteLoop: "how one shift works",
    fteEngineering: "engineering",
    fteRoles: "roles it can fill",
    fteCapabilities: "capabilities",
    fteComparison: "compared with hiring",
    fteIndustries: "industries",
    fteStack: "tech stack",
    fteProcess: "process",
    fteGuardrails: "guardrails and safety",
    fteDifferentiators: "what is different",
    fteFaqs: "FAQs",
  });
}

function fromGenerativeAi(): KnowledgeSection[] {
  // generative-ai.ts has no route of its own; the Generative AI Development
  // service page covers the same service, so citations point there.
  return fromModule("generative-ai", generativeAi, "/services/generative-ai-development", "Generative AI Development", {
    genaiHero: "overview",
    genaiModels: "model families used",
    genaiChallenges: "why GenAI pilots stall",
    genaiServices: "services",
    genaiUseCases: "use cases",
    genaiIndustries: "industries",
    genaiStack: "tech stack",
    genaiApproach: "approach",
    genaiDifferentiators: "what is different",
    genaiSecurity: "security and data handling",
  });
}

function fromSkills(): KnowledgeSection[] {
  return [
    ...skills.stackGroups.flatMap((g) =>
      section(
        `skills:${g.id}`,
        `Stack: ${g.label}`,
        "/platform/stack",
        "Tech Stack",
        `${g.title}. ${g.copy}\n${g.items.map((i) => `- ${i.name}: ${i.use}`).join("\n")}`
      )
    ),
    ...section(
      "skills:in-practice",
      "Stack combinations used in shipped work",
      "/platform/stack",
      "Tech Stack",
      skills.stackInPractice
        .map((s) => `${s.title}: ${s.copy} Stack: ${s.stack.join(", ")}. Example: ${s.caseLabel} (/projects/${s.caseSlug})`)
        .join("\n")
    ),
    ...section(
      "skills:boundaries",
      "What Awais does not take on",
      "/platform/stack",
      "Tech Stack",
      `${flatten(skills.skillsHero)}\n${skills.stackBoundaries.map((b) => `- ${b.title}: ${b.copy}`).join("\n")}`
    ),
  ];
}

function fromCertifications(): KnowledgeSection[] {
  return section(
    "certifications",
    "Certifications",
    "/about#certifications",
    "About: Certifications",
    certificationsData.certifications
      .map(
        (c) =>
          `${c.title}, ${c.issuer} (${c.date}): ${c.detail}${c.credentialId ? ` Credential ID ${c.credentialId}.` : ""}${c.verifyUrl ? ` Verify: ${c.verifyUrl}` : ""}`
      )
      .join("\n")
  );
}


function fromProducts(): KnowledgeSection[] {
  return products.flatMap((product) =>
    section(
      `products:${product.name.toLowerCase().replace(/\s+/g, "-")}`,
      `Product: ${product.name}`,
      "/services#products",
      "Products",
      `${product.name} (${product.kicker}). Status: ${product.status}. ${product.summary}\n${product.capabilities
        .map((c) => `- ${c}`)
        .join("\n")}\nBuild detail: ${product.href}`
    )
  );
}

function fromCapabilities(): KnowledgeSection[] {
  return [
    // The ordering is a fact about the company, so state it explicitly rather
    // than leaving the model to infer priority from array order.
    ...section(
      "capabilities:order",
      "What AsNexa does, in priority order",
      "/about#capabilities",
      "About: What we do",
      capabilityTiers
        .map(
          (tier) =>
            `${tier.label} tier — ${tier.heading}. ${tier.intro} Includes: ${capabilities
              .filter((c) => c.tier === tier.id)
              .map((c) => c.name)
              .join(", ")}.`
        )
        .join("\n")
    ),
    ...capabilities.flatMap((cap) =>
      section(
        `capabilities:${cap.name.toLowerCase().replace(/\s+/g, "-")}`,
        `Capability: ${cap.name}`,
        "/about#capabilities",
        "About: What we do",
        `${cap.name} (${cap.mode}, ${cap.tier} tier). ${cap.summary}\n${cap.points
          .map((pt) => `- ${pt}`)
          .join("\n")}\nService page: ${cap.href}`
      )
    ),
  ];
}

function fromExternalPosts(): KnowledgeSection[] {
  return section(
    "blog:medium",
    "Articles published on Medium",
    "/blog",
    "Blog",
    `AsNexa publishes write-ups on Medium at ${MEDIUM_URL}.\n${externalPosts
      .map((post) => `- ${post.title}${post.date ? ` (${post.date})` : ""}: ${post.excerpt} Read: ${post.href}`)
      .join("\n")}`
  );
}

/**
 * One builder per file in src/data/. Adding a data file without registering
 * it here fails `sections.test.ts`, so the assistant can't silently miss it.
 */
export const KNOWLEDGE_SOURCES: Record<string, () => KnowledgeSection[]> = {
  "site.ts": fromSite,
  "projects.ts": fromProjects,
  "service-pages.ts": fromServicePages,
  "digital-fte.ts": fromDigitalFte,
  "generative-ai.ts": fromGenerativeAi,
  "skills.ts": fromSkills,
  "certifications.ts": fromCertifications,
  "products.ts": fromProducts,
  "capabilities.ts": fromCapabilities,
  "blog-external.ts": fromExternalPosts,
};

/** Every section, built once at module load. */
export const knowledgeSections: KnowledgeSection[] = Object.values(KNOWLEDGE_SOURCES).flatMap(
  (build) => build()
);
