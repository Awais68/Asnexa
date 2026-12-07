import { faqs } from "@/pf/data/site";
import { certifications } from "@/pf/data/certifications";
import { PERSON_ID, SITE_URL } from "@/pf/lib/site-url";
import { serializeJsonLd } from "@/pf/lib/json-ld";

export function FaqJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    name: "Frequently Asked Questions | Awais Niaz",
    headline:
      "Frequently asked questions about hiring Awais Niaz, a Full-Stack Developer and Agentic AI Engineer serving clients worldwide.",
    url: `${SITE_URL}/`,
    inLanguage: "en",
    author: { "@id": PERSON_ID },
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: "Awais Niaz",
        url: SITE_URL,
        image: `${SITE_URL}/shaikh.png`,
        jobTitle: "Full-Stack & Agentic AI Engineer | Digital FTEs & AI Employees Builder",
        description:
          "Awais Niaz is a Full-Stack and Agentic AI Engineer serving clients worldwide. He builds production web applications, autonomous AI agents, and Digital FTEs (AI Employees) using Next.js, TypeScript, Python, and modern AI tools.",
        email: "asnexatechnologies@gmail.com",
        telephone: "+92-335-2204606",
        address: {
          "@type": "PostalAddress",
          addressCountry: "PK",
        },
        homeLocation: {
          "@type": "Place",
          name: "Pakistan",
          address: {
            "@type": "PostalAddress",
            addressCountry: "PK",
          },
        },
        knowsLanguage: ["English"],
        areaServed: ["Worldwide"],
        sameAs: [
          "https://www.linkedin.com/in/awaisniaz-dev/",
          "https://github.com/Awais68",
          "https://x.com/AwaisNiaz1709",
          "https://www.instagram.com/awaisshaikh0002/",
          "https://www.facebook.com/awais.shaikh.662440/",
        ],
        knowsAbout: [
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "Node.js",
          "Python",
          "OpenAI Agents SDK",
          "PostgreSQL",
          "Prisma ORM",
          "Docker",
          "AWS",
          "Framer Motion",
          "AI Agents",
          "Digital FTEs",
          "Workflow Automation",
          "SaaS Architecture",
        ],
        // Mirrors the cards rendered on /about#certifications, so an AI engine
        // reading the graph sees the same credentials a human reader does.
        hasCredential: certifications.map((c) => ({
          "@type": "EducationalOccupationalCredential",
          name: c.title,
          credentialCategory: "certificate",
          ...(c.credentialId ? { identifier: c.credentialId } : {}),
          ...(c.verifyUrl ? { url: c.verifyUrl } : {}),
          recognizedBy: { "@type": "Organization", name: c.issuer },
        })),
        worksFor: {
          "@id": `${SITE_URL}/#organization`,
        },
        founder: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "ASNEXA Technologies",
        url: SITE_URL,
        logo: `${SITE_URL}/shaikh.png`,
        founder: {
          "@id": PERSON_ID,
        },
        sameAs: [
          "https://www.linkedin.com/in/awaisniaz-dev/",
          "https://github.com/Awais68",
          "https://x.com/AwaisNiaz1709",
        ],
        address: {
          "@type": "PostalAddress",
          addressCountry: "PK",
        },
        areaServed: ["Worldwide"],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#professional-service`,
        name: "ASNEXA Technologies | AI Agents & Web Development",
        url: SITE_URL,
        image: `${SITE_URL}/shaikh.png`,
        description:
          "AI agent development, Digital FTE (AI Employee) systems, workflow automation, and Next.js SaaS development led by Awais Niaz, serving clients worldwide.",
        founder: {
          "@id": PERSON_ID,
        },
        address: {
          "@type": "PostalAddress",
          addressCountry: "PK",
        },
        areaServed: ["Worldwide"],
        contactPoint: {
          "@type": "ContactPoint",
          email: "asnexatechnologies@gmail.com",
          telephone: "+92-335-2204606",
          contactType: "sales",
          availableLanguage: ["English"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Awais Niaz | Full-Stack & Agentic AI Engineer",
        description:
          "Portfolio of Awais Niaz, Full-Stack & Agentic AI Engineer serving clients worldwide, building AI agents, Digital FTEs, and Next.js SaaS products.",
        inLanguage: "en",
        publisher: {
          "@id": PERSON_ID,
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
