import Image from "next/image";
import { photo } from "@/lib/photos";
import { Photo } from "@/components/Photo";
import type { ScMedia } from "@/content/pages/supply-chain";

/** Renders a supply-chain media slot: a synced Unsplash photo or a local file. Fills its parent. */
export function ScImage({
  media,
  sizes,
  className = "",
  preload = false,
}: {
  media: ScMedia;
  sizes: string;
  className?: string;
  preload?: boolean;
}) {
  if ("src" in media) {
    return (
      <Image src={media.src} alt={media.alt} fill sizes={sizes} preload={preload} className={`object-cover object-left-top ${className}`} />
    );
  }
  const p = photo(media.photo);
  if (!p) return null;
  return <Photo photo={p} sizes={sizes} alt={media.alt} className={className} preload={preload} />;
}
