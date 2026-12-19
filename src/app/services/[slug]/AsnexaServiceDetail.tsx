import Link from "next/link";
import { socialMetadata } from "@/pf/lib/seo";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { company } from "@/content/site";
import { services, serviceBySlug, serviceGroups } from "@/content/services";
import { servicePageBySlug } from "@/content/service-pages";
import { Icon } from "@/components/ui/Icon";
import { HeroSection } from "@/components/archetypes";
import { serviceHero } from "@/content/hero";
import type { HeroContent } from "@/components/archetypes/types";
import { AnswerFirst, GlassNav, MotionProvider, SiteFooter, SvgDefs } from "@/components/kit";
import { serviceNode } from "@/pf/lib/schema";
import { titleCase } from "@/lib/title-case";

/** Slugs that have their own bespoke Asnexa route under /services. */
const slugsWithDedicatedPage = ["enterprise-ai", "ai-voice-agents", "rag-chatbots"];

/**
 * The Asnexa service slugs this component can render. Exported so the merged
 * /services/[slug] handler can prerender them and decide which catalogue a
 * request belongs to.
 */
export const asnexaServiceSlugs = services
  .filter((s) => !slugsWithDedicatedPage.includes(s.slug) && !s.pendingApproval)
  .map((s) => s.slug);

export function asnexaServiceMeta(slug: string) {
  const service = serviceBySlug(slug);
  const page = servicePageBySlug(slug);
  if (!service || !page) return null;
  const pageTitle = page.metaTitle ?? service.name;
  const title = `${pageTitle} | ${company.name}`;
  const path = `/services/${slug}`;
  return {
    // The layout's title template appends the brand; og:title needs it spelled out.
    title: pageTitle,
    description: page.seoDescription ?? page.description,
    alternates: { canonical: path },
    ...socialMetadata(path, title, page.seoDescription ?? page.description),
  };
}

/**
 * An Asnexa-authored service page. Renders the site-wide chrome (<GlassNav> /
 * <SiteFooter>) itself, so it must NOT be wrapped in <PfShell>.
 */
export function AsnexaServiceDetail({ slug }: { slug: string }) {
  const service = serviceBySlug(slug);
  const page = servicePageBySlug(slug);
  if (!service || !page) notFound();

  const groupLabel = serviceGroups.find((g) => g.id === service.group)?.label ?? "";

  /* The page's own copy, handed to the shared hero system. */
  const hero: HeroContent = {
    eyebrow: groupLabel,
    titleLines: [page.headline],
    accentLine: page.headlineAccent,
    lead: page.description,
    primary: { label: "Request a Consultancy Session", href: "/contact" },
    secondary: { label: "All services", href: "/services" },
    media: serviceHero(slug),
  };

  const relatedServices = services
    .filter((s) => s.group === service.group && s.slug !== slug && !s.pendingApproval)
    .slice(0, 3);

  const answerFirst = slug === "mcp-integrations"
    ? {
        question: "What is MCP development?",
        answer: "MCP development builds servers or client integrations that let AI applications use explicitly exposed tools and data through the Model Context Protocol. Authentication, permissions and input validation still need to be handled by the integration; MCP does not grant safe access automatically.",
        relatedLinks: [
          { label: "AI agent development", href: "/services/ai-agent-development" },
          { label: "Enterprise AI development", href: "/services/enterprise-ai" },
        ],
      }
    : slug === "ai-automation"
      ? {
          question: "What does AI workflow automation do?",
          answer: "AI workflow automation can read, sort and route information between business tools, with human review for steps that need it. A well-scoped workflow also defines how inputs are checked and how exceptions are handled.",
          relatedLinks: [
            { label: "Custom agents and automation", href: "/services/custom-agents-automation" },
            { label: "Enterprise AI development", href: "/services/enterprise-ai" },
          ],
        }
      : null;

  return (
    <>
      <BreadcrumbJsonLd name={service.name} slug={slug} />
      <ServiceJsonLd service={service} page={page} />
      <FaqJsonLd faqs={page.faqs} />
      <div className="theme-root min-h-dvh">
      <SvgDefs />
      <GlassNav />
      <MotionProvider>
      {/* Phase-one light body: pinned to the light token set until it migrates
          onto the kit, so the theme toggle cannot half-apply to it. The chrome
          above and below is the site-wide pair and follows the theme. */}
      <main id="main" tabIndex={-1} className="theme-light bg-bg text-text outline-none">
        {/* Shared hero: background carousel + glass box. The crop comes from
            the service's position in the list, so no two neighbouring service
            pages show the same silhouette. */}
        <HeroSection hero={hero} headingId="service-hero-title" />
        {answerFirst && <AnswerFirst {...answerFirst} />}

        <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-5 pt-8 sm:px-8">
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

        {/* What is included */}
        <section aria-labelledby="includes-title" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">What you get</p>
          <h2 id="includes-title" className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            What&apos;s Included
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
              Why Teams Choose This Service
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
            From Discovery to Launch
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
              Common Questions About {titleCase(service.name)}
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
              Related Services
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
          <div className="rounded-[2rem] bg-plum-2 p-10 text-center text-white sm:p-16">
            <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
              {page.cta.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">{page.cta.text}</p>
            <Link
              href="/contact"
              className="border-run mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-8 font-semibold text-violet hover:bg-lilac-2 transition-colors"
            >
              Request a Consultancy Session
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </section>
      </main>
      </MotionProvider>
      <SiteFooter />
      </div>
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
      { "@type": "ListItem", position: 3, name, item: `${company.siteUrl}/services/${slug}` },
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
    ...serviceNode({
      path: `/services/${service.slug}`,
      name: service.name,
      description: page.seoDescription ?? page.description,
      serviceType: service.name,
    }),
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
