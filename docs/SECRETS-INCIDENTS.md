# Secrets incidents

OpenNext compiles every `.env*` file in the repo root into the worker bundle
(`.open-next/cloudflare/next-env.mjs`). Anything in a stray `.env` ships to
Cloudflare in plain text and stays inside every worker version built while
the file existed. Old versions remain stored in the Cloudflare account (and
can be rolled back to) even after a new deploy replaces them.

## 1. 2026-12-08, first leak

- `.env` held `MONGODB_URI`, `GROQ_API_KEY`, `DEEPSEEK_API_KEY`,
  `UNSPLASH_ACCESS_KEY`, `UNSPLASH_SECRET_KEY` and `UNSPLASH_UI`.
- Removed in f9bb8f5 (2026-12-08 14:18 +05:00); values moved to `.dev.vars`.

## 2. 2026-12-08, second leak

- `.env` came back in the working tree at **2026-12-08 15:04 +05:00** (file
  mtime) with the same keys and values as `.dev.vars`.
- The 16:25 +05:00 build bundled it and was deployed as worker version
  `0ccea066-3125-440a-bea4-b54beac2facb` (2026-12-08T11:27Z), live until the
  fix deploy.
- **Every worker version deployed before the fix deploy below contains the
  old keys** in `next-env.mjs`: MongoDB URI, Groq, DeepSeek and Unsplash.
  Treat them as compromised; do not roll back to any of them.
- Fix: `.env` deleted (nothing to merge, `.dev.vars` already had every key);
  `scripts/check-env-files.mjs` added to `build`, `deploy`, `preview` and
  `upload`. It fails if the root holds any `.env*` file other than
  `.env.example`, or a `.env.production` with a non-`NEXT_PUBLIC_*` key.
- Rotation: MongoDB, Groq, DeepSeek and Unsplash are rotated by the owner,
  who then updates wrangler secrets and `.dev.vars`.
- After the fix deploy, production has no `MONGODB_URI` (it was never a
  wrangler secret; it only reached production through the bundled `.env`).
  Chat lead capture and chat logs are off until it is set with
  `npx wrangler secret put MONGODB_URI`.
- Fix deploy: worker version `85971da6-28e3-45b3-af20-fdd1d06957ed`
  (2026-12-08, commits dd0de66..b297559). Its `next-env.mjs` holds only
  `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_ALLOW_INDEXING`; none of the old
  secret values appear anywhere in `.open-next`. Versions older than this one
  contain the old keys.
