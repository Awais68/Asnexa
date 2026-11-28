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
  alt,
}: {
  photo: PhotoRecord;
  sizes: string;
  className?: string;
  preload?: boolean;
  /** Override the Unsplash description when context needs a better one. Use "" for decorative images. */
  alt?: string;
}) {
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

/** Unsplash attribution, required by the API guidelines. */
export function PhotoCredit({ photo, className = "" }: { photo: PhotoRecord; className?: string }) {
  return (
    <span className={className}>
      Photo by{" "}
      <a href={photo.authorUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">
        {photo.author}
      </a>{" "}
      on{" "}
      <a
        href="https://unsplash.com/?utm_source=asnexa_website&utm_medium=referral"
        target="_blank"
        rel="noopener noreferrer"
        className="underline-offset-2 hover:underline"
      >
        Unsplash
      </a>
    </span>
  );
}
