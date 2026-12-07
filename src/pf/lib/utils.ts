import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Resolves a project/case-study `image` value to a usable src.
 *
 * Most entries store a bare filename that lives under /public/images/projects/,
 * but some point at an absolute URL or an already-rooted path. Prefixing those
 * blindly produced a broken src, so anything already absolute is passed through.
 */
export function projectImageSrc(image: string) {
  if (/^(https?:)?\/\//.test(image) || image.startsWith("/")) return image;
  return `/images/projects/${encodeURIComponent(image)}`;
}

/** Same as `projectImageSrc`, but always absolute, for metadata and JSON-LD. */
export function absoluteProjectImageSrc(image: string, base: string) {
  const src = projectImageSrc(image);
  return src.startsWith("http") ? src : `${base}${src}`;
}
