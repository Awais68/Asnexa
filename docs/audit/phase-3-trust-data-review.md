# Phase 3 — Privacy, trust, email and healthcare claim review

**Status:** PARTIAL; owner/legal and clinical review required before public claims or policy publication.  
**Environment:** Local repository source review only. No DNS lookup/change, email delivery, external analytics account, production log, real personal data or patient data was used.

## Verified source data-flow inventory

| Flow | Observed data / purpose | Destination and retention evidence | Status / open question |
|---|---|---|---|
| Contact consultation form → `/api/contact` | Name, email, subject, message, optional company/service/budget, source path and request IP. Fields are bounded in the route; IP is passed to storage for hashing. | Resend API is called by the real-provider branch. Lead data is written to Cloudflare D1 `leads` with the email provider ID and salted IP hash. Optional Express `/messages` mirror is off unless configured. | Code path confirmed. Whether these production bindings are configured, region, subprocessors, email/D1 retention, access, deletion and live mirror status were not verified. |
| Project Brief | Service, industry, market, stage, timeline and free-text goal in component state; summary is presented for copy. | Client browser only in inspected component; no network call or storage. | Confirmed local-only; no sensitive health data should be entered. |
| Site theme / consultation popup | Theme preference uses browser storage through `next-themes`; popup seen-state uses `sessionStorage`. | Visitor browser storage. | Source behavior confirmed. Exact keys/expiry and any jurisdiction-specific consent requirements need review. |
| Analytics | `trackEvent` pushes non-form event names/parameters to `window.dataLayer` only when production and `NEXT_PUBLIC_GA_ID` is set. Events found include consultation request, popup shown and path/service metadata. | `NEXT_PUBLIC_GA_ID` conditionally enables it; no `GoogleAnalytics` component/import was found in the searched app source. CSP allows Google Analytics/Tag Manager; Cloudflare Web Analytics is mentioned as edge-injected in header comments. | Actual production injection, tags, cookies, consent, payload and vendor configuration are unknown; do not represent analytics as absent or consent compliant based only on source search. |
| Website assistant | Visitor message plus prior conversation held by an HttpOnly session cookie; model request uses configured DeepSeek/Groq provider. Chat is rate limited and daily-budgeted. | Conversation state and provider handling are in server modules; exact runtime persistence is not fully verified here. Chat logs, if MongoDB is configured, store up to 2,000 characters of PII-redacted question/answer, model, sources, latency, user-agent and optional salted IP hash. TTL index is 90 days. | Source paths confirmed; provider, Mongo configuration, redaction completeness, data region/access and backups are unknown. Do not enter PHI. |
| Assistant lead capture | Assistant can call a lead-capture tool; separate Mongo-backed lead code uses a unique dedupe key and stores submitted business contact details. | MongoDB selected by `MONGODB_URI`; retention/deletion not evident in inspected model. | Separate from contact route's D1 persistence. Runtime configuration and retention are unknown. |
| Third parties / hosting | Resend, Cloudflare (Workers/D1 and possibly injected analytics), Upstash, MongoDB and LLM providers appear in source/config; Google Analytics is conditional. | Actual accounts, contracts, regions, logs, backups and subprocessor settings were unavailable. | Owner/processor inventory and contract/region confirmation needed. |

The `/privacy` route is a non-indexed placeholder explicitly awaiting a counsel-drafted policy. Relevant forms do not currently link to an approved notice. This source review is not a legal determination for UAE, UK, US federal or state privacy requirements.

## Claims and evidence register

- **Healthcare:** Current page source makes claims about HIPAA/GDPR readiness, encrypted PHI, continuous compliance evidence, SOC 2, HITRUST, ISO 27001, 21 CFR Part 11, FHIR/HL7/DICOM, named EHRs, clinical validation, BAAs, hosting regions and clinical outcomes/workflows. The code repository alone substantiates none of the corporate certifications, contracts, deployed controls, partner access or clinical validation outcomes. Some FAQ text appropriately says compliance depends on build/hosting/operation, but it does not substantiate AsNexa's own delivery capability. Keep all claims pending clinical/security/legal evidence review; no wording was changed.
- **Portfolio:** Project entries include client descriptors, detailed implementation statements, images and qualitative results. Repository source cannot establish client consent, NDA scope, factual provenance or permission to publish. No case study was modified or newly authorized.
- **Email:** Contact code defaults the recipient to a Gmail address and names a branded sender variable. SPF/DKIM/DMARC and delivery were not checked, and no DNS or sender setting was changed.

## Changes and verification

No public copy, route, metadata, policy, email identity, DNS or visual design was changed. Added a review draft at [privacy-notice-owner-draft.md](privacy-notice-owner-draft.md), labelled for owner and qualified counsel review and explicitly not approved for publication. Existing local automated checks (lint, typecheck, build) passed in Phase 2; no content policy test applies to this source-only audit. No secrets or real PII were used.

Rollback: remove the two Phase 3 audit documents. No runtime rollback is required because no application behavior changed.

## Gate and required decisions

Phase 3 remains **PARTIAL**. The responsible legal entity/contact, purposes, legal bases, recipient/vendor list, transfer regions, retention periods, rights/contact workflow, cookies/analytics behavior and approved policy text require owner confirmation and counsel review. Healthcare claims require professional review and evidence. Case-study names, details, outcomes and assets require permission/provenance. These are release blockers for the associated public policy/claims, not permission to invent or silently remove business copy. No production deployment is proposed.
