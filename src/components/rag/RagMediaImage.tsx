import Image from "next/image";
import { KitImage } from "@/components/kit";
import type { RagMedia } from "@/content/pages/rag-chatbots";

/**
 * One image slot on the RAG page, from either source: an Unsplash manifest key
 * goes through KitImage, and a local file gets the same duotone wash so the
 * two kinds sit together without a visible seam.
 *
 * `wipe` opts a local image into RagScrollFx's section transition: a solid
 * curtain that lifts off the photo as it scrolls in, while the photo settles
 * from a slight zoom. The curtain renders collapsed (scaleY 0), so without
 * JavaScript, or with motion off, the photo is simply there.
 */
export function RagMediaImage({
  media,
  sizes,
  className = "",
  fill = false,
  treatment = "duotone",
  wipe = false,
  priority = false,
}: {
  media: RagMedia;
  sizes: string;
  className?: string;
  fill?: boolean;
  treatment?: "duotone" | "soft" | "none";
  wipe?: boolean;
  priority?: boolean;
}) {
  if ("photoKey" in media) {
    return <KitImage slot={media} sizes={sizes} className={className} fill={fill} treatment={treatment} />;
  }
  return (
    <div
      data-rag-wipe={wipe ? "" : undefined}
      className={`${fill ? "absolute inset-0" : "relative"} isolate overflow-hidden bg-edge ${className}`}
    >
      <Image
        src={media.src}
        alt={media.alt}
        fill
        sizes={sizes}
        priority={priority}
        data-rag-zoom={wipe ? "" : undefined}
        className="object-cover will-change-transform"
      />
      {treatment !== "none" && (
        <div aria-hidden="true" className="duotone duotone-soft" />
      )}
      {wipe && (
        <div
          aria-hidden="true"
          data-rag-curtain
          className="absolute inset-0 z-10 origin-top scale-y-0 bg-accent-2"
        />
      )}
    </div>
  );
}
