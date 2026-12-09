import Image from "next/image";
import { photo } from "@/lib/photos";
import { Photo } from "@/components/Photo";
import type { EstateMedia } from "@/content/pages/real-estate";

/** Renders a real estate media slot: a local file or a synced Unsplash photo. Fills its parent. */
export function EstateImage({
  media,
  sizes,
  className = "",
  preload = false,
}: {
  media: EstateMedia;
  sizes: string;
  className?: string;
  preload?: boolean;
}) {
  if ("photo" in media) {
    const p = photo(media.photo);
    if (!p) return null;
    return <Photo photo={p} sizes={sizes} alt={media.alt} className={className} preload={preload} />;
  }
  return <Image src={media.src} alt={media.alt} fill sizes={sizes} preload={preload} className={`object-cover ${className}`} />;
}
