import { faqs } from "@/pf/data/site";
import { SITE_URL } from "@/pf/lib/site-url";
import { serializeJsonLd } from "@/pf/lib/json-ld";
import { certifications } from "@/pf/data/certifications";
import {
  ORG_ID,
  breadcrumbNode,
  founderPerson,
  graph,
  organizationNode,
} from "@/pf/lib/schema";

export function FaqJsonLd({ path }: { path: string }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}${path}#faq`,
    name: "Frequently asked questions | AsNexa Technologies",
    url: `${SITE_URL}${path}`,
    inLanguage: "en",
    author: { "@id": ORG_ID },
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

/** Renders any schema.org object as an inline JSON-LD script. */
export function LdScript({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}

/**
 * The entity graph: Organization "AsNexa Technologies" with its founder, and
 * the founder Person in full. Rendered on / and /about.
 *
 * `page: "about"` adds an AboutPage whose mainEntity is the Organization, a
 * breadcrumb, and the founder's credentials (mirroring /about#certifications).
 */
export function JsonLd({ page = "home" }: { page?: "home" | "about" }) {
  const person = founderPerson();
  const nodes: unknown[] = [organizationNode()];

  if (page === "about") {
    nodes.push(
      {
        ...person,
        hasCredential: certifications.map((c) => ({
          "@type": "EducationalOccupationalCredential",
          name: c.title,
          credentialCategory: "certificate",
          ...(c.credentialId ? { identifier: c.credentialId } : {}),
          ...(c.verifyUrl ? { url: c.verifyUrl } : {}),
          recognizedBy: { "@type": "Organization", name: c.issuer },
        })),
      },
      {
        "@type": "AboutPage",
        "@id": `${SITE_URL}/about#webpage`,
        url: `${SITE_URL}/about`,
        name: "About AsNexa Technologies",
        description:
          "AsNexa Technologies — an applied AI studio founded by Awais Niaz. Who we are, how we work and where our clients are.",
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": ORG_ID },
        about: { "@id": ORG_ID },
        breadcrumb: breadcrumbNode([
          ["Home", "/"],
          ["About", "/about"],
        ]),
      }
    );
  } else {
    nodes.push(person, {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "AsNexa Technologies",
      url: SITE_URL,
      inLanguage: "en",
      publisher: { "@id": ORG_ID },
    });
  }

  return <LdScript data={graph(...nodes)} />;
}
