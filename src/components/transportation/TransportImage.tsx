import { photo } from "@/lib/photos";
import { Photo } from "@/components/Photo";
import type { TransportMedia } from "@/content/pages/transportation";

/** Renders a transportation media slot (a synced Unsplash photo). Fills its parent. */
export function TransportImage({
  media,
  sizes,
  className = "",
  preload = false,
}: {
  media: TransportMedia;
  sizes: string;
  className?: string;
  preload?: boolean;
}) {
  const p = photo(media.photo);
  if (!p) return null;
  return <Photo photo={p} sizes={sizes} alt={media.alt} className={className} preload={preload} />;
}
