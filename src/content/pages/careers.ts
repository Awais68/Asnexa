/**
 * Careers page. Archetype B (bento grid hero).
 *
 * No role here is posted as open that we cannot actually interview for, and
 * no benefit is listed that is not in place. `status: "pipeline"` renders as
 * a non-applying card with the reason on it.
 */
import type { BentoTile, FaqEntry, Phase, Role, Stat } from "@/content/ds/kit-types";
import type { HeroContent } from "@/components/archetypes/types";
import { pageHeroes } from "../hero";

export const careersHero: HeroContent = {
  eyebrow: "Careers",
  titleLines: ["Small team,"],
  accentLine: "unusually wide scope.",
  lead:
    "We are not hiring at volume and we are not going to pretend otherwise. What we do keep open is a conversation with engineers and designers who are good at the unglamorous parts — evaluation, retrieval, integration, handover — and who would rather own a workflow end to end than a ticket.",
  primary: { label: "Introduce yourself", href: "#roles" },
  secondary: { label: "How we hire", href: "#hiring" },
  chips: ["Remote, across three time zones", "No take-home over four hours", "Paid trial before any offer"],
  media: pageHeroes.careers,
};

export const careersTiles: BentoTile[] = [
  {
    title: "You will talk to clients in week one",
    body: "There is no account layer between an engineer and the person whose workflow they are changing. If that sounds like a cost rather than a benefit, this is not the right studio.",
    icon: "mic",
    span: "2x1",
  },
  {
    title: "Pair programming",
    image: { photoKey: "careers-studio", alt: "Two developers working together at a desk with two monitors" },
    span: "1x2",
  },
  {
    title: "Scope per person",
    // 1x2 so the five tiles tile a 4-column grid exactly (2+2+2+1+1 = 8 cells)
    // rather than leaving a hole in the second row.
    span: "1x2",
    stat: {
      value: 1,
      label: "Workflow you own",
      note: "End to end, from mapping to handover. Not a layer of one, and not a backlog someone else wrote.",
    },
  },
  {
    title: "We write things down",
    body: "Decisions, trade-offs and the reasons we rejected the other option. Being able to write clearly is a hiring criterion here, not a nice-to-have.",
    icon: "compass",
  },
  {
    title: "Craft over velocity",
    image: { photoKey: "careers-craft", alt: "A woodworker's hands shaping a piece of timber with hand tools" },
    span: "2x1",
  },
];

export const roles: Role[] = [
  {
    title: "Applied AI engineer",
    team: "Engineering",
    location: "Remote · Europe, North America or Gulf hours",
    commitment: "Full-time",
    summary:
      "Retrieval systems, evaluation harnesses and the integration work around them. You will scope a workflow with a client, build the eval set, and own the thing through to handover. Strong Python or TypeScript, and the patience to label two hundred cases before writing a prompt.",
    status: "open",
  },
  {
    title: "Product engineer (web)",
    team: "Engineering",
    location: "Remote · Europe or Gulf hours",
    commitment: "Full-time",
    summary:
      "The interface layer: Next.js and TypeScript, accessible by default, performance treated as a feature. You will build the admin tools and operator interfaces that decide whether an agent is actually usable by the team it was built for.",
    status: "open",
  },
  {
    title: "Product designer",
    team: "Design",
    location: "Remote · Europe or Gulf hours",
    commitment: "Contract, with a view to permanent",
    summary:
      "Designing interfaces for systems that are sometimes wrong: approval queues, confidence states, escalation paths and the moment a person has to take over. Systems thinking and real craft in equal measure.",
    status: "open",
  },
  {
    title: "Evaluation specialist",
    team: "Engineering",
    location: "Remote",
    commitment: "Part-time or contract",
    summary:
      "Building labelled sets with domain experts, resolving their disagreements, and turning the result into a gate that runs in CI. Half methodology, half diplomacy.",
    status: "pipeline",
  },
  {
    title: "Delivery lead",
    team: "Operations",
    location: "Remote · Europe hours",
    commitment: "Full-time",
    summary:
      "Owning scope, sequence and the client relationship across two or three concurrent engagements, without becoming the layer that engineers have to talk through.",
    status: "pipeline",
  },
];

/** Hiring process, stated as commitments with real time costs. */
export const hiringProcess: Phase[] = [
  {
    title: "You write to us",
    body: "A few paragraphs about something you built and what was hard about it. No cover letter formula, and a CV only if you have one handy — a repository or a write-up works just as well.",
    output: "A reply within five working days, either way.",
    duration: "30 minutes of your time",
  },
  {
    title: "A conversation, not a screen",
    body: "Forty-five minutes with someone who does the job, about work you have done. No algorithm questions and no puzzles.",
    output: "A clear yes or no, with the reasoning.",
    duration: "45 minutes",
  },
  {
    title: "A scoped exercise",
    body: "A realistic problem, capped at four hours, that we pay for. You keep the work and the rights to it, and we will not use it for anything.",
    output: "Something concrete to talk about, and a paid invoice.",
    duration: "4 hours, paid",
  },
  {
    title: "Review together",
    body: "You walk us through your decisions and we argue about the trade-offs. We are interested in what you chose not to do.",
    output: "A technical discussion that is also a preview of how we work.",
    duration: "60 minutes",
  },
  {
    title: "A paid trial week",
    body: "Before any offer, a week on a real engagement at your day rate. It is as much your evaluation of us as ours of you, and either side can stop at the end of it with no hard feelings.",
    output: "An offer, or an honest conversation about why not.",
    duration: "1 week, paid",
  },
];

/** What the studio offers. Only things that are actually in place. */
export const whatWeOffer = [
  {
    title: "Remote, with real overlap",
    body: "No office to commute to. We agree a four-hour overlap window per engagement rather than pretending time zones do not exist.",
    icon: "network" as const,
  },
  {
    title: "Paid at every stage",
    body: "The exercise is paid. The trial week is paid at your day rate. We do not ask for unpaid work at any point in the process.",
    icon: "shield" as const,
  },
  {
    title: "One workflow, owned",
    body: "You take something from the first client conversation through to the handover session. Breadth over depth of ticket.",
    icon: "workflow" as const,
  },
  {
    title: "Time to write",
    body: "Insights pieces are written during working hours by the people who did the work. It is part of the job, not an evening hobby.",
    icon: "sparkles" as const,
  },
];

export const careersStats: Stat[] = [
  {
    value: 3,
    label: "Roles genuinely open",
    note: "Open means we have the work and can interview now. The two marked 'in the pipeline' are not open, and say so.",
  },
  {
    value: 4,
    suffix: " hrs",
    label: "Longest exercise",
    note: "Capped and paid. If an exercise needs a weekend, the exercise is badly designed.",
  },
  {
    value: 5,
    label: "Working days to a reply",
    note: "Our commitment on every application, including the ones we turn down.",
  },
  {
    value: 1,
    suffix: " week",
    label: "Paid trial before an offer",
    note: "At your day rate, on real work, with either side free to stop at the end.",
  },
];

export const careersFaqs: FaqEntry[] = [
  {
    q: "Are you really hiring, or is this a pipeline page?",
    a: "Both, and each card says which. Three roles are open: we have the work and can interview now. Two are marked 'in the pipeline', which means we expect to need them and are happy to talk early, but there is no live process behind them. We are not collecting CVs for roles that do not exist.",
  },
  {
    q: "Do I need AI or machine-learning experience?",
    a: "For the applied AI engineer role, you need to have built something real with retrieval or agents — production, not a tutorial. For the product engineer and designer roles, no: we would rather hire a strong engineer or designer and teach the AI specifics than the reverse.",
  },
  {
    q: "What does the paid trial week involve?",
    a: "Real work on a live engagement, at your day rate, with a defined deliverable. You work the way we actually work, with the people you would work with. At the end either side can walk, and you keep the fee regardless.",
  },
  {
    q: "What is the salary?",
    a: "We quote a range in the first conversation, before the exercise, based on the role and your location. We do not ask what you currently earn, and we do not negotiate against another candidate's number.",
  },
  {
    q: "Can I apply if I am not in your time zones?",
    a: "Write to us and say what overlap you can offer. The constraint is a reliable four-hour window with the engagement team, not a specific country. We have turned down otherwise excellent candidates over this, so it is worth raising early.",
  },
  {
    q: "Do you take interns or junior engineers?",
    a: "Not at the moment, honestly. A team this small cannot give a junior engineer the supervision they deserve, and taking one on anyway would be unfair to them. That changes as the team grows, and we would rather say so than keep a hopeful line on the page.",
  },
];

export const careersCta = {
  title: "No open role fits,",
  accent: "but you think we should talk?",
  body:
    "Write anyway. Tell us what you build, what you are good at that nobody asks for, and what you would want to own here. We read everything and reply within five working days.",
  primary: { label: "Introduce yourself", href: "/contact" },
  secondary: { label: "Read about the studio", href: "/company/about" },
  footnote: "Applications are read by the people you would work with, not by a filter.",
};
