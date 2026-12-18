"use client";

import Image, { type ImageLoaderProps } from "next/image";
import type { PhotoRecord } from "@/lib/photos";

/**
 * Unsplash's imgix CDN resizes and encodes (AVIF/WebP) at the edge, so we hand
 * it the width the browser asked for instead of proxying through Next.
 */
function unsplashLoader({ src, width }: ImageLoaderProps) {
  const url = new URL(src);
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", "72");
  url.searchParams.set("auto", "format");
  url.searchParams.set("fit", "max");
  return url.toString();
}

export function Photo({
  photo,
  sizes,
  className = "",
  preload = false,
  localSrc,
  alt,
}: {
  photo: PhotoRecord;
  sizes: string;
  className?: string;
  preload?: boolean;
  /** Local image path for a page-specific LCP image. */
  localSrc?: string;
  /** Override the Unsplash description when context needs a better one. Use "" for decorative images. */
  alt?: string;
}) {
  if (localSrc) {
    return (
      <Image
        src={localSrc}
        alt={alt ?? photo.alt}
        fill
        sizes={sizes}
        preload={preload}
        className={`object-cover ${className}`}
        style={{ backgroundColor: photo.color }}
      />
    );
  }

  return (
    <Image
      loader={unsplashLoader}
      src={photo.raw}
      alt={alt ?? photo.alt}
      fill
      sizes={sizes}
      preload={preload}
      className={`object-cover ${className}`}
      style={{ backgroundColor: photo.color }}
    />
  );
}
