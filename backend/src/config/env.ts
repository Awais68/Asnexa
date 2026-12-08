import "dotenv/config";
import { z } from "zod";

// Treat empty strings (e.g. `JWT_SECRET=` in a .env file) as unset.
const optional = z.preprocess(
  (v) => (typeof v === "string" && v.trim() === "" ? undefined : v),
  z.string().optional()
);

const schema = z.object({
  NODE_ENV: z.string().default("development"),
  PORT: z.coerce.number().int().positive().default(5000),

  MONGODB_URI: z.string().min(1, "is required"),
  ADMIN_PASSWORD: z.string().min(1, "is required"),
  JWT_SECRET: z.string().min(32, "must be at least 32 characters"),
  ADMIN_NAME: z.string().min(1).default("Awais Niaz"),
  // Shared with the Next BFF: proves its `x-client-ip` header is genuine.
  BFF_SHARED_SECRET: z.preprocess(
    (v) => (typeof v === "string" && v.trim() === "" ? undefined : v),
    z.string().min(32, "must be at least 32 characters").optional()
  ),
  // Login-throttle counters shared across restarts; memory when unset.
  UPSTASH_REDIS_REST_URL: optional,
  UPSTASH_REDIS_REST_TOKEN: optional,

  EMAIL_USER: optional,
  EMAIL_PASSWORD: optional,
  EMAIL_FROM: optional,
  CONTACT_TO_EMAIL: z.string().default("asnexatechnologies@gmail.com"),

  CLOUDINARY_CLOUD_NAME: optional,
  CLOUDINARY_API_KEY: optional,
  CLOUDINARY_API_SECRET: optional,

  // Browser origins allowed to call the API cross-origin, comma-separated.
  CORS_ORIGINS: z
    .string()
    .default("https://awaisniaz.online,https://www.awaisniaz.online,http://localhost:3000")
    .transform((v) =>
      v
        .split(",")
        .map((o) => o.trim().replace(/\/+$/, ""))
        .filter(Boolean)
    ),
  // Extra origins matched by regex: Vercel preview deployments of the site.
  CORS_ORIGIN_PATTERN: z
    .string()
    .default("^https://portfolio-[a-z0-9-]+-hamzajiis-projects\\.vercel\\.app$")
    .transform((v, ctx) => {
      try {
        return new RegExp(v);
      } catch {
        ctx.addIssue({ code: "custom", message: "must be a valid regular expression" });
        return z.NEVER;
      }
    }),
});

const parsed = schema.safeParse(process.env);

if (!parsed.success) {
  console.error("Invalid environment configuration:");
  for (const issue of parsed.error.issues) {
    console.error(`  - ${issue.path.join(".")}: ${issue.message}`);
  }
  process.exit(1);
}

export const env = parsed.data;
