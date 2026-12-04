/**
 * About page content. Archetype E (editorial / magazine hero).
 *
 * Nothing here invents a founding date, a headcount, an office or a named
 * person. Where a fact would normally go and we do not have an approved one,
 * the copy says what is true instead of estimating.
 */
import type { AccordionItem } from "@/components/kit/Accordion";
import type { FaqEntry, LinkItem, LogoItem, Stat, TimelineItem } from "@/content/ds/kit-types";
import type { HeroContent } from "@/components/archetypes/types";
import { pageHeroes } from "../hero";

export const aboutHero: HeroContent = {
  eyebrow: "About AsNexa",
  titleLines: ["A studio built", "around the boring"],
  accentLine: "half of the problem.",
  lead:
    "Most AI projects do not fail at the model. They fail at the twelve things around it: the retrieval that returns the wrong passage, the integration nobody owns, the approval step that was never designed, the evaluation set that was never written. That is the half we chose to specialise in, because it is the half that decides whether anything reaches production.",
  primary: { label: "Start a project", href: "/contact" },
  secondary: { label: "See how we work", href: "#process" },
  media: pageHeroes.about,
};

export const aboutBody = [
  "AsNexa Technologies is an applied AI studio. We design and build voice agents, chatbots, retrieval assistants and workflow automations, and the web and mobile products that put them in front of people. We work remotely with teams in several markets, and we scope every engagement around a single workflow rather than a technology.",
  "The work is deliberately unfashionable. Before a prompt is written, we sit with the people doing the job and write down what actually happens — including the exceptions that are not in any process document. Then we write down the right answer for a hundred or more real cases. Only then does anything get built, because without that set there is no way to tell improvement from a good demo.",
  "We are a small team by choice. A small team cannot take on a brief it does not understand, cannot hide a weak engineer behind a staffing plan, and cannot promise a delivery date it has not thought through. Those constraints make us slower to start and considerably harder to surprise.",
];

export const aboutQuote = {
  text: "If you cannot explain why the system produced a particular answer, you do not have a product. You have a demo with good lighting.",
  attribution: "How we decide what is ready to ship",
};

export const aboutFigure = {
  photoKey: "about-figure",
  alt: "A drafting table in a daylit studio, with drawings and instruments laid out",
};

/** What the studio actually does, as four plain statements. */
export const whatWeDo = [
  {
    title: "We narrow the brief",
    body: "Almost every project arrives too broad. The first deliverable is usually a smaller version of the request, with the part that can be measured separated from the part that cannot.",
    icon: "compass" as const,
  },
  {
    title: "We build the measurement first",
    body: "An evaluation set of real cases with agreed right answers. It is the only thing that turns 'it seems better' into a number, and it outlives every prompt we write.",
    icon: "gauge" as const,
  },
  {
    title: "We integrate into the real systems",
    body: "The CRM, the telephony stack, the ticketing system, the warehouse. This is where most of the engineering time goes, and pretending otherwise is how estimates go wrong.",
    icon: "cable" as const,
  },
  {
    title: "We hand it over properly",
    body: "Code in your repositories, runbooks your team can follow, and a working session where your engineers change something while we watch. Then we get out of the way.",
    icon: "workflow" as const,
  },
];

/** Operating principles. Each has a consequence, not just a slogan. */
export const principles: AccordionItem[] = [
  {
    title: "A number without a source is a decoration",
    body: "We do not publish accuracy figures, uptime percentages or client outcomes we cannot point at evidence for. Every figure on this site says what it is: a design target, an engagement commitment, or arithmetic on numbers you typed in yourself.",
    answer: "If you ever find a claim here you cannot trace, tell us and we will remove it.",
  },
  {
    title: "Escalation is a feature",
    body: "A system that hands off is doing its job. We design the refusal and escalation paths at the same time as the happy path, and we treat a rising handoff rate as information rather than failure.",
    answer: "Every automated path ships with a defined stop condition and a named human owner.",
  },
  {
    title: "The evaluation set comes before the prompt",
    body: "Writing down the right answers for real cases is slow, political and frequently reveals that the organisation disagrees with itself. It is also the only way to know whether a change helped.",
    answer: "No build phase starts until there is a versioned eval set and a baseline score.",
  },
  {
    title: "Your data is not training data",
    body: "We build retrieval systems. Your content is indexed and fetched at request time, not folded into model weights. Where third-party providers are involved we configure the no-training options their terms offer and write down which provider sees what.",
    answer: "The data-flow diagram is part of the architecture notes, not an appendix.",
  },
  {
    title: "We will tell you when AI is the wrong tool",
    body: "A rules engine, a database index or a better form often beats a model, and costs a fraction as much to run. Saying so has cost us work. It has also kept clients from building something they would have switched off within a year.",
    answer: "If the honest answer is 'do not build this', that is the recommendation you get.",
  },
  {
    title: "Handover is the deliverable",
    body: "A system only your supplier can change is a liability dressed as an asset. We optimise for the day we are not involved — documented decisions, no bespoke tooling where a standard exists, no undocumented glue.",
    answer: "Success is your team shipping a change to it without calling us.",
  },
];

/** Figures about the studio, with the honest caveats attached. */
export const aboutStats: Stat[] = [
  {
    value: "Remote",
    label: "How we work",
    note: "Distributed team, working across European, North American and Gulf time zones. No published office address, because we do not keep one.",
  },
  {
    value: 1,
    label: "Workflow per engagement, to start",
    note: "We scope the first phase around a single workflow. Breadth comes after something is in production.",
  },
  {
    value: "2–6",
    label: "People on an engagement",
    note: "Typical team size: an engineer or two, a designer where there is an interface, and one person accountable for the whole thing.",
  },
  {
    value: 0,
    label: "Client outcomes published",
    note: "We will not publish a case study until a client has approved it in writing. Until then the case snapshots are labelled as illustrative.",
  },
];

/** How the studio got here. Deliberately free of invented dates. */
export const story: TimelineItem[] = [
  {
    title: "The pattern we kept seeing",
    body: "Teams with a working proof of concept and no path to production. The model was fine. The retrieval was guessing, nothing was measured, and no one had decided who was accountable for a wrong answer.",
    meta: "Why the studio exists",
  },
  {
    title: "Specialising in the hard half",
    body: "Rather than compete on model work, we built the practice around what surrounds it: evaluation, retrieval engineering, integration and the governance a regulated client needs before anything goes live.",
    meta: "The position",
  },
  {
    title: "Adding the product layer",
    body: "An agent with no interface is an API nobody uses. We brought web and mobile engineering in-house so the thing we build is usable by the people it was built for, not only by a developer with a token.",
    meta: "The second capability",
  },
  {
    title: "Writing the method down",
    body: "Six phases, an evaluation set before the first prompt, a named approver on every automated decision. Documented so a client can hold us to it and so our own work stays consistent across engagements.",
    meta: "Where we are",
  },
  {
    title: "What is next",
    body: "Publishing the evaluation methodology in full, and the first case studies — with named clients — once those clients have signed off on the numbers.",
    meta: "In progress",
  },
];

/** What we don't do. Reads as a filter, and saves everyone a call. */
export const notForUs = [
  "Staff augmentation by the seat, with no say in how the work is scoped.",
  "Projects where the success criterion is 'launch by the conference', with no measurable outcome behind it.",
  "Deepfakes, synthetic likenesses of real people, and anything whose purpose is to be mistaken for a human when it matters.",
  "Scoring or ranking people — hiring, credit, policing — where a model's error lands on a person who cannot appeal it.",
  "Scraping a site or a dataset whose terms forbid it, however convenient the data would be.",
  "Replacing a team without telling that team, as a brief we are asked to keep from them.",
];

export const stackLogos: LogoItem[] = [
  { name: "TypeScript", logo: "siTypescript" },
  { name: "Next.js", logo: "siNextdotjs" },
  { name: "Python", logo: "siPython" },
  { name: "PostgreSQL", logo: "siPostgresql" },
  { name: "Redis", logo: "siRedis" },
  { name: "Docker", logo: "siDocker" },
  { name: "Kubernetes", logo: "siKubernetes" },
  { name: "Terraform", logo: "siTerraform" },
  { name: "Grafana", logo: "siGrafana" },
  { name: "GitHub Actions", logo: "siGithubactions" },
];

export const relatedLinks: LinkItem[] = [
  { label: "How we work", href: "/company/process", hint: "The six phases in detail", badge: "Soon" },
  { label: "Case snapshots", href: "/work", hint: "Illustrative scenarios, labelled as such" },
  { label: "Insights", href: "/insights", hint: "What we publish and why" },
  { label: "Careers", href: "/company/careers", hint: "How we hire, and what we pay attention to" },
];

export const aboutFaqs: FaqEntry[] = [
  {
    q: "How big is the team?",
    a: "Small, and deliberately. A typical engagement runs with two to six people: one or two engineers, a designer where there is an interface, and one person accountable end to end. We do not publish a headcount, because the honest number changes and a stale one on a website is a claim we would be making every day.",
  },
  {
    q: "Where are you based?",
    a: "We work remotely, across European, North American and Gulf time zones. There is no office address on this site because there is no office to visit. Meetings happen on video, and we overlap with your working hours by agreement rather than by accident.",
  },
  {
    q: "Who owns what we build?",
    a: "You do. Code, infrastructure definitions, prompts, evaluation sets and documentation are delivered into your repositories and accounts. We keep no licence over the deliverables and no lock to our own hosting. Where we reuse a general-purpose internal utility, we say so and licence it to you outright.",
  },
  {
    q: "Why are there no client logos on this site?",
    a: "Because we have not asked for permission to use them, and using a client's mark without written consent is a small lie that undermines everything else on the page. When clients approve, they will appear — with the case study attached.",
  },
  {
    q: "Do you work with agencies or other studios?",
    a: "Yes, as the applied-AI layer on someone else's product engagement. We are comfortable being a named subcontractor and equally comfortable being invisible, provided the scoping and the evaluation discipline survive the arrangement.",
  },
  {
    q: "What does an engagement cost?",
    a: "An assessment of one workflow is a fixed fee agreed in advance. Build work is priced per phase against the scope that comes out of discovery, so you approve the number before each phase starts rather than watching a time-and-materials meter. We will give you a range in the first conversation once we know the workflow.",
  },
];

export const aboutCta = {
  title: "The first conversation is",
  accent: "about the workflow.",
  body:
    "Not the stack, not the model, not the roadmap. Tell us what job needs doing and who does it today, and we will tell you honestly whether this is work we should take.",
  primary: { label: "Start a project", href: "/contact" },
  secondary: { label: "Browse case snapshots", href: "/work" },
};
