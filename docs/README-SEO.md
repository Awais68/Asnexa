# SEO & deployment environment variables

## Build-time variables (`NEXT_PUBLIC_*`)

These are inlined at build time by Next.js. They must be set **before** the
build runs — in `.env.production` (committed or injected by CI), or in the
Cloudflare Workers Builds "Environment variables" panel.

**`wrangler secret put` does NOT work** for these: it sets a runtime-only
secret that the worker reads at request time, but `NEXT_PUBLIC_*` values are
compiled into the bundle at build time and are simply absent if not set there.

| Variable | Purpose | Fallback |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for sitemap, OG, JSON-LD | `https://asnexa.com` |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `"true"` on the approved production deploy only | `false` (noindex) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Enquiry inbox shown on the site | `src/pf/data/site.ts` default |
| `NEXT_PUBLIC_BOOKING_URL` | Calendly/Cal.com link; /contact shows "Book a Call" when set | _(button hidden)_ |
| `NEXT_PUBLIC_PRIVACY_URL` | Privacy policy URL for the footer | "Privacy Policy · Planned" |
| `NEXT_PUBLIC_GA_ID` | GA4 measurement ID (`G-XXXXXXXXXX`) | _(no analytics tag)_ |
| `NEXT_PUBLIC_GOOGLE_VERIFICATION` | Google Search Console HTML-tag verification | _(none)_ |
| `NEXT_PUBLIC_BING_VERIFICATION` | Bing Webmaster Tools meta tag | _(none)_ |

## Server-only secrets (runtime)

Set with `wrangler secret put <NAME>` (production) or `.dev.vars` (local).
Never put these in any `.env*` file — OpenNext compiles every `.env*` into the
worker bundle, which leaks them.

| Secret | Purpose |
|---|---|
| `RESEND_API_KEY` | Sends contact-form emails via Resend |
| `SENDER_EMAIL` | The "from" address for Resend (plain var in `wrangler.jsonc`) |
| `SESSION_SECRET` | Signs the admin JWT |
| `ADMIN_USERNAME` / `ADMIN_PASSWORD_HASH` | Admin login (generate with `scripts/create-admin.mjs`) |
| `DEEPSEEK_API_KEY` / `GROQ_API_KEY` | Chat assistant LLM provider |
| `LOG_SALT` | Salts hashed visitor IPs |
| `MONGODB_URI` | Chat logs (optional) |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | Shared rate limits and chat budget |

## Cloudflare bindings (not env vars)

Configured in `wrangler.jsonc`, not as secrets or env vars.

| Binding | Type | Purpose |
|---|---|---|
| `LEADS_DB` | D1 database | Contact-form lead storage |
| `CONTACT_RATE_LIMITER` | Rate Limiting | 5 req / 60 s per IP on /api/contact |
