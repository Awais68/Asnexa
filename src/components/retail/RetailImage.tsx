import { photo } from "@/lib/photos";
import { Photo } from "@/components/Photo";
import type { RetailMedia } from "@/content/pages/retail";

/** Renders a retail media slot (a synced Unsplash photo). Fills its parent. */
export function RetailImage({
  media,
  sizes,
  className = "",
  preload = false,
}: {
  media: RetailMedia;
  sizes: string;
  className?: string;
  preload?: boolean;
}) {
  const p = photo(media.photo);
  if (!p) return null;
  return <Photo photo={p} sizes={sizes} alt={media.alt} className={className} preload={preload} />;
}
