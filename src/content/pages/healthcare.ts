/**
 * Copy and media for the bespoke /industries/healthcare page.
 *
 * Images: every slot is used exactly once on the page, and none repeats an
 * image from another page. Local files live in public/industries/healthcare/
 * (converted from public/agentic-ai/new: the three images no other page uses,
 * cropped to remove third-party logos). `photo` keys are `hc-*` slots in
 * scripts/unsplash-queries.json, resolved by the Unsplash sync (which never
 * hands one photo to two slots anywhere on the site) and credited on the page.
 *
 * The three figures in `healthcareShift` are published third-party data, each
 * with its source linked on the page. Every other number describes how we
 * build, not a claim about clients or the market.
 */

import type { FinanceMedia } from "./finance";

const LOCAL = "/industries/healthcare";

export type HealthMedia = FinanceMedia;

export const healthcareHero = {
  eyebrow: "AI for the healthcare industry",
  title: "Custom AI healthcare software that gives clinicians their time back",
  accentWords: 4,
  lead:
    "We build clinical-grade software for hospitals, clinics, telehealth providers, labs and health-tech companies: ambient documentation, imaging and decision support, patient engagement and revenue-cycle automation. It plugs into the EHR you already run, keeps protected health information locked down, and leaves every clinical decision with a clinician.",
  note: "HIPAA- and GDPR-ready from the first sprint, not retrofitted before launch.",
  media: { src: `${LOCAL}/hologram-body.webp`, alt: "" } as HealthMedia,
  inset: { photo: "hc-hero", alt: "" } as HealthMedia,
  chips: [
    { label: "Visit note drafted · awaiting sign-off", tone: "accent" },
    { label: "Sepsis risk ↑ · routed to charge nurse", tone: "rose" },
    { label: "Claim scrubbed · 2 codes corrected", tone: "mint" },
  ],
};

export const healthcareIntro = {
  eyebrow: "Why custom",
  title: "Giving clinical teams their day back with custom AI healthcare software",
  highlight: "their day back",
  paragraphs: [
    "Clinicians spend a large share of every shift on screens instead of patients: typing notes, chasing results across systems, re-entering data the EHR already holds. We build software that takes on that work and puts the right information in front of the right person at the moment of a decision.",
    "Every engagement starts from the workflow as it actually runs on the ward or in the clinic, not as the process document describes it. We connect to the systems you already trust, add AI only where it removes real effort, and ship with the evidence your governance, security and procurement teams will ask for.",
  ],
  media: { photo: "hc-intro", alt: "A smiling doctor holding a tablet in a hospital" } as HealthMedia,
};

/** Published figures with their sources. */
export const healthcareShift = {
  eyebrow: "Where healthcare AI is today",
  title: "How AI is transforming diagnostics, care and operations",
  highlight: "diagnostics, care and operations",
  lead:
    "AI in healthcare has moved from pilots to everyday tools. The figures below come from regulators and physician surveys, not vendor marketing.",
  media: { src: `${LOCAL}/neural-care.webp`, alt: "A glowing neural-network brain above a laptop, surrounded by floating app panels" } as HealthMedia,
  stats: [
    {
      value: 1430,
      suffix: "",
      label: "AI-enabled medical devices authorised by the US FDA from 1995 to the end of 2025.",
      source: "FDA AI-enabled device list",
      href: "https://www.fda.gov/medical-devices/software-medical-device-samd/artificial-intelligence-enabled-medical-devices",
    },
    {
      value: 76,
      suffix: "%",
      label: "Share of those devices cleared for radiology, the field where clinical AI is most mature.",
      source: "AuntMinnie analysis of the FDA list",
      href: "https://www.auntminnie.com/imaging-informatics/artificial-intelligence/article/15830219/radiology-dominates-thirty-years-of-fda-ai-device-approvals",
    },
    {
      value: 66,
      suffix: "%",
      label: "Of US physicians reported using health AI in 2024, up from 38% a year earlier.",
      source: "American Medical Association survey",
      href: "https://www.ama-assn.org/practice-management/digital/2-3-physicians-are-using-health-ai-78-2023",
    },
  ],
};

/** The record's journey: process, not market statistics. */
export const healthcareRecord = {
  eyebrow: "The part nobody demos",
  title: "A clinical system is only as good as the record it can be trusted with",
  statement:
    "Between the moment care is captured and the moment a system acts on it sits the work nobody demos and everybody depends on: an identity that resolves, a model that explains itself, and an audit trail that still holds twelve months later.",
  ends: {
    capture: { title: "Capture", note: "At the point of care", media: { src: `${LOCAL}/voice-scribe.webp`, alt: "" } as HealthMedia },
    decide: { title: "Decide", note: "With the reasoning attached" },
  },
  steps: [
    { k: "01", title: "Capture", body: "Ambient voice, device feeds and forms arrive as structured data, not free text in a PDF." },
    { k: "02", title: "Resolve", body: "Patient identity is matched across systems, and codes are mapped to SNOMED CT, LOINC and ICD-10." },
    { k: "03", title: "Protect", body: "PHI is encrypted at rest and in transit, access is least-privilege, and every read is logged." },
    { k: "04", title: "Reason", body: "Models score, summarise and flag, and show the evidence behind each output." },
    { k: "05", title: "Decide", body: "A clinician reviews, accepts or overrides. The decision and its reason are written back." },
  ],
  badges: [
    { value: "PHI", label: "Encrypted at rest and in transit" },
    { value: "FHIR", label: "HL7 FHIR R4 and HL7 v2 native" },
    { value: "100%", label: "Clinical outputs reviewed by a clinician" },
  ],
};

export const healthcareChallenges = {
  eyebrow: "Overcoming the barriers that hold clinical teams back",
  title: "Top challenges in modern healthcare delivery",
  items: [
    {
      title: "Clinician burnout from documentation",
      body: "For every hour with patients, clinicians can spend close to another on the keyboard. We build ambient capture and clinical NLP that drafts the note, codes the encounter and pre-fills the order set, so the clinician reviews and signs instead of transcribing. The note stays theirs; the typing stops being their job.",
      media: { photo: "hc-ch-ehr", alt: "A doctor working through paperwork at a clinic computer" } as HealthMedia,
    },
    {
      title: "Fragmented EHR and departmental silos",
      body: "Labs, imaging, pharmacy and billing each keep their own version of the patient. We build an interoperability layer on HL7 and FHIR that reconciles identities and terminology, so one record follows the patient between departments instead of four partial ones.",
      media: { photo: "hc-ch-silos", alt: "A clinician reviewing patient scans across several monitors" } as HealthMedia,
    },
    {
      title: "Diagnostic backlogs and reporting delays",
      body: "Studies wait in a worklist in arrival order, whatever they show. Triage models flag likely critical findings and move them to the top, and structured reporting cuts the time from read to report, with the radiologist making every call.",
      media: { photo: "hc-sol-imaging", alt: "A brain MRI scan displayed on a monitor" } as HealthMedia,
    },
    {
      title: "HIPAA, GDPR and audit exposure",
      body: "Every new tool is another place PHI can leak. We design with least-privilege access, encryption, de-identified training data and immutable audit logs from the first sprint, so the evidence an assessor asks for already exists.",
      media: { photo: "hc-ch-privacy", alt: "Rows of servers in a secure data centre lit in blue" } as HealthMedia,
    },
    {
      title: "No-shows, rota gaps and bed flow",
      body: "Empty slots and blocked beds cost more than any software licence. Forecasting on appointments, theatre lists and discharges shows tomorrow's pressure today, so managers plan to predicted demand instead of yesterday's census.",
      media: { photo: "hc-ch-beds", alt: "A row of empty beds in a hospital ward" } as HealthMedia,
    },
    {
      title: "Revenue leakage and claim denials",
      body: "Claims bounce for missing documentation and mismatched codes, weeks after the visit. Computer-assisted coding and denial prediction catch the gap before submission, while there is still time to fix it.",
      media: { photo: "hc-ch-claims", alt: "Medical bills and an insurance claim form on a desk" } as HealthMedia,
    },
  ],
};

export const healthcareSolutions = {
  eyebrow: "What healthcare solutions do we offer?",
  title: "AI healthcare software development services shaped around how you deliver care",
  lead:
    "Each solution is built around a real clinical or operational workflow, integrated with the systems already in place, and validated on your own data before it reaches a patient-facing decision.",
  items: [
    {
      title: "EHR and EMR software development",
      body: "Specialty EHRs, or the parts of your existing one clinicians touch most: templated notes, order sets, problem lists and clean HL7/FHIR interfaces. AI drafts the documentation and codes the encounter.",
      media: { photo: "hc-sol-ehr", alt: "A doctor typing a patient record on a laptop" } as HealthMedia,
    },
    {
      title: "Telemedicine and virtual care",
      body: "Low-latency video, asynchronous messaging, e-prescribing and remote triage in one platform, with the consultation written straight back into the record.",
      media: { photo: "hc-sol-tele", alt: "A doctor on a telemedicine video call" } as HealthMedia,
    },
    {
      title: "Medical imaging and diagnostic AI",
      body: "Radiology, pathology and ophthalmology models integrated with PACS through DICOM, not sitting in a separate viewer. Worklist triage, measurement automation and structured reporting.",
      media: { photo: "hc-set-radiology", alt: "A CT scanner in a hospital imaging room" } as HealthMedia,
    },
    {
      title: "Clinical decision support",
      body: "Risk scores, deterioration alerts and readmission prediction delivered inside the clinical workflow, with the reasoning attached and thresholds tuned to keep alert fatigue down.",
      media: { photo: "hc-sol-cdss", alt: "A patient monitor showing heart rate in intensive care" } as HealthMedia,
    },
    {
      title: "Hospital management and workflow automation",
      body: "Bed flow, theatre scheduling, rota planning and supply tracking in one operational picture, with forecasting underneath it.",
      media: { photo: "hc-sol-hospital", alt: "Nurses walking along a hospital corridor" } as HealthMedia,
    },
    {
      title: "Patient engagement and mHealth apps",
      body: "Booking, results, reminders, care-plan tracking and secure messaging in an app people of any age can actually use. Accessibility and reading level are requirements, not polish.",
      media: { photo: "hc-sol-mhealth", alt: "A hand holding a smartphone with a health app open" } as HealthMedia,
    },
    {
      title: "Medical billing and revenue cycle",
      body: "Computer-assisted coding, eligibility checks, claim scrubbing and denial prediction across ICD-10, CPT and HCC, so a claim is right before it leaves.",
      media: { photo: "hc-sol-rcm", alt: "A calculator and stethoscope on medical billing paperwork" } as HealthMedia,
    },
    {
      title: "Pharmacy and medication management",
      body: "E-prescribing, interaction and allergy checks, inventory forecasting and reconciliation at admission and discharge, where most medication errors happen.",
      media: { photo: "hc-sol-pharmacy", alt: "A pharmacist beside shelves of medicine" } as HealthMedia,
    },
    {
      title: "Remote patient monitoring and IoMT",
      body: "Device data from wearables, glucometers and blood-pressure cuffs ingested at scale, with alerting tuned so a nurse gets a signal, not a stream.",
      media: { photo: "hc-sol-rpm", alt: "A smartwatch showing heart rate on a wrist" } as HealthMedia,
    },
    {
      title: "Clinical trial and life sciences platforms",
      body: "Cohort identification from real-world data, eCRF and EDC systems, safety-signal detection and data lineage built to 21 CFR Part 11 expectations.",
      media: { photo: "hc-sol-trials", alt: "A laboratory scientist working with a pipette" } as HealthMedia,
    },
  ],
};

export const healthcareServices = {
  eyebrow: "How we deliver",
  title: "We develop custom AI-powered healthcare software with clinical-grade engineering",
  items: [
    {
      title: "AI consulting and clinical strategy",
      body: "We map where AI will genuinely reduce clinical or administrative load, and where it should not be used at all, before you commit budget.",
      points: ["Workflow shadowing with clinicians", "Use-case scoring by value and risk", "Data-readiness and governance review"],
      media: { photo: "hc-svc-consult", alt: "Doctors in a discussion around a conference table" } as HealthMedia,
    },
    {
      title: "Custom healthcare software development",
      body: "Full products and modules built with the people who will use them: web, mobile and back-office, designed for 24/7 clinical operation.",
      points: ["Clinician-led design reviews", "Accessibility to WCAG 2.2 AA", "Monitoring and on-call from day one"],
      media: { photo: "hc-svc-build", alt: "A developer writing code across several monitors" } as HealthMedia,
    },
    {
      title: "Clinical data analytics and interoperability",
      body: "A governed data layer with patient matching, terminology mapping and lineage on every field, so reporting and research read from one set of figures.",
      points: ["HL7 v2, FHIR R4 and DICOM", "SNOMED CT, LOINC and ICD-10 mapping", "Population-health and quality dashboards"],
      media: { photo: "hc-svc-data", alt: "An analytics dashboard with charts on a screen" } as HealthMedia,
    },
    {
      title: "Intelligent automation for clinical workflows",
      body: "Ambient documentation, prior-authorisation automation, referral triage and discharge summaries, each with a human in the loop and a full audit trail.",
      points: ["Human approval on every clinical step", "Explainable outputs, logged inputs", "Measured against your own baseline"],
      media: { photo: "hc-svc-auto", alt: "A robotic surgical system in an operating room" } as HealthMedia,
    },
  ],
};

export const healthcareOrgs = {
  eyebrow: "Every decision-maker in your buying committee has a different question",
  title: "We build healthcare software solutions for the following organisations",
  items: [
    {
      title: "Hospitals and health systems",
      body: "Enterprise integration, clinical safety cases and rollouts that respect how each ward actually works.",
      media: { photo: "hc-org-hospital", alt: "The exterior of a modern hospital building" } as HealthMedia,
    },
    {
      title: "Clinicians and care teams",
      body: "Tools that remove clicks rather than add screens, designed and tested with the people who use them.",
      media: { photo: "hc-org-clinicians", alt: "A doctor and a nurse talking in a hospital" } as HealthMedia,
    },
    {
      title: "Health-tech founders and payers",
      body: "Compliant foundations, validated models and the evidence a first payer, pilot site or investor will ask to see.",
      media: { photo: "hc-org-founders", alt: "A start-up team discussing work around a laptop" } as HealthMedia,
    },
  ],
};

export const healthcareSettings = {
  eyebrow: "Which part of healthcare do we serve?",
  title: "AI healthcare software solutions across key care settings",
  lead: "Every care setting has its own regulator, its own data model and its own definition of an acceptable failure.",
  items: [
    { title: "Hospitals and health systems", body: "Bed flow, deterioration alerts, documentation and enterprise EHR integration.", media: { photo: "hc-set-hospital", alt: "A bright hospital reception lobby" } as HealthMedia },
    { title: "Telehealth", body: "Virtual visits, remote triage and asynchronous care that write straight back to the record.", media: { photo: "hc-set-telehealth", alt: "A woman on a video consultation from home" } as HealthMedia },
    { title: "Diagnostics and labs", body: "LIS integration, result routing, quality control and automated reporting.", media: { photo: "hc-set-labs", alt: "A lab technician using a microscope" } as HealthMedia },
    { title: "Radiology and imaging", body: "PACS-integrated triage, measurement and structured reporting for every modality.", media: { photo: "hc-set-imaging", alt: "A radiologist reading a scan on a diagnostic screen" } as HealthMedia },
    { title: "Pharma and life sciences", body: "Trial platforms, real-world evidence and pharmacovigilance with full data lineage.", media: { photo: "hc-set-pharma", alt: "Tablets on a pharmaceutical production line" } as HealthMedia },
  ],
};

export const healthcareBand = {
  eyebrow: "See your workflow mapped before you commit",
  title: "Built for healthcare from day one, not adapted to it",
  body: "Talk to the engineers who would build it about a scoped pilot on your own data, and about what we would leave alone.",
  media: { photo: "hc-circle", alt: "" } as HealthMedia,
};

export const healthcareBenefits = {
  eyebrow: "What can you optimise with AI-powered healthcare applications?",
  title: "Benefits of integrating AI solutions for the healthcare sector",
  items: [
    { title: "Earlier, more consistent diagnosis", body: "Imaging and pathology models surface findings a tired eye can miss at the end of a list, and triage puts the critical study first." },
    { title: "Documentation time returned to care", body: "Ambient capture and clinical NLP draft and code the note. Clinicians review and sign instead of typing." },
    { title: "Fewer avoidable readmissions", body: "Deterioration and readmission models identify who needs follow-up before discharge, while a phone call can still help." },
    { title: "Capacity without new headcount", body: "Forecasting on appointments, theatres and beds recovers the slots that no-shows and poor sequencing quietly consume." },
    { title: "Revenue protected at submission", body: "Assisted coding and denial prediction catch missing documentation before the claim goes out, not after the remittance." },
    { title: "Compliance that produces its own evidence", body: "Least-privilege access, encrypted PHI and immutable logs mean HIPAA, GDPR or SOC 2 evidence is generated continuously." },
  ],
};

export const healthcareSizes = {
  eyebrow: "Who do we work with?",
  title: "Explore the range of healthcare organisations we support",
  items: [
    { title: "Start-ups", body: "We help digital-health founders reach a defensible first release: a compliant data layer, FHIR-native integrations, validated model behaviour and the clinical evidence a first payer or pilot site will ask to see." },
    { title: "Scale-ups", body: "Growth exposes every manual control. We automate onboarding, monitoring and reporting so compliance keeps pace with new customers and new markets." },
    { title: "Clinics and provider groups", body: "Multi-site groups carry hospital-grade obligations with a fraction of the back office. Scheduling, documentation and billing automation closes that gap without an enterprise budget." },
    { title: "Hospitals and enterprises", body: "We partner with health systems, payers and life-sciences organisations on governed data layers, EHR integration and AI that passes clinical safety, model-risk and procurement review." },
  ],
};

export const healthcareWhy = {
  eyebrow: "Why choose Asnexa?",
  title: "AI healthcare software development services built around how you work",
  items: [
    { title: "Compliance is the starting point, not the retrofit", body: "HIPAA, GDPR and SOC 2 controls are reviewed with your compliance team and designed into the architecture from the first sprint: least-privilege access, encrypted PHI, de-identified training data and immutable audit trails." },
    { title: "We integrate with your EHR, we do not replace it", body: "Our platforms sit alongside your systems of record through HL7, FHIR and DICOM interfaces, so new capability ships at product speed while the record your clinicians depend on keeps running untouched." },
    { title: "Clinically validated, honestly reported", body: "Models are evaluated on your own data, with performance reported by subgroup and failure modes named. We will tell you when a model is not ready for a clinical decision." },
  ],
};

export const healthcareStack = {
  eyebrow: "Technologies we work with",
  title: "Expertise in advanced development technologies",
  tabs: [
    { label: "Artificial intelligence", items: ["Claude", "GPT", "Gemini", "Med-PaLM 2", "Llama", "Whisper", "MONAI", "nnU-Net", "PyTorch", "scikit-learn", "XGBoost", "Hugging Face", "spaCy / medspaCy"] },
    { label: "Clinical interoperability", items: ["HL7 FHIR R4", "HL7 v2", "DICOM / DICOMweb", "SMART on FHIR", "CDS Hooks", "SNOMED CT", "LOINC", "ICD-10", "Epic APIs", "Oracle Health (Cerner)"] },
    { label: "Backend and data", items: ["Python", "FastAPI", "Node.js", "TypeScript", "PostgreSQL", "Redis", "Kafka", "dbt", "Airflow"] },
    { label: "Frontend and apps", items: ["Next.js", "React", "React Native", "Swift", "Kotlin", "Tailwind CSS"] },
    { label: "Cloud and devices", items: ["AWS HealthLake", "Azure Health Data Services", "Google Cloud Healthcare API", "Docker", "Kubernetes", "BLE wearables", "MQTT"] },
    { label: "Security and compliance", items: ["HIPAA", "GDPR", "SOC 2", "HITRUST", "ISO 27001", "21 CFR Part 11", "Encryption at rest and in transit", "Audit logging"] },
  ],
};

export const healthcareCta = {
  mid: {
    eyebrow: "Ready to reduce the load?",
    title: "Your care pathway is not a template",
    body: "Tell us the workflow that costs your clinicians the most time. We will scope it against your own systems and show you where software helps and where it should not.",
    media: { photo: "hc-band", alt: "" } as HealthMedia,
  },
  final: {
    title: "Grow smarter, care faster with Asnexa",
    body: "Talk to our engineers about how custom AI healthcare software can lift administrative load, shorten diagnosis and keep patient data safe.",
    media: { photo: "hc-final", alt: "" } as HealthMedia,
  },
};

export const healthcareFaq = [
  {
    q: "How do AI healthcare software development services reduce clinician burnout?",
    a: "By removing typing rather than adding another screen. Ambient capture drafts the encounter note, clinical NLP codes it and pre-fills the order set, and the clinician reviews and signs. We measure documentation time against your own baseline during the pilot and report it honestly.",
  },
  {
    q: "Is a custom healthcare platform HIPAA compliant out of the box?",
    a: "No software is compliant on its own; compliance is how it is built, hosted and operated. We design to HIPAA and GDPR from the first sprint, sign a BAA where required, host in regions your team approves, and hand over the access, encryption and audit evidence an assessor will ask for.",
  },
  {
    q: "Can you integrate with Epic, Oracle Health (Cerner) or our existing EHR?",
    a: "Usually, yes: through FHIR APIs, SMART on FHIR apps, CDS Hooks or HL7 v2 interfaces, depending on what your EHR and contract allow. We confirm the integration path for each system during scoping, before any build starts.",
  },
  {
    q: "How accurate is AI in medical imaging, honestly?",
    a: "It depends on the task, the modality and the data it was trained on. We validate on your own studies, report sensitivity and specificity by subgroup, and design the workflow so a radiologist makes every call.",
  },
  {
    q: "What does interoperability actually require beyond supporting FHIR?",
    a: "Patient identity matching, terminology mapping (SNOMED CT, LOINC, ICD-10), handling of HL7 v2 feeds that predate FHIR, and lineage so every value can be traced to its source. FHIR is the transport; those are what make the data usable.",
  },
  {
    q: "How do you handle patient consent and data governance for AI training?",
    a: "Training uses de-identified or properly consented data only, under a governance process your team approves. Model providers are configured with their no-training options, and we document which system sees which data.",
  },
  {
    q: "Can AI reduce claim denials and revenue leakage?",
    a: "Yes, mainly by catching problems before submission: missing documentation, mismatched codes and eligibility gaps. Coders still approve every code; the software points out where to look.",
  },
  {
    q: "Do you build software that needs FDA or MHRA clearance?",
    a: "We can engineer to the documentation, quality-management and validation standards a regulated product needs, and work alongside your regulatory advisers. Whether a product is a medical device is a regulatory determination we help you prepare for, not one we make for you.",
  },
  {
    q: "How long does it take to deliver a healthcare software platform?",
    a: "A focused first workflow, such as ambient documentation for one specialty or claim scrubbing for one payer, usually reaches a working pilot in eight to twelve weeks. Larger platforms are delivered in phases, each with its own measures.",
  },
  {
    q: "How much does custom healthcare software development cost?",
    a: "It depends on the workflows, integrations and regulatory scope. We scope a fixed first phase after a free consultation, so you know the cost before you commit.",
  },
];
