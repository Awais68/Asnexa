import Image from "next/image";
import { KitImage } from "@/components/kit";
import type { RagMedia } from "@/content/pages/rag-chatbots";

/**
 * One image slot on the RAG page, from either source: an Unsplash manifest key
 * goes through KitImage, and a local file gets the same duotone wash so the
 * two kinds sit together without a visible seam.
 */
export function RagMediaImage({
  media,
  sizes,
  className = "",
  fill = false,
  treatment = "duotone",
}: {
  media: RagMedia;
  sizes: string;
  className?: string;
  fill?: boolean;
  treatment?: "duotone" | "soft" | "none";
}) {
  if ("photoKey" in media) {
    return <KitImage slot={media} sizes={sizes} className={className} fill={fill} treatment={treatment} />;
  }
  return (
    <div className={`${fill ? "absolute inset-0" : "relative"} isolate overflow-hidden bg-edge ${className}`}>
      <Image src={media.src} alt={media.alt} fill sizes={sizes} className="object-cover object-left-top" />
      {treatment !== "none" && (
        <div aria-hidden="true" className="duotone duotone-soft" />
      )}
    </div>
  );
}
