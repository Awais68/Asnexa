import { photo as lookupPhoto, type PhotoRecord } from "@/lib/photos";
import type { HeroSlideSpec } from "@/content/hero";

/** A hero slide with its photo record resolved from the manifest. */
export interface HeroSlide {
  record: PhotoRecord;
  label: string;
  alt: string;
  /** Optional local copy used when a page needs to avoid a third-party LCP request. */
  localSrc?: string;
}

/**
 * Resolve manifest keys to records, dropping any slot the Unsplash sync has
 * not filled yet, so a half-synced manifest still ships rather than rendering
 * a hole. Server-safe on purpose: it runs during prerender, which is what puts
 * the first slide (the LCP image) in the initial HTML.
 */
export function heroSlides(specs: HeroSlideSpec[]): HeroSlide[] {
  return specs.flatMap((spec, index) => {
    const record = lookupPhoto(spec.photo);
    return record
      ? [{
          record,
          label: spec.label,
          alt: spec.alt,
          ...(index === 0 && spec.photo === "service-ai-chatbots"
            ? { localSrc: "/images/ai-chatbots-hero.jpg" }
            : {}),
        }]
      : [];
  });
}
