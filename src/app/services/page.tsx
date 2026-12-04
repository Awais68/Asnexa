import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { company } from "@/content/site";
import { services } from "@/content/services";
import { Header } from "@/components/Header";
import { Footer } from "@/components/sections/Footer";
import { ServiceTabs } from "@/components/services/ServiceTabs";
import { HeroSection } from "@/components/archetypes";
import { pageHeroes } from "@/content/hero";
import type { HeroContent } from "@/components/archetypes/types";

/** The services index hero, in the shape the shared hero system expects. */
const servicesHero: HeroContent = {
  eyebrow: "What we build",
  titleLines: ["Every service,"],
  accentLine: "one team.",
  lead:
    "Applied AI comes first — agents and assistants that take real work off your team. Web and mobile engineering backs it up, so those agents live inside products people actually use.",
  primary: { label: "Enterprise AI", href: "/services/enterprise-ai" },
  secondary: { label: "Start a project", href: "/#start" },
  media: pageHeroes.services,
};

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
      {/* Phase-one light page: pinned to the light token set until it migrates
          onto the kit, so the theme toggle cannot half-apply to it. */}
      <div className="theme-light bg-bg text-text">
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        {/* Shared hero: background carousel + glass box, bento crop. */}
        <HeroSection hero={servicesHero} headingId="services-hero-title" />

        <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-5 pt-8 sm:px-8">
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
          <div className="rounded-[2rem] bg-plum-2 p-10 text-center text-white sm:p-16">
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
      </div>
    </>
  );
}
