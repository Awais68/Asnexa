import { faqs } from "@/pf/data/site";
import { SITE_URL } from "@/pf/lib/site-url";
import { serializeJsonLd } from "@/pf/lib/json-ld";
import { ORG_ID, breadcrumbNode, founderPerson, graph } from "@/pf/lib/schema";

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
 * The founder Person in full, rendered on / and /about. The Organization and
 * WebSite nodes it references come from the root layout's site graph
 * (schema.ts siteGraph), so they are not repeated here.
 *
 * `page: "about"` renders only an AboutPage whose mainEntity is the
 * Organization, plus a breadcrumb: no founder Person on the company page.
 */
export function JsonLd({ page = "home" }: { page?: "home" | "about" }) {
  const nodes: unknown[] = [];

  if (page === "about") {
    // /about is a company page: it describes the Organization only.
    nodes.push(
      {
        "@type": "AboutPage",
        "@id": `${SITE_URL}/about#webpage`,
        url: `${SITE_URL}/about`,
        name: "About AsNexa Technologies",
        description:
          "AsNexa Technologies — an applied AI studio. Who we are, how we work and where our clients are.",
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
    nodes.push(founderPerson());
  }

  return <LdScript data={graph(...nodes)} />;
}
