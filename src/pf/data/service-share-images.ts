/**
 * Service pages with their own cover and share image. The cover is shown on
 * the page; scripts/og-project-images.mts (npm run og:projects) writes a
 * 1200×630 JPEG share card from it to public/images/og/services/<slug>.jpg,
 * which the page uses as og:image / twitter:image.
 *
 * No `@/` aliases: the og script imports this file outside the bundler.
 */
export type ServiceCover = {
  /** public/ path of the cover image. */
  src: string;
  width: number;
  height: number;
  alt: string;
};

export const SERVICE_COVERS: Readonly<Record<string, ServiceCover>> = {
  "ai-voice-agents": {
    src: "/images/projects/zara-voice-agent.webp",
    width: 1618,
    height: 972,
    alt: "Zara, the AI voice receptionist AsNexa built for Hashmani Hospital in Karachi: inbound patient calls, outbound appointment reminders and real-time booking through Google Calendar",
  },
};

/** Public path of a service's generated share card. */
export function serviceShareImagePath(slug: string): string {
  return `/images/og/services/${slug}.jpg`;
}
