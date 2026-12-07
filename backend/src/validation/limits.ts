/**
 * Maximum string lengths, shared by the Mongoose schemas (maxlength) and the
 * zod request schemas so the two never drift apart. Blog content is the only
 * long field and must still fit inside the 100kb JSON body limit.
 */
export const MAX = {
  name: 120,
  email: 254,
  short: 160,
  title: 200,
  slug: 200,
  url: 2048,
  tag: 60,
  text: 5000,
  content: 90_000,
} as const;

/** Most items any string or object array may hold. */
export const MAX_ITEMS = 50;
