import { services } from "./services";
import { industries } from "./industries";

/**
 * Hero data for every page: the background carousel's slides, the imagery that
 * goes inside the right-hand glass box, and the crop that box is cut to.
 *
 * Slides are *photo manifest keys* (src/content/photos.json, written by
 * scripts/unsplash-sync.mjs), never URLs — an unresolved key is dropped by
 * `heroSlides()` rather than rendering a hole, so a half-synced manifest still
 * ships. Every slide carries its own alt text, because the background photo is
 * the only illustration some of these pages have.
 *
 * Page topic drives the choice: the legal page gets law and office interiors,
 * healthcare gets clinical and device imagery, and so on.
 */

/** The six hero crops, one per archetype. See `.hero-shape-*` in globals.css. */
export const HERO_SHAPES = ["angled", "bento", "cinematic", "arch", "editorial", "notched"] as const;
export type HeroShape = (typeof HERO_SHAPES)[number];

/** Archetype → crop. The archetype rotation already guarantees that no two
 *  neighbouring pages in the nav share one, so the silhouettes never repeat. */
export const SHAPE_FOR_ARCHETYPE: Record<"A" | "B" | "C" | "D" | "E" | "F", HeroShape> = {
  A: "angled",
  B: "bento",
  C: "cinematic",
  D: "arch",
  E: "editorial",
  F: "notched",
};

export interface HeroSlideSpec {
  /** Key into the photo manifest. */
  photo: string;
  /** Short caption shown beside the carousel controls. */
  label: string;
  /** Meaningful alt text. The background is decorative only where the same
   *  image also appears in the glass box; `heroSlides()` handles that. */
  alt: string;
}

export interface HeroChip {
  value: string;
  label: string;
}

export interface PageHero {
  slides: HeroSlideSpec[];
  /** Stat chips inside the glass box. Two reads best, three is the maximum. */
  chips?: HeroChip[];
  shape: HeroShape;
}

const s = (photo: string, label: string, alt: string): HeroSlideSpec => ({ photo, label, alt });

/* ---------- Static pages ---------- */

/** Home — archetype D, so the arch crop. */
export const homeHeroSlides: HeroSlideSpec[] = [
  s("hero-voice", "Voice", "An agent on a call, handling a routine request end to end"),
  s("hero-team", "Delivery", "The delivery team reviewing an agent's transcripts together"),
  s("hero-code", "Engineering", "Agent orchestration code open on a developer's screen"),
  s("hero-city", "Scale", "A city at dusk, standing in for the operations these systems run"),
  s("hero-phone", "Channels", "A customer reaching support from a phone"),
  s("home-principle", "Governance", "A reviewer signing off on an automated decision"),
];

export const pageHeroes = {
  home: {
    slides: homeHeroSlides,
    shape: SHAPE_FOR_ARCHETYPE.D,
    /* Counted from the content, never typed in, so adding a service or a
       sector updates the hero chip with it. */
    chips: [
      { value: String(services.length), label: "Services" },
      { value: String(industries.length), label: "Industries" },
    ],
  },

  services: {
    slides: [
      s("service-ai-voice-agents", "Voice agents", "A phone agent taking an inbound call"),
      s("service-ai-chatbots", "Chatbots", "A guided chat assistant qualifying a request"),
      s("service-rag-chatbots", "Retrieval", "Approved documents an assistant answers from"),
      s("service-ai-automation", "Automation", "A workflow routing documents between systems"),
      s("service-mcp-integrations", "Integration", "Connected business systems on one console"),
      s("service-web-development", "Product", "The web product that puts an agent in front of users"),
    ],
    chips: [
      { value: String(services.length), label: "Services" },
      { value: "3", label: "Practice areas" },
    ],
    shape: SHAPE_FOR_ARCHETYPE.B,
  },

  /** AI voice agents — archetype A, so the angled crop. Its own photo set:
   *  the call itself, the floor it lands on, and the systems behind it. */
  voiceAgents: {
    slides: [
      s("voice-hero", "On the line", "A headset beside a laptop, the desk an inbound call lands on"),
      s("voice-handoff", "Handoff", "A support agent picking up a call an agent could not finish"),
      s("voice-reception", "Front desk", "A reception desk where appointment calls arrive all day"),
      s("voice-floor", "Volume", "An operations floor absorbing the calls an agent does not take"),
      s("voice-dispatch", "Dispatch", "A dispatch console where status calls are answered"),
      s("voice-telephony", "Telephony", "The network the agent's calls are carried over"),
    ],
    chips: [
      { value: "<700ms", label: "Turn latency, targeted" },
      { value: "100%", label: "Calls transcribed" },
    ],
    shape: SHAPE_FOR_ARCHETYPE.A,
  },

  enterpriseAi: {
    slides: [
      s("hero-code", "Platform", "Enterprise agent platform code under review"),
      s("service-mcp-integrations", "Integration", "AI connected to the systems a business already runs"),
      s("industry-manufacturing", "Operations", "A plant floor whose workflows the platform automates"),
      s("industry-finance", "Controls", "A finance team's approval controls on screen"),
      s("work-compliance", "Assurance", "An audit trail being checked before release"),
      s("hero-city", "Scale", "A business district at dusk, the scale these systems serve"),
    ],
    chips: [{ value: "AA", label: "Accessibility" }, { value: "100%", label: "Audited steps" }],
    shape: SHAPE_FOR_ARCHETYPE.D,
  },

  work: {
    slides: [
      s("work-hero", "Selected work", "A delivered system in use by the team that runs it"),
      s("work-voice", "Voice", "A call centre whose inbound volume an agent absorbs"),
      s("work-ops", "Operations", "An operations board tracking automated handoffs"),
      s("work-knowledge", "Knowledge", "A document library an assistant answers from"),
      s("work-compliance", "Compliance", "A compliance review of an automated workflow"),
      s("work-field", "Field", "Field staff receiving dispatch updates"),
    ],
    chips: [{ value: "6", label: "Case snapshots" }, { value: "6", label: "Sectors" }],
    shape: SHAPE_FOR_ARCHETYPE.B,
  },

  insights: {
    slides: [
      s("insights-hero", "Insights", "Notes from building and evaluating agents"),
      s("insights-evals", "Evaluation", "An evaluation run scoring an agent's answers"),
      s("insights-governance", "Governance", "A governance review of a model's decisions"),
      s("insights-retrieval", "Retrieval", "A retrieval index being inspected passage by passage"),
      s("insights-voice", "Voice", "A voice agent's transcript annotated after a call"),
      s("insights-cost", "Cost", "Unit economics of running an agent in production"),
    ],
    chips: [{ value: "7", label: "Articles" }, { value: "4", label: "Themes" }],
    shape: SHAPE_FOR_ARCHETYPE.F,
  },

  about: {
    slides: [
      s("about-studio", "Studio", "The studio where the delivery team works"),
      s("about-team", "Team", "The team in a working session"),
      s("about-figure", "Craft", "Close work on a system's interface"),
      s("hero-team", "Delivery", "A delivery review in progress"),
      s("hero-code", "Engineering", "The engineering behind an agent platform"),
      s("home-principle", "Principles", "A person signing off on an automated decision"),
    ],
    chips: [{ value: "AA", label: "Contrast floor" }, { value: "6", label: "Layout archetypes" }],
    shape: SHAPE_FOR_ARCHETYPE.E,
  },

  careers: {
    slides: [
      s("careers-studio", "Studio", "The studio our team works from"),
      s("careers-craft", "Craft", "Detailed work on a product surface"),
      s("careers-remote", "Remote", "A team member working remotely"),
      s("hero-team", "Team", "A working session with the whole team"),
      s("about-studio", "Space", "The space the team shares"),
      s("hero-code", "Engineering", "Engineering work on an agent system"),
    ],
    chips: [{ value: "Remote", label: "First" }, { value: "AA", label: "By default" }],
    shape: SHAPE_FOR_ARCHETYPE.B,
  },

  contact: {
    slides: [
      s("contact-hero", "Start here", "A first conversation about a new system"),
      s("hero-phone", "Call", "Reaching the team by phone"),
      s("hero-team", "Team", "The team who will scope the work"),
      s("hero-city", "Reach", "The regions we deliver into"),
      s("about-studio", "Studio", "The studio the work happens in"),
      s("work-hero", "Delivery", "A system delivered and running"),
    ],
    chips: [{ value: "1 week", label: "To a scope" }, { value: "3", label: "Regions" }],
    shape: SHAPE_FOR_ARCHETYPE.A,
  },
} satisfies Record<string, PageHero>;

/* ---------- Dynamic pages ----------
   Detail pages all share one template, so their crop cannot come from an
   archetype. It is taken from the item's position in its own list instead,
   which makes the silhouette differ from both of its neighbours while staying
   stable for a given slug. */

const shapeByIndex = (i: number): HeroShape => HERO_SHAPES[i % HERO_SHAPES.length];

/** Topical background set for one service page: its own photo first, then
 *  neighbouring services, so each page's carousel is about that service. */
export function serviceHero(slug: string): PageHero {
  const i = Math.max(0, services.findIndex((x) => x.slug === slug));
  const self = services[i] ?? services[0];
  const others = services.filter((x) => x.slug !== self.slug).slice(0, 4);
  const service = (x: { slug: string; name: string; summary: string }, label?: string) =>
    s(`service-${x.slug}`, label ?? x.name, `${x.name}: ${x.summary}`);
  return {
    slides: [
      service(self, self.name),
      s("hero-team", "Delivery", `The team that builds and runs ${self.name.toLowerCase()}`),
      ...others.map((x) => service(x)),
      s("hero-code", "Engineering", "The engineering behind the service"),
    ].slice(0, 6),
    chips: [
      { value: String(self.includes?.length ?? 3), label: "In scope" },
      { value: "AA", label: "Accessible" },
    ],
    shape: shapeByIndex(i),
  };
}

/**
 * Topical background set for one industry page: the vertical's own photo
 * first, then the services that vertical actually uses, then neutral delivery
 * imagery to fill out six.
 *
 * It deliberately does NOT borrow other verticals' photos to pad the list —
 * doing that put a swimming pool and a football pitch in the legal page's
 * carousel. Everything a visitor sees here is either this sector or the work
 * we do in it.
 */
const NEUTRAL_FILL: HeroSlideSpec[] = [
  s("hero-team", "Delivery", "The delivery team reviewing a system together"),
  s("hero-code", "Engineering", "The engineering behind the system"),
  s("about-studio", "Studio", "The studio the work happens in"),
];

export function industryHero(slug: string): PageHero {
  const i = Math.max(0, industries.findIndex((x) => x.slug === slug));
  const self = industries[i] ?? industries[0];
  const used = (self.services ?? [])
    .map((sv) => services.find((x) => x.slug === sv))
    .filter((x): x is NonNullable<typeof x> => Boolean(x))
    .slice(0, 3);
  return {
    slides: [
      s(`industry-${self.slug}`, self.name, `${self.name}: ${self.useCase.description}`),
      ...used.map((x) =>
        s(`service-${x.slug}`, x.name, `${x.name} applied to ${self.name.toLowerCase()}`),
      ),
      ...NEUTRAL_FILL,
    ].slice(0, 6),
    chips: [
      { value: String(self.metrics?.length ?? self.services.length), label: "Use cases" },
      { value: String(self.services.length), label: "Services applied" },
    ],
    shape: shapeByIndex(i + 2),
  };
}
