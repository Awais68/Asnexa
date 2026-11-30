import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { company, faqs } from "@/content/site";
import { services, serviceGroups } from "@/content/services";
import { Header } from "@/components/Header";
import { Footer } from "@/components/sections/Footer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceTabs } from "@/components/services/ServiceTabs";

const title = `AI & Software Development Services | ${company.name}`;
const description =
  "Voice agents, chatbots, RAG assistants, AI automation, MCP integrations, consulting, web and mobile development. Explore every service AsNexa Technologies delivers.";

export const metadata: Metadata = {
  title,
  description,
  alternates: company.siteUrl ? { canonical: "/services" } : undefined,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

function BreadcrumbJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: company.siteUrl ?? "/" },
      { "@type": "ListItem", position: 2, name: "Services" },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

function ServiceCollectionJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "AsNexa Technologies Services",
    description,
    numberOfItems: services.length,
    itemListElement: services
      .filter((s) => !s.pendingApproval)
      .map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: s.name,
        description: s.summary,
        url: company.siteUrl ? `${company.siteUrl}/services/${s.slug}` : `/services/${s.slug}`,
      })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd />
      <ServiceCollectionJsonLd />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        {/* Hero */}
        <section
          aria-labelledby="services-hero-title"
          className="relative overflow-hidden bg-gradient-to-b from-lav via-paper to-paper pb-16 pt-28 sm:pb-24 sm:pt-36"
        >
          <div
            aria-hidden="true"
            className="absolute -right-32 -top-32 size-[480px] rounded-full bg-[radial-gradient(circle,rgba(185,164,255,0.35),transparent_65%)]"
          />
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-ink-3">
                <li>
                  <Link href="/" className="hover:text-violet">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-violet">
                  Services
                </li>
              </ol>
            </nav>
            <SectionHeading
              id="services-hero-title"
              eyebrow="What we build"
              title={
                <>
                  Every service,{" "}
                  <em className="text-violet">one team.</em>
                </>
              }
            />
            <p className="mt-6 max-w-3xl text-xl leading-relaxed text-ink-2">
              Applied AI comes first — agents and assistants that take real work off your team. Web
              and mobile engineering backs it up, so those agents live inside products people
              actually use.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/services/enterprise-ai"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-violet px-6 font-semibold text-white hover:bg-violet-700 transition-colors"
              >
                Enterprise AI
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <a
                href="/#start"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ink/15 px-6 font-semibold text-ink hover:bg-white transition-colors"
              >
                Start a project
              </a>
            </div>
          </div>
        </section>

        {/* Tabbed services */}
        <section
          aria-labelledby="all-services-title"
          className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24"
        >
          <h2
            id="all-services-title"
            className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl"
          >
            Browse by category
          </h2>
          <div className="mt-10">
            <ServiceTabs />
          </div>
        </section>

        {/* Enterprise AI callout */}
        <section className="on-dark bg-plum py-16 text-white sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-lilac-2">
                  For larger organisations
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl">
                  Enterprise AI that{" "}
                  <em className="text-lilac-2">survives production.</em>
                </h2>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/75">
                  Governance, audit trails, legacy integration and an operating model for after
                  launch. Built for organisations with real data, real users and real auditors.
                </p>
                <Link
                  href="/services/enterprise-ai"
                  className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 font-semibold text-plum hover:bg-lilac-2 transition-colors"
                >
                  Explore Enterprise AI
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2">
                {(
                  [
                    { n: "8", l: "Service lines, one team" },
                    { n: "7", l: "Delivery phases with named owners" },
                    { n: "100%", l: "Agent actions logged" },
                    { n: "4", l: "Human sign-off gates" },
                  ] as const
                ).map((s) => (
                  <li
                    key={s.l}
                    className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur"
                  >
                    <p className="font-display text-3xl font-semibold text-lilac-2">{s.n}</p>
                    <p className="mt-1 text-sm text-white/70">{s.l}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="rounded-[2rem] bg-gradient-to-br from-violet to-plum-2 p-10 text-center text-white sm:p-16">
            <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
              Not sure which service fits?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
              Start with a conversation. We will map the opportunity, recommend an approach and
              scope the work before anything is built.
            </p>
            <a
              href="/#start"
              className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-8 font-semibold text-violet hover:bg-lilac-2 transition-colors"
            >
              Start a project
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
