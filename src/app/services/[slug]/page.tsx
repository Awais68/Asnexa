import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { company } from "@/content/site";
import { services, serviceBySlug, serviceGroups } from "@/content/services";
import { servicePageBySlug } from "@/content/service-pages";
import { Icon } from "@/components/ui/Icon";
import { Header } from "@/components/Header";
import { Footer } from "@/components/sections/Footer";

const slugsWithDedicatedPage = ["enterprise-ai"];

const slugsForDynamic = services
  .filter((s) => !slugsWithDedicatedPage.includes(s.slug) && !s.pendingApproval)
  .map((s) => s.slug);

export function generateStaticParams() {
  return slugsForDynamic.map((slug) => ({ slug }));
}

export async function generateMetadata(
  { params }: PageProps<"/services/[slug]">,
): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  const page = servicePageBySlug(slug);
  if (!service || !page) return {};

  const title = `${service.name} | ${company.name}`;
  const description = page.description;
  return {
    title,
    description,
    alternates: company.siteUrl ? { canonical: `/services/${slug}` } : undefined,
    openGraph: { title, description, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  const page = servicePageBySlug(slug);
  if (!service || !page) notFound();

  const groupLabel = serviceGroups.find((g) => g.id === service.group)?.label ?? "";
  const relatedServices = services
    .filter((s) => s.group === service.group && s.slug !== slug && !s.pendingApproval)
    .slice(0, 3);

  return (
    <>
      <BreadcrumbJsonLd name={service.name} slug={slug} />
      <ServiceJsonLd service={service} page={page} />
      <FaqJsonLd faqs={page.faqs} />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        {/* Hero */}
        <section
          aria-labelledby="service-hero-title"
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
                  <Link href="/" className="hover:text-violet">Home</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/services" className="hover:text-violet">Services</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-violet">{service.name}</li>
              </ol>
            </nav>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
              {groupLabel}
            </p>
            <h1
              id="service-hero-title"
              className="mt-3 max-w-3xl font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl"
            >
              {page.headline}{" "}
              <em className="text-violet">{page.headlineAccent}</em>
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ink-2">
              {page.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/#start"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-violet px-6 font-semibold text-white hover:bg-violet-700 transition-colors"
              >
                Start a project
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
              <Link
                href="/services"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ink/15 px-6 font-semibold text-ink hover:bg-white transition-colors"
              >
                All services
              </Link>
            </div>
          </div>
        </section>

        {/* What is included */}
        <section aria-labelledby="includes-title" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">What you get</p>
          <h2 id="includes-title" className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            What&apos;s included
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {service.includes.map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5 rounded-full bg-lav px-3 py-1.5 text-sm font-medium text-ink-2">
                <CheckCircle2 aria-hidden="true" className="size-4 text-violet" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* Benefits */}
        <section aria-labelledby="benefits-title" className="bg-lav/50 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">Benefits</p>
            <h2 id="benefits-title" className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              Why teams choose this service
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {page.benefits.map((b) => (
                <article key={b.title} className="rounded-[var(--radius-card)] border border-ink/8 bg-white p-7">
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-lav text-violet">
                    <Icon name={b.icon} className="size-6" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-ink">{b.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-2">{b.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section aria-labelledby="process-title" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">How it works</p>
          <h2 id="process-title" className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            From discovery to launch
          </h2>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {page.process.map((step, i) => (
              <li key={step.title} className="relative rounded-[var(--radius-card)] border border-ink/8 bg-white p-7">
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-violet font-display text-lg font-semibold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-2">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-title" className="bg-lav/50 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">FAQ</p>
            <h2 id="faq-title" className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              Common questions about {service.name.toLowerCase()}
            </h2>
            <dl className="mt-10 grid gap-6 lg:grid-cols-2">
              {page.faqs.map((f) => (
                <div key={f.q} className="rounded-[var(--radius-card)] border border-ink/8 bg-white p-7">
                  <dt className="font-display text-lg font-semibold text-ink">{f.q}</dt>
                  <dd className="mt-2 leading-relaxed text-ink-2">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Related services */}
        {relatedServices.length > 0 && (
          <section aria-labelledby="related-title" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">Also in {groupLabel}</p>
            <h2 id="related-title" className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              Related services
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group rounded-[var(--radius-card)] border border-ink/8 bg-white p-7 transition-shadow hover:shadow-lg hover:shadow-violet/8"
                >
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-lav text-violet">
                    <Icon name={s.icon} className="size-6" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-ink group-hover:text-violet">
                    {s.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 leading-relaxed text-ink-2">{s.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-2 font-semibold text-violet">
                    Learn more
                    <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-24">
          <div className="rounded-[2rem] bg-gradient-to-br from-violet to-plum-2 p-10 text-center text-white sm:p-16">
            <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
              {page.cta.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">{page.cta.text}</p>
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

/* ——— Structured data components ——— */

function BreadcrumbJsonLd({ name, slug }: { name: string; slug: string }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: company.siteUrl ?? "/" },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: company.siteUrl ? `${company.siteUrl}/services` : "/services",
      },
      { "@type": "ListItem", position: 3, name },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

function ServiceJsonLd({
  service,
  page,
}: {
  service: (typeof services)[number];
  page: ReturnType<typeof servicePageBySlug>;
}) {
  if (!page) return null;
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: page.description,
    provider: {
      "@type": "Organization",
      name: company.name,
      ...(company.siteUrl ? { url: company.siteUrl } : {}),
    },
    areaServed: "Worldwide",
    ...(company.siteUrl ? { url: `${company.siteUrl}/services/${service.slug}` } : {}),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

function FaqJsonLd({ faqs }: { faqs: { q: string; a: string }[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
