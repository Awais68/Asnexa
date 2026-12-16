# Privacy notice — owner and counsel review draft

**DRAFT — NOT APPROVED, NOT LEGAL ADVICE, DO NOT PUBLISH.** This working draft is based on source-code inspection on 14 December 2026. It deliberately marks facts that must be confirmed. Owner and qualified counsel should approve the factual inventory and jurisdiction-specific wording before this replaces the current `/privacy` placeholder.

## Who is responsible for this website?

AsNexa Technologies is the name used on this website. **[OWNER: confirm the responsible legal entity, registered/contact address, and privacy contact email.]**

## Information this website may handle

- If you send a consultation enquiry, the form asks for your name, email address, company/product, service interest, budget range, timeline and project message. The endpoint also receives technical request data; the lead record includes the source page and a salted IP hash when the salt is configured. The code sends the enquiry through Resend, records it in Cloudflare D1 when configured, and can optionally mirror it to the Express backend. Production bindings and the optional mirror setting must be confirmed.
- The project brief is assembled in the browser and can be copied without submission. If the visitor chooses “Send project brief,” its service, industry, market, stage, goal and timeline summary plus name/email go to `/api/contact`. The project-brief UI now discloses this optional send and links to `/privacy`.
- If you use the website assistant, the current question and recent conversation are sent to the configured language-model provider (DeepSeek or Groq) to generate a reply. Assistant conversation history is held in Redis when configured, otherwise process memory. When MongoDB is configured, answered exchanges may be logged so the team can review answers and identify unanswered topics, with a 90-day TTL; common PII patterns are redacted before logging, but this is not comprehensive and is not a guarantee that sensitive information is removed. If you provide an email and the assistant captures it as a lead, name, email, intent and the triggering question can be saved in the MongoDB `leads` collection.
- The site uses browser storage for theme preference, consultation-popup state, and contact-form idempotency data. The chat cookie has a 30-day maximum age while server-side conversation history expires after two hours of inactivity. The source has a GA4 measurement-ID setting and conditional event helper, but no analytics tag loader was found in the active app tree. Hosting-layer analytics and request logs depend on deployment settings and have not been verified.
- Server and security systems may process technical request data such as IP address, user-agent and request time for operation, abuse controls and diagnostics. **[OWNER/COUNSEL: confirm which systems receive this information, actual retention, access, and purposes.]**

Please do not submit patient, medical, financial-account, authentication or other sensitive information through the website or assistant.

## Why information is used

The source indicates that contact details are used to respond to project enquiries, assistant messages are processed to generate replies, and technical data supports service operation and abuse prevention. **[OWNER/COUNSEL: confirm each purpose and the applicable legal basis by market before publication.]**

## Service providers and transfers

Source code contains integrations for Resend email delivery, Cloudflare D1 and Workers bindings, optional Upstash Redis, optional MongoDB, an optional Express backend, configured DeepSeek or Groq assistant models, and conditional Google Analytics. This does not establish which services are active in production, which legal entities process the data, or where it is stored. **[OWNER: provide the approved production vendor/subprocessor list, data regions, transfer arrangements, and links to vendor notices.]**

## Retention and security

Assistant conversation history expires after two hours of inactivity in the configured Redis store (or the in-memory fallback is treated as expired on read after that period). Assistant chat logs have a 90-day TTL when MongoDB is configured. No retention/deletion period is implemented for contact email or D1 lead records; retention for backend records, backups, server logs, analytics, and provider-side copies is not established by this repository. **[OWNER: set and document retention/deletion periods and the request process.]** The site uses technical safeguards in its application code, but this draft makes no claim of certification or guaranteed security.

## Your choices and requests

**[COUNSEL: describe the rights and choices that apply in each relevant jurisdiction, how to exercise them, identity checks, response timelines, complaint/regulator options, and any limits.]** Contact **[OWNER: approved privacy contact]** for privacy questions or requests.

## Cookies, browser storage and analytics

The inspected site stores a theme preference and popup-seen state in the browser. Analytics code is conditional, and edge analytics may be injected by the hosting layer. **[OWNER/COUNSEL: verify actual production tags, cookies, consent controls, opt-out behavior, and disclosures before describing them as necessary or optional.]**

## Changes and contact

**[OWNER/COUNSEL: confirm effective date, change notice approach, legal entity contact and privacy mailbox.]**

---

### Publication checklist

- [ ] Responsible entity and contact confirmed by owner.
- [ ] Production data flow, live integrations, processors and regions confirmed.
- [ ] Purpose/legal basis, retention, deletion and rights process approved by qualified counsel for applicable markets.
- [ ] Production cookies, analytics, consent and third-party requests tested.
- [ ] Notice wording approved by owner and counsel; form links and footer behavior approved.
- [ ] Healthcare information handling boundary approved; no unsupported compliance representation added.

## Repository implementation notes (16 December 2026)

### Contact-data behavior for legal review

- `src/app/api/contact/route.ts:9-17` documents the delivery sequence: Resend is the email channel, D1 lead persistence follows, and Express mirroring is optional. The local mock path is explicitly separated in the route.
- `src/app/api/contact/route.ts:171-176` gates the mirror on `CONTACT_MIRROR_TO_BACKEND=true`; `:303` invokes it after successful delivery.
- `src/app/api/contact/route.ts:255-303` shows D1 writes and delivery status updates around the Resend result. A failed email can still leave a D1 lead record.
- `src/pf/lib/leads-d1.ts:31-70` inserts submitted contact fields, source page, salted IP hash, creation time, and delivery identifiers into `LEADS_DB`; `:79-83` updates delivery status.
- `migrations/0001_create_leads.sql:3-16` defines the lead fields and indexes. It contains no expiry/retention policy or automatic deletion.
- `backend/src/routes/leads.ts:25` documents an administrative delete endpoint, but this repository does not establish scheduled deletion or retention for mirrored records.
- Provider-side email copies, D1 backups, backend backups, and hosting logs are outside this application code; their retention remains unknown until owner/vendor confirmation.

### Open questions and owners

- [ ] Owner: legal entity name and postal address → “Who operates this website.”
- [ ] Owner + dev: production vendors, enabled bindings, regions, transfers, analytics and hosting logs → “Information handled” and “Service providers and transfers.”
- [ ] Owner: contact email, D1, mirrored-backend, backup and provider retention/deletion periods → “Retention and security.”
- [ ] Owner: approve a privacy request mailbox; legal: define verification, routing, timelines and escalation → “Your choices and requests.”
- [ ] Legal: jurisdiction-specific rights, bases, limits and transfer wording → “Why information is used,” “Your choices and requests,” and “Service providers and transfers.”
- [ ] Owner + legal: effective date and change process → “Changes to this notice.”

- `/privacy` now renders review copy and remains `noindex` until the unresolved operational/legal details are approved.
- The global `SiteFooter` and all contact-form variants link to the notice. Form notices name the response purpose and the email/lead database handling.
- Contact endpoint behavior was inspected in `src/app/api/contact/route.ts`: it writes a pending D1 lead before sending with Resend, then marks delivery state; optional backend mirroring is feature-gated. The D1 schema has no expiry/deletion mechanism.
- Chat behavior was inspected in `src/app/api/chat/route.ts`, `src/pf/lib/chat-session.ts`, `src/pf/lib/chat-logs.ts`, `src/pf/lib/leads.ts`, and `src/pf/lib/llm.ts`. The two-hour history expiry and 90-day log TTL are code behavior, not a claim about vendor backups or production retention.
- `src/pf/lib/track.ts` gates GA event tracking on production mode and `NEXT_PUBLIC_GA_ID`; no analytics tag loader was found in the active app tree during this review, so actual deployed analytics requests/cookies remain unresolved and must be checked against the production build and hosting configuration.
- The notice currently links the public contact email for questions but does not promise statutory rights, timelines, or a formal request procedure. Owner/counsel must define and approve those before removing the review banner or enabling indexing.
