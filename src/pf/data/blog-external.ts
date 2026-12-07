/**
 * Articles published on Medium.
 *
 * These are not pages on this site: each card links straight out to Medium, so
 * the marquee is a reading list rather than a teaser for /blog. That is also
 * why there is no `slug` — there is nothing here to route to.
 *
 * `date` is deliberately optional and unset below. Medium returns 403 to
 * anything that is not a browser, so the publication dates could not be read
 * off the posts; a card simply omits the date rather than showing a guess.
 * Fill it in (format: "Mar 2026") and it appears automatically.
 */
export type ExternalPost = {
  title: string;
  href: string;
  excerpt: string;
  categories: string[];
  /** Confirm on Medium before filling in. Omitted = no date shown. */
  date?: string;
  readingTime?: string;
  image?: string;
};

export const MEDIUM_URL = "https://medium.com/@asnexatechnologies";

export const externalPosts: ExternalPost[] = [
  {
    title:
      "How to Reply to Every New Lead in Minutes With n8n — Without Spamming Anyone",
    href: "https://medium.com/@asnexatechnologies/how-to-reply-to-every-new-lead-in-minutes-with-n8n-without-spamming-anyone-9505d131e4d0",
    excerpt:
      "An n8n workflow that answers inbound leads while the intent is still warm, with the rate limits and de-duplication that keep fast follow-up from turning into spam.",
    categories: ["Automation", "n8n", "Lead Generation"],
    image: "/agentic-ai/workflow-automation.jpg",
  },
];

/**
 * Artwork for the padded copies of a short list.
 *
 * Both marquees repeat the posts until they have enough cards to loop (see
 * `padRow`). Repeating one article also repeated its image, so the row read as
 * the same picture four times over. These stand in for the copies: the real
 * post keeps its own `image`, every filler card gets the next of these, so the
 * row looks like a reading list instead of a stuck slide.
 *
 * Add real articles above and the fillers stop being used on their own.
 */
export const FILLER_IMAGES = [
  "/agentic-ai/multi-agent-orchestration.jpg",
  "/agentic-ai/business-process-automation.webp",
  "/agentic-ai/agent-development.jpg",
  "/agentic-ai/adaptive-workflow-automation.jpg",
];

/**
 * The posts, repeated up to `min` cards so a marquee has something to loop.
 *
 * The first `externalPosts.length` entries are the posts themselves,
 * untouched; anything past that is a copy wearing a `FILLER_IMAGES` picture.
 */
export function padRow(posts: ExternalPost[], min: number): ExternalPost[] {
  if (posts.length === 0) return [];
  const row: ExternalPost[] = [];
  const target = Math.max(min, posts.length);
  while (row.length < target) row.push(...posts);
  return row.slice(0, target).map((post, i) =>
    i < posts.length
      ? post
      : { ...post, image: FILLER_IMAGES[(i - posts.length) % FILLER_IMAGES.length] },
  );
}
