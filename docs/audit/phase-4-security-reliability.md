# Phase 4 — Security and reliability

**Status: locally improved; deployment verification remains open.** Review scope covers the Next.js public app, admin BFF, Express backend, dependencies, contact delivery and the configured Cloudflare Worker. This is a source review and local test record, not an ASVS certification or production penetration test.

## ASVS 5.0 control mapping

| Area | Applicable controls | Source evidence and disposition |
|---|---|---|
| Session cookies and token validation | V3.3.1–V3.3.4, V9.1.1–V9.1.2 | Admin cookie is HttpOnly, SameSite=Strict, Secure in production, and now uses `__Host-` in production with Path=/ and no Domain. JWT verification restricts HS256 and checks expiry. Existing sessions are invalidated when the production cookie name changes. |
| Function and data authorization | V8.2.1–V8.2.3, V8.3.1 | Next admin BFF verifies the signed cookie and applies a method/path allowlist; backend mutation and private read routes use `authenticate`. Production config rejects different `SESSION_SECRET` and `JWT_SECRET` values when both are supplied; deployment must set both to the same value. |
| Request boundaries and validation | V2.2.1–V2.2.2, V4.2.1, V4.2.5 | Contact requires same-origin Origin/Referer, streams a 16 KiB cap, bounds fields, validates email and uses a honeypot. Chat and admin login now cap JSON at 8 KiB. Express caps JSON/forms at 100 KiB and image uploads at 5 MiB with MIME and file-signature checks. |
| Abuse and authentication controls | V2.4.1, V4.1.4 | Contact/chat/chat-lead capture/admin login use rate limiters. Production-sensitive routes require an available Cloudflare shared limiter or Redis and fail closed with 503 when neither is available. Backend login already refuses service if its shared throttle is unavailable. API methods are explicitly implemented. |
| Data handling and errors | V14.2.4, V16.3.4, V16.5.1–V16.5.3 | Contact failure logs omit submitted data/provider messages. Backend request errors return generic production responses and logs contain error category/status, not serialized exception messages. Provider and rate-limit failures are categorized. Full log inventory, access/retention policy and alert routing remain operations work. |
| Security headers and CSP | V3.4.1, V3.4.3–V3.4.7 | HSTS, nosniff, frame protections, Referrer-Policy and Permissions-Policy are configured. CSP includes `object-src 'none'`, `base-uri 'none'`, frame-ancestors and reporting, but remains report-only by default; `CSP_ENFORCE=true` enables enforcement after staging compatibility review. |
| Dependencies and secrets | V13.3.1–V13.3.4 | Current root and backend dependency audits report zero advisories after compatible updates. Server secrets remain runtime configuration; no values were written to source. Rotation, least privilege and secret-store access require provider-console review. |

Control identifiers refer to the [OWASP ASVS 5.0.0 standard](https://github.com/OWASP/ASVS/tree/master/5.0). Resend documents a 24-hour idempotency window ([email API](https://resend.com/features/email-api)). Applicability and evidence are scoped to this application; no assurance level is claimed.

## Changes made

- Contact delivery now writes the enquiry before sending, claims a delivery attempt atomically, and sends with the same stable Resend idempotency key on retries. D1 records attempt count, delivery status and scheduled retry time. Cloudflare runs a maximum three-record retry batch every 10 minutes, with exponential delays and at most five attempts per lead; the retry schedule remains within Resend's 24-hour idempotency window. Batch logs expose only sent/failed counts. D1 failure state updates are checked instead of silently accepted.
- Added D1 migration `0003_contact_delivery_retry.sql`; it follows the existing idempotency migration `0002_contact_delivery_recovery.sql`.
- Added a secret-protected internal recovery endpoint and Worker scheduled handler. The route is not publicly useful without `CONTACT_RECOVERY_SECRET`; requests with invalid credentials receive 404. Configure the secret in Cloudflare and apply migrations before enabling the scheduled trigger.
- Production rate-limit paths now fail closed when neither a shared Worker limiter nor Redis can enforce a limit. An admin login Worker limiter is configured. Local development keeps its in-memory fallback.
- Admin production cookie uses the `__Host-` prefix. Admin BFF sessions and backend verification require matching session/JWT signing secrets.
- Login and chat JSON request bodies now have byte caps. Provider and backend exception logs were reduced to safe error categories to avoid logging submitted PII, connection strings or provider response fragments.
- Upgraded backend Mongoose to 9 and Multer to 2, adjusted the affected middleware/query code, updated the root MongoDB driver to 7.10.1, pinned OpenNext to the currently compatible 1.20.20 release, and overrode Terser to a patched 5.x version. No breaking OpenNext downgrade was applied.

## Local verification

| Check | Result |
|---|---|
| `npm audit` (root) | PASS, zero advisories after lockfile update. |
| `npm audit --omit=dev` (backend) | PASS, zero production advisories after lockfile update. |
| `scripts/verify-contact-flow.mjs` | PASS: synthetic send, provider failure/timeout, retry with stable idempotency key, duplicate suppression and foreign-origin rejection. |
| `scripts/verify-contact-recovery.mjs` | PASS: unauthorized request rejected, one failed lead retried with its key, sent lead not resent. Provider and D1 are mocked. |
| `scripts/verify-security-http.mjs` | PASS against optimized local server: CSP report-only and required headers present, contact rejects cross-origin/originless requests, admin BFF returns 401 without a session. |
| `npm run lint` | PASS, 0 errors and 43 warnings in existing unrelated files. |
| `./node_modules/.bin/tsc --noEmit --incremental false` | PASS. |
| `npm run build` | PASS with Next.js 16.4.6; compiled, type-checked and generated 103 static pages, including the recovery route. |
| `backend/npm run build` | PASS with Mongoose 9 and Multer 2 migration changes. |
| `node --check cloudflare/worker.mjs` | PASS. |
| Root `npm audit`; backend `npm audit` and `npm audit --omit=dev` | PASS, zero advisories in the final lockfiles. |
| `npx wrangler d1 migrations apply asnexa-leads --local` | PASS; local database applied migration 0003 (0002 was already applied locally). No remote D1 was accessed. |

## Deployment-dependent checks

1. Apply D1 migrations 0002 and 0003 to `asnexa-leads`. Confirm legacy rows have valid delivery states and inspect records with `delivery_attempts >= 5` for manual follow-up.
2. Set `CONTACT_RECOVERY_SECRET` as a Cloudflare Worker secret with at least 32 random characters. Confirm the cron trigger fires, the self-service binding reaches the protected route and batches complete in Worker observability logs.
3. Configure both `SESSION_SECRET` and backend `JWT_SECRET` to the same independently generated 32+ character secret. Confirm the admin cookie is `__Host-admin_session`, Secure, HttpOnly, SameSite=Strict and that the BFF can call every allowed backend route.
4. Verify all four Cloudflare rate-limit bindings (contact, chat, chat-lead capture, admin) and/or Upstash credentials exist. Exercise multi-isolate throttling and confirm dependency failure returns 503 for sensitive operations instead of silently allowing requests.
5. Review CSP violation reports across key pages and integrations in staging. Set `CSP_ENFORCE=true` only after reports show expected compatibility; verify GA, maps, Cloudflare analytics, fonts, images and admin workflows under enforcement.
6. Confirm HSTS/TLS and headers at the deployed edge, scheduled-retry alerts/retention, D1 backup/restore, Resend idempotency behavior, secret rotation and provider access scopes. No production credentials, email, D1 writes or public staging requests were used for this review.

