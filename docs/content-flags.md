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
