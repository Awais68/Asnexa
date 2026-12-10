import Image from "next/image";
import { Photo } from "@/components/Photo";
import { photo } from "@/lib/photos";
import type { ImageSlot } from "@/content/ds/kit-types";

/**
 * Every photograph on the site goes through here, which guarantees four
 * things no page has to remember:
 *
 *  1. a consistent dark duotone treatment, so photos never break the theme
 *  2. real alt text from the content file (decorative art passes alt: "")
 *  3. a solid colour fill behind the image while it loads, taken from the
 *     photo's own dominant colour — the blur-up placeholder
 *  4. no broken slot: an unresolved key renders a solid panel instead of
 *     an empty box or a 404
 *
 * Photos are resolved at authoring time into src/content/photos.json by
 * scripts/unsplash-sync.mjs and served from Unsplash's image CDN with
 * attribution, so the site makes no API calls while serving pages.
 */
export function KitImage({
  slot,
  sizes,
  treatment = "duotone",
  priority = false,
  credit = false,
  fill = false,
  className = "",
}: {
  slot: ImageSlot;
  /** Required: tells the browser which width to fetch. */
  sizes: string;
  treatment?: "duotone" | "soft" | "none";
  /** Only for an above-the-fold hero image. */
  priority?: boolean;
  credit?: boolean;
  /**
   * Stretch to a positioned ancestor instead of establishing its own box.
   * Use this rather than passing `absolute inset-0` through `className`:
   * the root would then carry both `relative` and `absolute`, and the one
   * that won would collapse the image to zero height.
   */
  fill?: boolean;
  className?: string;
}) {
  const record = slot.src ? null : photo(slot.photoKey);

  return (
    <div className={`${fill ? "absolute inset-0" : "relative"} isolate overflow-hidden ${className}`}>
      {slot.src ? (
        // Curated local image from /public, served through Next's optimizer.
        <Image
          src={slot.src}
          alt={slot.alt}
          fill
          sizes={sizes}
          preload={priority}
          className="object-cover transition-transform duration-700 ease-[var(--ease-out-soft)]"
        />
      ) : record ? (
        <Photo
          photo={record}
          alt={slot.alt}
          sizes={sizes}
          preload={priority}
          className="transition-transform duration-700 ease-[var(--ease-out-soft)]"
        />
      ) : (
        // Fallback art, not a placeholder: on-theme and intentional.
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-edge"
        />
      )}
      {treatment !== "none" && (
        <div aria-hidden="true" className={treatment === "duotone" ? "duotone" : "duotone duotone-soft"} />
      )}
      {slot.caption && (
        <figcaption className="absolute inset-x-0 bottom-0 bg-scrim-strong px-5 pb-4 pt-4 text-sm text-on-photo">
          {slot.caption}
        </figcaption>
      )}
    </div>
  );
}
