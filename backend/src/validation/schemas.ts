import { z } from "zod";
import { MAX, MAX_ITEMS } from "./limits";

// Allowlists for admin writes. Objects are strict: a body with any other key
// (`_id`, `createdAt`, `__v`, a typo) is rejected with a 400 rather than
// silently dropped. Defaults stay in the Mongoose schemas; these only check
// shape and size.

const str = (max: number) => z.string().trim().max(max);
const required = (max: number) => str(max).min(1);
const list = <T extends z.ZodType>(item: T) => z.array(item).max(MAX_ITEMS);

export const projectSchema = z.strictObject({
  title: required(MAX.title),
  category: required(MAX.short),
  tags: list(str(MAX.tag)).optional(),
  description: required(MAX.text),
  href: str(MAX.url).optional(),
  github: str(MAX.url).optional(),
  isPrivate: z.boolean().optional(),
  image: str(MAX.url).optional(),
  order: z.number().int().optional(),
});

export const blogPostSchema = z.strictObject({
  title: required(MAX.title),
  slug: str(MAX.slug).optional(),
  date: required(MAX.tag),
  excerpt: required(MAX.text),
  content: str(MAX.content).optional(),
  categories: list(str(MAX.tag)).optional(),
  author: str(MAX.name).optional(),
  image: str(MAX.url).optional(),
  published: z.boolean().optional(),
});

export const skillSchema = z.strictObject({
  name: required(MAX.name),
  description: str(MAX.text).optional(),
  icon: str(MAX.tag).optional(),
  tint: str(MAX.tag).optional(),
  category: str(MAX.tag).optional(),
  order: z.number().int().optional(),
});

export const experienceSchema = z.strictObject({
  period: required(MAX.tag),
  role: required(MAX.short),
  company: required(MAX.short),
  description: required(MAX.text),
  order: z.number().int().optional(),
});

/** Services are seeded; the admin can only edit them, never rename the slug. */
export const serviceUpdateSchema = z
  .strictObject({
    title: required(MAX.title),
    subtitle: str(MAX.title),
    description: required(MAX.text),
    shortDescription: str(MAX.text),
    icon: str(MAX.tag),
    accent: str(MAX.tag),
    bullets: list(str(MAX.title)),
    included: list(str(MAX.title)),
    tech: list(str(MAX.tag)),
    howItWorks: list(z.strictObject({ title: str(MAX.title), description: str(MAX.text) })),
    pricing: list(
      z.strictObject({
        name: str(MAX.short),
        price: str(MAX.tag),
        unit: str(MAX.tag),
        features: list(str(MAX.title)),
        popular: z.boolean().optional(),
      })
    ),
    faqs: list(z.strictObject({ q: str(MAX.title), a: str(MAX.text) })),
    order: z.number().int(),
  })
  .partial();
