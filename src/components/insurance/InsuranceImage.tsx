import { photo } from "@/lib/photos";
import { Photo } from "@/components/Photo";
import type { InsuranceMedia } from "@/content/pages/insurance";

/** Renders an insurance media slot (a synced Unsplash photo). Fills its parent. */
export function InsuranceImage({
  media,
  sizes,
  className = "",
  preload = false,
}: {
  media: InsuranceMedia;
  sizes: string;
  className?: string;
  preload?: boolean;
}) {
  const p = photo(media.photo);
  if (!p) return null;
  return <Photo photo={p} sizes={sizes} alt={media.alt} className={className} preload={preload} />;
}
