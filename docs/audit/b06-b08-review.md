# B-06 to B-08 claims, provenance and email review

**Date:** 2026-12-16 14:37 UTC  
**Status:** Repository and public DNS review complete; owner/qualified review and
claim approval remain pending.  
**Scope:** Source inspection, read-only public DNS queries and local GET smoke
checks. No DNS, sender, public copy, route, visual design or production setting
was changed. No email was sent.

## B-06 — healthcare claims

Reviewed `docs/content-flags.md` and the healthcare page content in
`src/content/pages/healthcare.ts`. The three industry statistics are linked to
external sources in the page. This task did not re-check their underlying
datasets or date cutoffs.

The other reviewed statements describe AsNexa's own capabilities, processes,
integrations or outcomes. The repository contains no independent evidence for
the corporate certifications, executed BAAs, deployed PHI controls, hosting
regions, vendor access, clinical validation or patient/workflow outcomes. The
page currently includes, among other statements:

- HIPAA/GDPR readiness and “clinical-grade” software;
- PHI encryption, least-privilege access, complete read logging and immutable
  audit trails;
- FHIR/HL7/DICOM integration, named Epic and Oracle Health interfaces, and
  clinical model names;
- SOC 2, HITRUST, ISO 27001 and 21 CFR Part 11 in its technology/compliance
  lists;
- BAAs, clinical validation, claim-denial reduction and delivery timelines.

The claim-by-claim proposed replacements and evidence needed to retain stronger
wording are in [`../content-flags.md`](../content-flags.md#b-06--healthcare-compliance-and-clinical-integration-claims).
They are drafts only. Clinical, security and legal review, plus owner approval,
are required before changing or publishing any healthcare wording.

## B-08 — client quotations, portfolio outcomes and permissions

Reviewed the six testimonials and the case-study data in `src/pf/data/site.ts`.
The repository does not establish the source/accuracy of quoted text or ratings,
permission to use names, client descriptors, logos, screenshots, links or
project details, NDA scope, or the measurement basis for outcomes. Several
entries make qualitative outcome claims; some entries also report counts or
project metrics. Their presence in source is not substantiation. The Noor
Haramain record explicitly labels itself as a concept and calls out sample
content; preserve that representation.

The accompanying proposal requires an approval/provenance record for each
claim and asset; retain metrics only with source records, baseline, measurement
period and methodology. It includes proposed handling for unavailable
permissions and unverified testimonials in `docs/content-flags.md`. No case
study, testimonial or portfolio outcome was edited or authorized.

## B-07 — branded sender and authentication

Source inspection confirms:

- `wrangler.jsonc` sets the sender to `AsNexa Website
  <noreply@mail.asnexatech.com>`.
- `src/app/api/contact/route.ts` sends through Resend when its runtime
  configuration is present.
- The contact recipient defaults to `asnexatechnologies@gmail.com` in the
  contact route/configuration. A branded sender does not create a branded
  recipient mailbox.

Read-only DNS queries were made at **2026-12-16 14:37 UTC**. Relevant answers:

| Query | Answer | Assessment |
|---|---|---|
| TXT `mail.asnexatech.com` | `resend-domain-verification=d899ff300a08b5bcdc953fef7ef2ce34` | Resend ownership token is published. It does not by itself prove the Resend account currently verifies the domain. |
| TXT `resend._domainkey.mail.asnexatech.com` | A DKIM public-key value (`p=...`) is published | Selector/key record exists. No message was sent; current key match, signature validity and alignment were not verified. |
| TXT `mail.asnexatech.com` (SPF) | No SPF answer | No SPF policy was returned at the sender subdomain queried. |
| TXT `asnexatech.com` | `v=spf1 include:spf.efwd.spaceship.net ~all` | Apex SPF appears to authorize Spaceship forwarding. It does not show Resend authorization and SPF is not inherited by a subdomain. |
| TXT `_dmarc.asnexatech.com` | `v=DMARC1; p=none;` | Apex DMARC is monitoring-only. No `rua` is present in the returned record. No separate `_dmarc.mail.asnexatech.com` answer was returned. |
| MX `asnexatech.com` | Cloudflare email-routing MX hosts | Inbound apex routing is configured; this does not prove a mailbox for `noreply@mail.asnexatech.com`. |

**Assessment:** branded From configuration exists; sender authentication is
partial and delivery remains unverified. SPF is the apparent gap for the
sender subdomain. DKIM DNS publication is present but not validated against the
current Resend dashboard or a received message. DMARC exists at the apex with
`p=none`; an aligned DMARC pass still depends on aligned SPF or DKIM. Do not
claim authenticated or verified delivery based on DNS alone.

Before changing DNS, use the active Resend domain dashboard to obtain the
authoritative SPF/DKIM records and expected MAIL FROM domain; ensure only one
SPF record exists at each hostname and all legitimate senders are included.
Check the DKIM selector and domain status in Resend. Check From alignment and
aggregate reporting, then have the domain owner approve any DMARC policy
change. Do not use guessed record values. To establish delivery, an authorized
operator should send a controlled test and inspect the received message's
Authentication-Results (`spf`, `dkim`, `dmarc`) and Resend event/status. These
steps are documented requirements, not actions performed here.

This interpretation follows [Resend's deliverability guidance](https://resend.com/guides/email/deliverability/why-emails-go-to-spam)
and the [IETF DMARC specification](https://datatracker.ietf.org/doc/html/rfc7489),
which describes DMARC alignment against the visible From domain.

## Local page checks

Started the local Next.js dev server and made read-only GET requests. All
affected page requests returned HTTP 200:

| Route | Result |
|---|---|
| `/industries/healthcare` | 200 |
| `/projects` | 200 |
| `/projects/digital-fte-dashboard` | 200 |
| `/projects/customer-support-agent` | 200 |
| `/projects/ai-chatbot-builder` | 200 |
| `/projects/haque-travel-tours` | 200 |

These are route/render smoke checks, not a visual comparison or production
check. Since no public page content or styles changed, existing design is
preserved by leaving the application untouched.

## Gate / outstanding owner decisions

The B-06 to B-08 repository review and replacement proposal are complete. The
public-facing work remains gated on (1) owner approval and evidence for each
healthcare claim, plus qualified clinical/security/legal review; (2) a
client-by-client permission and provenance register for testimonials,
portfolio details, assets and outcomes; and (3) the active Resend dashboard,
approved public inbox decision and controlled delivery verification. No
unapproved public claim was published, no DNS was modified, and no production
deployment was proposed.
