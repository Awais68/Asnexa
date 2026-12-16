# Content flags

Factual claims, contradictions, and unsourced statements that need editorial
review before the next content push. **Do not change copy** — this file is the
review list.

---

## Healthcare page (`/industries/healthcare`)

Source: `src/content/pages/healthcare.ts`

### Claims with sources on the page

| Claim | Location | Source | Status |
|---|---|---|---|
| 1 430 AI-enabled medical devices authorised by the FDA (1995–end of 2025) | `healthcareShift.stats[0]` | FDA AI-enabled device list (linked) | ✅ Sourced |
| 76 % of those devices cleared for radiology | `healthcareShift.stats[1]` | AuntMinnie analysis (linked) | ✅ Sourced |
| 66 % of US physicians reported using health AI in 2024 | `healthcareShift.stats[2]` | AMA survey (linked) | ✅ Sourced |

### Claims without an external source

These describe how AsNexa builds, not market data. They are acceptable as
service descriptions if they reflect actual practice, but cannot be verified
from the page alone.

| Claim | Location | Flag |
|---|---|---|
| "Imaging AI" — radiology, pathology, ophthalmology models integrated with PACS through DICOM | `healthcareSolutions.items[2]` (Medical Imaging and Diagnostic AI) | Service description — no client case or deployed system named. Reader may interpret as "we have deployed imaging AI" rather than "we can build it". |
| "EHR" — specialty EHRs, HL7/FHIR interfaces, AI coding | `healthcareSolutions.items[0]` (EHR and EMR Software Development) | Same: describes capability, not a shipped system. |
| "Clinical trials" — cohort identification, eCRF/EDC, safety-signal detection, 21 CFR Part 11 | `healthcareSolutions.items[9]` (Clinical Trial and Life Sciences Platforms) | Same pattern. 21 CFR Part 11 readiness is a strong claim; no evidence on page. |
| "HIPAA- and GDPR-ready from the first sprint" | `healthcareHero.note` | Process claim. No BAA reference, no audit report, no compliance cert named. The FAQ (q2) is more careful ("compliance is how it is built, hosted and operated"). |
| "HITRUST", "ISO 27001" in tech stack | `healthcareStack.tabs[5]` (Security and compliance) | Listed alongside HIPAA, GDPR, SOC 2. These are certifications — listing them implies the team holds or has helped clients achieve them. No evidence either way. |
| "Med-PaLM 2" in AI stack | `healthcareStack.tabs[0]` | Google's clinical LLM; access is limited. Listing it implies hands-on experience. |
| "Epic APIs", "Oracle Health (Cerner)" in interop stack | `healthcareStack.tabs[1]` | Implies integration experience. The FAQ (q3) is appropriately hedged ("depending on what your EHR and contract allow"). |
| Stats in `healthcareImpact` (industry-pages/healthcare.ts) — "24/7", "< 30 s", "100 %" | `impact.stats` | Labelled as design targets, not actuals. The "note" fields are honest. ✅ |

---

## About page — Botsfy vs freelance vs agency

Source: `src/pf/data/site.ts:16` (profile bio)

The founder bio contains three positioning statements that contradict each
other:

1. **"He currently architects production-grade autonomous agents at Botsfy"**
   — positions the founder as an employee of Botsfy.
2. **"He founded ASNEXA Technologies, an agency focused on AI-powered products
   and automation systems"** — positions him as an agency founder.
3. **Upwork freelancer link** (`socials` / `sameAs`) — positions him as an
   independent freelancer.

The About page header says "An agent company" and the metadata says "applied AI
studio". A reader seeing the Botsfy line may wonder whether AsNexa is the
founder's side project, Botsfy's agency arm, or an independent company.

**Recommendation** (do not apply — flag only): decide on one current narrative
and move the others to past tense or remove them. If the Botsfy role is
current, say so with the right framing ("while also running AsNexa" or
similar). If it is past, change "currently" to "previously".

---

## Other flags

| Page | Location | Flag |
|---|---|---|
| `/services` | `src/content/services.ts` KSOR entry | `pendingApproval: true` — hidden from public nav but still in the data. Summary now updated; `includes` still generic. |
| Nav | `navigation.ts:165, 241` | "How We Work" links to `/company/process` which does not exist (shown as "Soon" in nav). |
| Nav | `navigation.ts:145–147` | Platform Architecture, Security & Governance, Evaluation Framework — none exist (all shown as "Soon"). |
| Footer | `navigation.ts:217,219` | Tenancy MCP and LinkedIn Automation now have distinct anchors but still land on the same page (`/services/custom-agents-automation`). The page has no matching `id` attributes yet. |

---

## B-06 to B-08 review outcome (2026-12-16)

**Editorial status: proposed wording only. Nothing below is approved for the
public site.** No substantiation package, client release, clinical/security
review, or email-provider account access was supplied. Keep the current
application copy unchanged until the owner approves a claim-by-claim decision.
The detailed evidence and DNS check are in
[`docs/audit/b06-b08-review.md`](audit/b06-b08-review.md).

### B-06 — healthcare, compliance and clinical integration claims

Repository review found no evidence for AsNexa's certifications, completed
BAAs, production safeguards, clinical validation, named vendor access, or
healthcare outcomes. The healthcare figures linked to external sources remain
separately sourced claims; this review does not revalidate those sources.

| Current claim area | Proposed replacement for approval | Evidence needed to retain stronger wording |
|---|---|---|
| `healthcareHero.note`: “HIPAA- and GDPR-ready from the first sprint” | “Healthcare requirements are scoped with your team before implementation, including applicable privacy, security and regulatory obligations.” | Approved scope/process, accountable legal entity, security controls, applicable jurisdiction review; do not imply certification or compliance guarantee. |
| Lead/intro claims of “clinical-grade” products and systems that “keep PHI locked down” | “We can discuss software for healthcare workflows. Any use with health data requires a project-specific security, privacy and regulatory review before implementation.” | Defined product intended use, implemented safeguards, data-flow and threat review, hosting/vendor terms, BAA where applicable, and clinical owner sign-off. |
| Record steps/badges assert PHI encryption, least privilege, every read logged, native FHIR, 100% clinician review | “Illustrative workflow: controls, interfaces and human review are specified and verified for each project.” | Implementation/configuration evidence and test results per control; integration test artifacts; approved workflow showing clinician review coverage. |
| Challenge/solution copy states deployed ambient capture, triage, EHR integration, immutable logs and denial reduction | “Potential project scope may include documentation, interoperability, triage or revenue-cycle workflows, subject to data access, validation and clinical review.” | A named, permissioned case and implementation records; measured baseline/outcome methodology for reduction claims. |
| `healthcareWhy` says HIPAA/GDPR/SOC 2 controls “are reviewed” and models are clinically validated | “Security, privacy and model evaluation requirements can be defined with your clinical and compliance stakeholders before a project begins.” | Evidence of actual review process; test datasets, protocol, subgroup results, failure analysis and clinical validation approval for each applicable claim. |
| Tech stack lists HIPAA, GDPR, SOC 2, HITRUST, ISO 27001 and Part 11 as expertise | Replace the whole standards list with “Security, privacy and regulatory requirements are identified for each engagement.” List specific standards only as project-specific familiarity after owner verification; never present them as AsNexa certifications without certificates. | Current certificates and scope for certification claims; verified implementation evidence for “experience” claims; counsel review of regulatory phrasing. |
| Tech stack names Med-PaLM 2, Epic APIs, Oracle Health/Cerner | “Model and EHR options depend on availability, licensing, customer authorization and vendor access.” | Current access/eligibility and hands-on project evidence; written partner/client authorization where applicable. |
| FAQ promises BAA signing, approved hosting regions, evaluation on customer studies, eight-to-twelve-week pilot, and claims “yes” to denial reduction | “Requirements, vendor access, hosting, validation, timing and measurable outcomes are confirmed during project scoping. No compliance or clinical outcome is guaranteed.” | Executable BAA authority and vendor terms; available regional deployment; project plan and historic delivery evidence; approved clinical evaluation and measured outcome data. |

The wording above is cautious draft copy, not evidence that AsNexa can perform
each listed service. Obtain clinical, security and legal review before
approving any public healthcare claim.

### B-08 — testimonials, portfolio outcomes and case-study permissions

`src/pf/data/site.ts` contains six attributed client quotations/ratings and
multiple named or anonymized project descriptions, implementation details,
images, live links and outcome statements. Source code proves only that the
content is present. It does not establish that a quote is verbatim, a client
approved publication, an image is licensed, a project description is accurate,
or an outcome was measured. The Noor Haramain entry labels itself a concept and
some sample content; preserve that distinction.

Proposed handling for owner approval:

- Keep a portfolio item public only after recording the client/project identity,
  authorized scope, permission for name/logo/screenshots/links, NDA limits, and
  a reviewer for each factual statement.
- Keep outcome language only when the owner has source records, a defined
  before/after baseline, measurement period and methodology. Otherwise remove
  the outcome sentence and metrics, or replace them after verifying the
  deliverables with: “Project scope: [verified deliverables].”
- Retain a testimonial/rating only with the original platform record, exact
  quote, attribution permission and platform terms review. Until then, proposed
  temporary replacement: “Client feedback is being prepared for publication.”
- For work covered by NDA or without publication permission, proposed fallback
  is to omit the entry. An anonymized case study is still a publication and
  requires permission plus factual review.
- Do not use a live link or client name as implied endorsement without explicit
  approval.

Approval register fields: project/quote ID; client contact and approver;
permission date and scope; NDA constraints; asset/quote provenance; claim text;
supporting record; metric definition and period; expiry/recheck date; final
approved wording.

### B-07 — branded sender and DNS authentication

Read-only DNS results captured 2026-12-16 UTC; see detailed report for exact
records and limitations. Current source sets `AsNexa Website
<noreply@mail.asnexatech.com>` as the Resend sender, while the inbound contact
recipient defaults to `asnexatechnologies@gmail.com`. The `mail` subdomain has
a Resend ownership-verification TXT record and a DKIM public-key TXT at
`resend._domainkey.mail.asnexatech.com`. No SPF record was returned for the
sender subdomain. The apex SPF record names Spaceship forwarding, not Resend.
The apex DMARC record is `p=none`, which is monitoring only. DNS does not
confirm Resend account verification, message signing/alignment or inbox
delivery.

Before calling the sender authenticated, obtain the exact SPF record from the
Resend domain dashboard, publish it on the envelope-sender domain Resend
specifies, merge with any existing SPF at that exact hostname (one SPF TXT
record per hostname), retain all legitimate senders, and confirm no SPF lookup
limit is exceeded. Keep the observed DKIM selector/key only if it matches the
current Resend dashboard and verifies there. Confirm DMARC alignment for the
visible From domain; review aggregate reporting and move beyond `p=none` only
after monitoring legitimate mail and receiving owner approval. Do not publish
DNS values guessed from examples. SPF, DKIM and DMARC authenticate delivery;
they do not make a Gmail recipient a branded inbox.

Owner action: decide whether the public contact address should remain Gmail or
become a mailbox on the AsNexa domain. Do not change the recipient or DNS as
part of this editorial review.
