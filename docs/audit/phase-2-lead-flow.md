# Phase 2 — Lead form, demos and conversion reliability

**Status:** PARTIAL / release gate not fully met. Local mock path verified; real delivery and durable duplicate suppression remain unverified or absent.  
**Environment:** Local only. Next.js 16.4.6; optimized build served at localhost; mock-enabled dev server for synthetic POSTs. No real emails, production submissions, or live staging activity.

## Scope and findings

- **B-03:** Homepage Project Brief is explicitly a frontend-only summary that a visitor may copy. It does not submit or store data. The consultation form uses the local `/api/contact` route; the route uses Resend and D1 in its real-provider path, with an optional Express mirror.
- The current contact route validates required fields and email syntax, truncates individual fields, applies a rate limiter, and uses a honeypot. Real delivery and storage credentials/configuration are not independently verified.
- No durable idempotency key was found in the route. The UI disables the submit button while one request is in progress, but that does not protect API retries or repeated requests. A same-origin guard was added and tested during the independent Phase 4 security review; durable duplicate suppression still needs a storage-backed design and verification in the intended runtime.
- Contact submission errors in the API previously logged the visitor's name/email and provider error. Those logs now emit fixed categories without visitor-controlled values.
- Existing form fields include name, email, company, service, budget, timeline and free-text project details. The Project Brief has service, industry, market, stage, timeline and a free-text goal; it remains local-only. Do not enter sensitive healthcare information.

## Change and root cause

`src/app/api/contact/route.ts` now has an explicit development-only mock provider branch, gated on both `NODE_ENV === "development"` and `CONTACT_EMAIL_PROVIDER === "mock"`. It returns before Resend, D1, and the backend mirror; mock acceptance logs one fixed message and no payload. The real-provider failure logs no longer include submitted data. No visual or copy changes were made.

Rollback: revert the Phase 2 hunk in `src/app/api/contact/route.ts`. This restores the prior provider behavior and the prior error-log exposure, so do not roll back the log redaction without a reviewed alternative.

## Verification

| Check | Result |
|---|---|
| `npm run lint` | PASS, 0 errors and 46 existing warnings in unrelated files. |
| `npx tsc --noEmit` | PASS. |
| `npm run build` | PASS; Next 16.4.6 compiled, type-checked and generated 103 static pages. Optional server credentials were absent as expected for local build; no secrets printed. |
| Synthetic valid POST to local mock `/api/contact` | PASS; HTTP 200. Dev output contained exactly one fixed mock acceptance line. The mock response contained no provider id. The branch returns before D1/backend calls by source path. |
| Synthetic invalid-email POST to local mock `/api/contact` | PASS; HTTP 400; no mock-acceptance log for this request. |
| Local optimized route smoke: `/`, `/contact`, `/privacy`, `/robots.txt`, `/sitemap.xml` | PASS; HTTP 200 each. GET `/api/contact` returned expected 405. |
| Reduced-motion optimized home browser console | PASS; no console warnings/errors captured after Phase 1 and Phase 2 build. |
| Real provider success/timeout/failure, browser form E2E, duplicate suppression, rate-limit boundary tests | NOT VERIFIED. No external provider or real enquiry was used. Source review shows no durable idempotency mechanism. |
| Phase 1 responsive screenshots | No Phase 2 public UI changed. Prior Phase 1 viewport screenshots and seven-state H1 checks remain the visual evidence. |

## Acceptance and release gate

- Synthetic local destination: **PASS** for one valid submission and invalid-input rejection.
- No real external submission: **PASS**.
- Safe error logging: **PASS locally by source inspection**; deployed log retention/access is unknown.
- Real, reliable lead delivery: **NOT VERIFIED**. Current service code exists, but credentials, delivery outcome, persistence and recovery were not exercised.
- Same-origin protection: **PASS locally after Phase 4 fix**; see Phase 4 report. Deployed proxy/origin behavior remains unknown.
- Duplicate suppression: **OPEN**. Durable duplicate prevention is absent in the inspected contact route.
- Accessible browser-level pending/success/failure interaction and exact UI-to-endpoint single-request behavior: **NOT VERIFIED**.

Phase 2 is therefore **PARTIAL**, not a full PASS. Do not interpret a mock response as delivery confirmation. Before production release, verify the approved destination and production provider/storage configuration; add/test durable idempotency against the intended runtime; and exercise browser-level success/failure/retry states in a safe local integration or authorized staging environment.

## Staging/production-only checks

No separate staging exists per owner. Production headers, provider credentials/delivery, D1 persistence, mail authentication, deployed rate limits, logging retention/access, duplicate behavior across instances and origin handling remain unverified. No production or external endpoint was contacted.
