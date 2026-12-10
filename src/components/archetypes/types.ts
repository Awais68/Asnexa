/**
 * Layout archetypes A–F.
 *
 * The theme is identical on every page; the *structure* is not. Each page is
 * assigned one archetype, and no two neighbouring pages in the nav share one.
 * That is what stops 30+ data-driven pages from reading as one template.
 *
 *   A  SplitStickyHero      split hero + sticky scroll story
 *   B  BentoHero            bento grid hero
 *   C  HorizontalShowcase   horizontal scroll showcase
 *   D  SceneHero            full-bleed 3D scene hero
 *   E  EditorialHero        editorial / magazine hero
 *   F  PinnedTimelineHero   pinned timeline / process hero
 *
 * Each also declares which clip-path techniques it uses (1–5), so a page can
 * be checked against the "1–2 techniques per page, a different mix each time"
 * rule at a glance.
 */
import type { BentoTile, ImageSlot, Phase, PullQuote, ShowcaseItem, Stat } from "@/content/ds/kit-types";
import type { HeroChip, HeroShape, HeroSlideSpec } from "@/content/hero";

export type ArchetypeId = "A" | "B" | "C" | "D" | "E" | "F";

/** Shared hero content. `titleLines` are rendered as masked rows for the split reveal. */
export interface HeroContent {
  eyebrow: string;
  titleLines: string[];
  /** Final line, rendered in the solid accent colour. */
  accentLine?: string;
  lead: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  /** Small proof chips under the buttons. Keep to three. */
  chips?: string[];
  image?: ImageSlot;
  /**
   * The shared hero: background carousel slides, the stat chips that go in the
   * glass box, and the crop that box is cut to. Supplied by every real page;
   * omit it and the archetype falls back to its pre-carousel hero, which is
   * what /design-system renders its six demos with.
   */
  media?: { slides: HeroSlideSpec[]; chips?: HeroChip[]; shape: HeroShape };
}

export interface ArchetypeAProps {
  hero: HeroContent;
  /** The sticky-side figure, plus the panels that scroll past it. */
  story: { title: string; body: string }[];
  /** Floated circular badge (clip-path technique 1). */
  badge?: Stat;
}

export interface ArchetypeBProps {
  hero: HeroContent;
  tiles: BentoTile[];
}

export interface ArchetypeCProps {
  eyebrow: string;
  title: string;
  intro: string;
  items: ShowcaseItem[];
}

export interface ArchetypeDProps {
  hero: HeroContent;
  /** Labels orbiting the 3D core. Three to five reads best. */
  orbitLabels?: string[];
}

export interface ArchetypeEProps {
  hero: HeroContent;
  /** Opening passage. The first paragraph gets a drop cap. */
  body: string[];
  /** Squeezed between two opposing floats (clip-path technique 4). */
  quote?: PullQuote;
  /** Organic floated figure (clip-path technique 5). */
  figure?: ImageSlot;
}

export interface ArchetypeFProps {
  hero: HeroContent;
  phases: Phase[];
}

/** Documentation metadata, used by /design-system and page review. */
export const archetypes: Record<
  ArchetypeId,
  { name: string; summary: string; techniques: number[]; bestFor: string }
> = {
  A: {
    name: "Split Hero + Sticky Scroll Story",
    summary: "Two columns: a sticky statement on one side, story panels scrolling past on the other.",
    techniques: [1],
    bestFor: "Service pages that have to explain a sequence of ideas in order.",
  },
  B: {
    name: "Bento Grid Hero",
    summary: "Short headline over a mixed-span tile grid that mixes copy, a figure and a statistic.",
    techniques: [3],
    bestFor: "Overview and platform pages with many peer-level entry points.",
  },
  C: {
    name: "Horizontal Scroll Showcase",
    summary: "A pinned section whose rail translates sideways as the page scrolls; a swipe rail on mobile.",
    techniques: [2],
    bestFor: "Case snapshots, capability tours, anything with a natural running order.",
  },
  D: {
    name: "Full-Bleed 3D Scene Hero",
    summary: "Headline over a lazily mounted glass-core WebGL scene, with a CSS orb fallback.",
    // None: the scene is the hero's artwork, so adding a clipped figure on top
    // would be decoration competing with decoration.
    techniques: [],
    bestFor: "Flagship pages: the homepage and the top-level enterprise AI page.",
  },
  E: {
    name: "Editorial / Magazine Hero",
    summary: "Long-form opening with a drop cap, an organic floated figure and a squeezed pull-quote.",
    techniques: [4, 5],
    bestFor: "Insight articles, points of view, governance and security writing.",
  },
  F: {
    name: "Pinned Timeline / Process Hero",
    summary: "The intro column pins while the numbered phases scroll past it.",
    techniques: [2],
    bestFor: "Process, methodology and engagement-model pages.",
  },
};
