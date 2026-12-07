/**
 * Remote hosts next/image may optimize (images.remotePatterns in
 * next.config.ts). Keep this list explicit: the optimizer fetches whatever
 * URL it is given from an allowed host, so a wildcard turns it into an
 * open image proxy.
 *
 * - res.cloudinary.com: admin uploads (backend/src/routes/upload.ts)
 * - images.unsplash.com: project covers in src/data/site.ts and the DB
 */
export const IMAGE_HOSTS = ["res.cloudinary.com", "images.unsplash.com"] as const;

/**
 * False for remote URLs on hosts outside the allowlist. Project images
 * entered in the admin panel can point anywhere; those render unoptimized
 * instead of making next/image throw.
 */
export function isOptimizableImage(src: string) {
  if (!/^(https?:)?\/\//.test(src)) return true;
  try {
    const url = new URL(src, "https://local.invalid");
    return url.protocol === "https:" && (IMAGE_HOSTS as readonly string[]).includes(url.hostname);
  } catch {
    return false;
  }
}
