import Image from "next/image";
import { topServices } from "@/content/services";
import { industries } from "@/content/industries";
import { techCategories } from "@/content/technology";
import { company, copyrightYear, showPersonalSocials, socials } from "@/content/site";
import { FooterVisual } from "@/components/three/FooterVisual";
import { MotionToggle } from "@/components/MotionToggle";
import { CtaButton } from "@/components/ui/CtaButton";
import { SocialIcon, socialIcons } from "@/components/ui/SocialIcon";

/** `base` prefixes in-page anchors so the footer also works on subpages (pass "/"). */
export function Footer({ base = "" }: { base?: string }) {
  const cols = [
    {
      title: "Services",
      href: `${base}#services`,
      links: topServices.map((s) => ({ label: s.name, href: `${base}#service-${s.slug}` })),
    },
    {
      title: "Industries",
      href: `${base}#industries`,
      links: industries.slice(0, 5).map((i) => ({ label: i.name, href: `/industries/${i.slug}` })),
    },
    {
      title: "Our Tech",
      // The stack moved to its own page; these were home-page anchors.
      href: "/platform/stack",
      links: techCategories.slice(0, 5).map((t) => ({ label: t.name, href: `/platform/stack#tech-${t.id}` })),
    },
  ];

  return (
    <footer className="on-dark relative isolate overflow-hidden bg-plum text-white" aria-labelledby="footer-title">
      <FooterVisual />
      <h2 id="footer-title" className="sr-only">
        Site Footer
      </h2>
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-20 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_2fr]">
          <div>
            <Image
              src="/brand/asnexa-logo-full-white.webp"
              alt="AsNexa Technologies"
              width={140}
              height={158}
              className="h-auto w-28"
            />
            <p className="mt-6 max-w-sm text-white/75">{company.description}</p>
            <div className="mt-7">
              <CtaButton tone="light" href="/contact" />
            </div>
            {showPersonalSocials && <ul className="mt-8 flex max-w-sm flex-wrap gap-2" aria-label="AsNexa on social media">
              {socials.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label={`${s.label} (opens in a new tab)`}
                    title={s.label}
                    className="social inline-flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80"
                    style={{ "--brand": `#${socialIcons[s.id].hex}` } as React.CSSProperties}
                  >
                    <SocialIcon id={s.id} />
                  </a>
                </li>
              ))}
            </ul>}
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {cols.map((c) => (
              <div key={c.title}>
                <a href={c.href} className="font-display text-lg font-semibold text-white hover:text-lilac-2">
                  {c.title}
                </a>
                <ul className="mt-3 space-y-1">
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <a href={l.href} className="inline-flex min-h-9 items-center text-sm text-white/70 hover:text-white">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <a href={`${base}#start`} className="font-display text-lg font-semibold text-white hover:text-lilac-2">
                Contact
              </a>
              <ul className="mt-3 space-y-1">
                <li>
                  <a href={`${base}#start`} className="inline-flex min-h-9 items-center text-sm text-white/70 hover:text-white">
                    Project brief
                  </a>
                </li>
                <li>
                  <a href="/about#where-we-work" className="inline-flex min-h-9 items-center text-sm text-white/70 hover:text-white">
                    Markets we serve
                  </a>
                </li>
                <li>
                  <a href={`${base}#faq`} className="inline-flex min-h-9 items-center text-sm text-white/70 hover:text-white">
                    Quick answers
                  </a>
                </li>
                <li>
                  {company.privacyPolicyUrl ? (
                    <a
                      href={company.privacyPolicyUrl}
                      className="inline-flex min-h-9 items-center text-sm text-white/70 hover:text-white"
                    >
                      Privacy Policy
                    </a>
                  ) : (
                    <span className="inline-flex min-h-9 items-center gap-2 text-sm text-white/55" aria-disabled="true">
                      Privacy Policy
                      <span className="rounded-full border border-white/20 px-1.5 py-0.5 font-mono text-[0.58rem] uppercase tracking-wider">
                        Planned
                      </span>
                    </span>
                  )}
                </li>
              </ul>
            </div>
          </nav>
        </div>
        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {copyrightYear} {company.name}. Demos on this page are simulations using fictional data.
          </p>
          <MotionToggle tone="dark" />
        </div>
      </div>
    </footer>
  );
}
