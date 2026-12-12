import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Button, KitImage } from "@/components/kit";
import { Icon } from "@/components/ui/Icon";
import type { Industry } from "@/content/types";
import type { IndustryPageContent } from "@/content/industry-pages";
import { slotKeys } from "@/content/industry-pages";
import { HeroMotion } from "./HeroMotion";

/**
 * Full-bleed dark hero: the vertical's photo under a flat scrim, the Three.js
 * wave field over it, and the copy on top.
 *
 * Technique #5 (desktop): the use-case panel is a float whose shape-outside is
 * the external /shapes/hero-organic.svg and whose fill is clipped by the
 * matching inline #ds-organic path (rendered once by <SvgDefs>). The heading
 * and lead wrap the exact contour you see. Below 1024px it is an ordinary
 * card under the copy.
 */
export function IndustryHero({ industry, page }: { industry: Industry; page: IndustryPageContent }) {
  const keys = slotKeys(industry.slug);
  const words = industry.h1.split(" ");

  return (
    <section aria-labelledby="industry-hero-title" className="theme-dark relative overflow-hidden bg-bg text-text">
      <HeroMotion className="ind-hero flex items-center">
        <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
          <div data-hero-photo className="absolute inset-0 will-change-transform">
            <KitImage
              fill
              priority
              slot={{ photoKey: keys.hero, alt: "", src: page.localPhotos?.hero }}
              sizes="100vw"
              treatment="none"
            />
          </div>
          {/* A single flat veil over the vertical's photograph — strong enough
              for AA on cream type, light enough that the photo still reads. */}
          <div className="absolute inset-0 bg-scrim-strong" />
        </div>

        <div className="shell relative z-10 pb-20 pt-[calc(var(--header-h)+4rem)] sm:pb-28">
          <nav aria-label="Breadcrumb" data-hm className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
              <li>
                <Link href="/" className="hover:text-text">Home</Link>
              </li>
              <li aria-hidden="true"><ChevronRight className="size-3.5" /></li>
              <li>
                <Link href="/#industries" className="hover:text-text">Industries</Link>
              </li>
              <li aria-hidden="true"><ChevronRight className="size-3.5" /></li>
              <li aria-current="page" className="text-text">{industry.name}</li>
            </ol>
          </nav>

          <div data-hero-copy className="flow-root">
            <aside
              data-organic
              aria-label={`${industry.name} use case`}
              className={`ind-organic${page.localPhotos?.organic ? " ind-organic--photo" : ""}`}
            >
              <div data-organic-inner className="h-full">
                {page.localPhotos?.organic && (
                  <div aria-hidden="true" className="ind-organic__photo">
                    <Image
                      src={page.localPhotos.organic}
                      alt=""
                      fill
                      sizes="(min-width:1024px) 40vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div aria-hidden="true" className="ind-organic__fill" />
                <div className="ind-organic__body">
                  <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-bg/15">
                    <Icon name={industry.icon} className="size-7" />
                  </span>
                  <p className="font-mono text-eyebrow uppercase opacity-80">Use case</p>
                  <p className="font-display text-2xl font-medium leading-tight text-balance">
                    {industry.useCase.title}
                  </p>
                  <p className="text-sm leading-relaxed opacity-90">{industry.useCase.description}</p>
                  <p className="mt-1 inline-flex w-fit items-center gap-2 rounded-full bg-bg/20 px-3.5 py-1.5 font-mono text-xs">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-on-accent" />
                    {industry.sampleChip}
                  </p>
                </div>
              </div>
            </aside>

            <p data-hm className="lglass-thin inline-flex rounded-full px-4 py-2 font-mono text-eyebrow uppercase text-accent-soft">
              {page.heroEyebrow}
            </p>
            <h1
              id="industry-hero-title"
              className="mt-6 font-display text-d1 font-medium text-balance text-text"
              aria-label={industry.h1}
            >
              {words.map((w, i) => (
                <span key={i}>
                  <span aria-hidden="true" className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                    <span data-hw className="inline-block will-change-transform">
                      {w}
                    </span>
                  </span>
                  {i < words.length - 1 ? " " : ""}
                </span>
              ))}
            </h1>
            <p data-hm className="mt-7 max-w-2xl text-lg leading-relaxed text-pretty text-muted sm:text-xl">
              {page.heroLead}
            </p>
            <div data-hm className="mt-10 flex flex-wrap items-center gap-3">
              <Button href="/contact" size="lg" magnetic>
                Request a free consultation
              </Button>
              <Button href="#solutions" variant="secondary" size="lg" arrow={false}>
                Explore solutions
              </Button>
            </div>
            {industry.guardrail && (
              <p data-hm className="mt-8 max-w-xl text-sm text-faint">{industry.guardrail}</p>
            )}
          </div>
        </div>
      </HeroMotion>
    </section>
  );
}
