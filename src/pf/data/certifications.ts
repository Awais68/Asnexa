/* ------------------------------------------------------------------ *
 * Certifications
 *
 * Every entry points at a real file in `public/certificates`. `file` is
 * what opens when the card is clicked; `preview` is the raster the card
 * renders (page one of the PDF, pre-rendered at build-prep time so the
 * browser never has to load a 2.7 MB document to show a thumbnail).
 * Nothing here is inferred — the issuer, course name, and date are read
 * straight off the certificate.
 * ------------------------------------------------------------------ */

export type Certification = {
  title: string;
  issuer: string;
  /** As printed on the certificate. */
  date: string;
  /** One factual line about what the credential covers. */
  detail: string;
  file: string;
  preview: string;
  /** Public verification URL, where the issuer provides one. */
  verifyUrl?: string;
  credentialId?: string;
};

export const certifications: Certification[] = [
  {
    title: "Web and Mobile App Development",
    issuer: "Saylani Mass Training Programme (SMIT)",
    date: "Jan 2024 – Oct 2024",
    detail:
      "Ten-month full-time programme covering web and mobile application development, completed as part of Batch 11.",
    file: "/certificates/saylani-web-mobile-app-development.pdf",
    preview: "/certificates/saylani-web-mobile-app-development-preview.jpg",
    credentialId: "SMIT/2024/WMA/B11/187618",
  },
  {
    title: "Start Writing Prompts like a Pro",
    issuer: "Google · Coursera",
    date: "Jan 2026",
    detail:
      "Google-authored course on structuring prompts for large language models, delivered through Coursera.",
    file: "/certificates/google-prompting-coursera.jpg",
    preview: "/certificates/google-prompting-coursera.jpg",
    verifyUrl: "https://coursera.org/verify/K8C4BQBBNI75",
    credentialId: "K8C4BQBBNI75",
  },
  {
    title: "Communication Skills",
    issuer: "SuperNova Solutions · Talent Management",
    date: "May 2026",
    detail:
      "Talent Management programme module on professional communication in a delivery team.",
    file: "/certificates/supernova-communication-skills.pdf",
    preview: "/certificates/supernova-communication-skills-preview.jpg",
  },
  {
    title: "Presentation Skills",
    issuer: "SuperNova Solutions · Talent Management",
    date: "May 2026",
    detail:
      "Talent Management programme module on presenting work to stakeholders.",
    file: "/certificates/supernova-presentation-skills.pdf",
    preview: "/certificates/supernova-presentation-skills-preview.jpg",
  },
  {
    title: "Decision Making",
    issuer: "SuperNova Solutions · Talent Management",
    date: "May 2026",
    detail:
      "Talent Management programme module on structured decision making under constraints.",
    file: "/certificates/supernova-decision-making.pdf",
    preview: "/certificates/supernova-decision-making-preview.jpg",
  },
  {
    title: "Introduction to Hygiene at Work Place",
    issuer: "SuperNova Solutions · Talent Management",
    date: "May 2026",
    detail:
      "Talent Management programme module on workplace health and hygiene standards.",
    file: "/certificates/supernova-workplace-hygiene.pdf",
    preview: "/certificates/supernova-workplace-hygiene-preview.jpg",
  },
];
