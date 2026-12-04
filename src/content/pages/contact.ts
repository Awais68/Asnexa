/**
 * Contact / book a call content. Archetype A (split hero + sticky story).
 *
 * There is no connected contact endpoint yet, and this page does not pretend
 * otherwise: the brief builder assembles text the visitor copies, and every
 * route to an actual human is stated as what it is.
 */
import type { FaqEntry, Phase, Stat } from "@/content/ds/kit-types";
import type { HeroContent } from "@/components/archetypes/types";
import { pageHeroes } from "../hero";

export const contactHero: HeroContent = {
  eyebrow: "Start a project",
  titleLines: ["Book a call about", "one workflow,"],
  accentLine: "not a roadmap.",
  lead:
    "Thirty minutes, no deck. Tell us the job that needs doing and who does it today; we will tell you whether AI is the right tool, what the narrow first slice looks like, and roughly what it costs. If the answer is that you should not build it, you will get that answer too.",
  primary: { label: "Build a project brief", href: "#start" },
  secondary: { label: "What happens next", href: "#next" },
  chips: ["No sales sequence", "Reply within two working days", "Straight answer on fit"],
  image: {
    photoKey: "contact-hero",
    alt: "A laptop on a desk showing a video call, with a headset beside it",
  },
  media: pageHeroes.contact,
};

/** The sticky-story panels beside the statement column. */
export const conversationShape = [
  {
    title: "What we will ask you",
    body: "Which workflow, how often it runs, who touches it, which systems it already lives in, and what currently goes wrong. If you can bring one real example end to end, that is worth more than any amount of description.",
  },
  {
    title: "What you should ask us",
    body: "How we would measure it, what we would refuse to automate, who would actually do the work, and what the handover contains. Ask for a workflow we turned down and why — the answer tells you more than a portfolio.",
  },
  {
    title: "What you get afterwards",
    body: "A short written summary: our read on the workflow, the slice we would start with, the risks we noticed, and a cost range. Yours to keep and to shop around with, with no obligation attached.",
  },
  {
    title: "What we will not do",
    body: "Put you into a drip sequence, chase you quarterly, or send a proposal you did not ask for. If the timing is wrong, we will say so and leave it with you to come back.",
  },
];

/** The circular floated badge in the sticky column (clip-path technique 1). */
export const responseBadge: Stat = {
  value: 2,
  suffix: " days",
  label: "Typical reply",
  note: "Our commitment on project enquiries: a reply within two working days, including when the answer is that we are the wrong fit. The social profiles in the footer are not monitored for enquiries.",
};

/** What happens after the first conversation. */
export const nextSteps: Phase[] = [
  {
    title: "You send a brief",
    body: "Use the builder on this page, or write three paragraphs in an email. Either works. What matters is naming one workflow and the systems around it.",
    output: "A short, structured description of the job to be done.",
    duration: "20 minutes",
  },
  {
    title: "We reply with a read",
    body: "Whether this looks like work we should take, what we would want to know before scoping it, and whether anything in it would be cheaper without AI.",
    output: "A written response with an honest fit assessment.",
    duration: "Within 2 working days",
  },
  {
    title: "A call about the workflow",
    body: "Thirty minutes with the people who would do the work, not an account manager. We will want someone who does the job today in the room if possible.",
    output: "A shared understanding of the workflow and its exceptions.",
    duration: "30 minutes",
  },
  {
    title: "A scoped first phase",
    body: "A fixed-fee assessment or a scoped discovery, with a defined deliverable and a date. You approve the number before anything starts.",
    output: "A one-page scope with a fee, a timeline and a named deliverable.",
    duration: "Within a week of the call",
  },
  {
    title: "Kick-off",
    body: "Workflow mapping with your team, then the evaluation set. Nothing gets built until both exist.",
    output: "A workflow map and a versioned evaluation set.",
    duration: "Week one",
  },
];

/** Engagement shapes, so nobody has to guess what to ask for. */
export const engagements = [
  {
    title: "Workflow assessment",
    body: "One workflow, examined properly. We map it, write a starter evaluation set, and tell you whether to build, buy, or leave it alone.",
    meta: "Fixed fee · 2–3 weeks",
    icon: "compass" as const,
  },
  {
    title: "Narrow build",
    body: "One workflow taken to production: prototype, integration, guardrails, staged rollout and handover.",
    meta: "Per phase · 8–16 weeks",
    icon: "workflow" as const,
  },
  {
    title: "Embedded team",
    body: "Two to six of us working alongside your engineers for a quarter or more, on a roadmap you own.",
    meta: "Monthly · 3 months minimum",
    icon: "boxes" as const,
  },
  {
    title: "Second opinion",
    body: "You have a system in flight and want someone to review the retrieval, the evaluation approach or the architecture before it ships.",
    meta: "Fixed fee · 1 week",
    icon: "radar" as const,
  },
];

export const contactFaqs: FaqEntry[] = [
  {
    q: "Is the brief builder sending anything to you?",
    a: "No. It runs entirely in your browser and assembles text you can copy. Nothing is transmitted or stored, which is also why it asks you to leave out personal, patient or confidential details — not because we would mishandle them, but because an unconnected form is the wrong place for them.",
  },
  {
    q: "How do I actually reach a person?",
    a: "Build the brief on this page and copy it — that text is what we want to receive. A published enquiry inbox is being set up and will appear on this page as a direct link the moment it is live; until then, reach us through whichever channel you already have, and send the brief with it. The social profiles in the footer are not monitored for project enquiries.",
  },
  {
    q: "Do you sign NDAs before a first conversation?",
    a: "Yes, and we will sign yours rather than insisting on ours. For a first call it is usually unnecessary — describe the workflow in general terms and keep the specifics for when there is a document in place.",
  },
  {
    q: "What time zones do you work across?",
    a: "European, North American and Gulf hours, by arrangement. We will agree a recurring overlap window at kick-off rather than promising round-the-clock availability we would not keep.",
  },
  {
    q: "Can you start next week?",
    a: "Sometimes for an assessment, rarely for a build. We run a small number of engagements at once on purpose. If we cannot start when you need to, we will say so in the first reply rather than holding a slot we do not have.",
  },
  {
    q: "What if we are not sure AI is the answer?",
    a: "That is a good reason to talk, not a reason to wait. A meaningful share of the enquiries we get are better served by a rules engine, a database index or a redesigned form, and we would rather tell you that in week one than discover it in month four.",
  },
];

export const contactCta = {
  title: "Send the brief,",
  accent: "and we will read it properly.",
  body:
    "Not a form that disappears into a CRM. A person reads what you send and replies with a view on whether this is work we should take on.",
  primary: { label: "Build your brief", href: "#start" },
  secondary: { label: "Read about the studio", href: "/company/about" },
  footnote: "We reply within two working days, including when the answer is no.",
};
