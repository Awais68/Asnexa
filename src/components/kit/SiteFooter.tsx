import Image from "next/image";
import Link from "next/link";
import { MotionToggle } from "@/components/MotionToggle";
import { SocialIcon, socialIcons } from "@/components/ui/SocialIcon";
import { company, copyrightYear, socials } from "@/content/site";
import { footerColumns, primaryCta } from "@/content/ds/navigation";
import { FooterVisual } from "@/components/three/FooterVisual";
import { Button } from "./Button";

/**
 * Global footer. Carries the sitemap, the visible motion control and the
 * privacy link (plain text until an approved URL is configured). Background
 * uses a lazy-loaded three.js dotted globe, with a static fallback when
 * motion is off or 3D is unavailable.
 */
export function SiteFooter() {
  return (
    <footer className="on-dark relative isolate overflow-hidden bg-plum text-white">
      <FooterVisual />
      <div className="relative">
        <div className="shell grid gap-8 py-10 lg:grid-cols-[1.1fr_2fr] lg:py-12">
          <div>
            <Link href="/" aria-label={`${company.name} home`} className="inline-block rounded-lg">
              <Image
                src="/brand/asnexa-logo-full-white.webp"
                alt="AsNexa Technologies"
                width={140}
                height={158}
                className="h-auto w-24"
              />
            </Link>
            <p className="mt-4 max-w-sm text-white/75">{company.description}</p>
            <div className="mt-5">
              <Button href={primaryCta.href} magnetic>
                {primaryCta.label}
              </Button>
            </div>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Social profiles">
              {socials.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label={`${s.label} (opens in a new tab)`}
                    title={s.label}
                    className="social inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80"
                    style={{ "--brand": `#${socialIcons[s.id].hex}` } as React.CSSProperties}
                  >
                    <SocialIcon id={s.id} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {footerColumns.map((col) => (
              <nav key={col.heading} aria-label={col.heading}>
                <p className="font-display text-base font-semibold text-white">{col.heading}</p>
                <ul className="mt-2 space-y-0.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      {l.ready ? (
                        <FooterLink href={l.href}>{l.label}</FooterLink>
                      ) : (
                        <span className="inline-flex min-h-9 items-center gap-2 text-sm text-white/55">
                          {l.label}
                          <span className="rounded-full border border-white/20 px-1.5 py-0.5 font-mono text-[0.58rem] uppercase tracking-wider text-white/45">
                            soon
                          </span>
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="shell flex flex-col gap-3 border-t border-white/10 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/60">
            © {copyrightYear} {company.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            {company.privacyPolicyUrl ? (
              <a href={company.privacyPolicyUrl} className="text-sm text-white/70 hover:text-white">
                Privacy policy
              </a>
            ) : (
              <span className="text-sm text-white/55">Privacy policy in preparation</span>
            )}
            <MotionToggle tone="dark" />
          </div>
        </div>
      </div>
    </footer>
  );
}

/**
 * Footer link with a roll-up label.
 *
 * On hover the label slides up out of its own box while an identical copy
 * rises into the gap, tinted. Two stacked copies in one `overflow-hidden`
 * box, moved by exactly 100%, so the swap is one transform per layer and
 * nothing reflows.
 *
 * The second copy is `aria-hidden`: it is the same word, and a screen reader
 * announcing it twice would be noise. `motion-reduce:transition-none` leaves
 * the resting state (the plain label) in place for anyone who asked for less
 * movement; `group-hover:text-white` still gives them a hover cue.
 */
function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex min-h-9 items-center text-sm text-white/70 transition-colors hover:text-white"
    >
      <span className="relative block overflow-hidden py-0.5">
        <span className="block transition-transform duration-300 ease-out-soft group-hover:-translate-y-full motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 block translate-y-full text-lilac transition-transform duration-300 ease-out-soft group-hover:translate-y-0 motion-reduce:hidden"
        >
          {children}
        </span>
      </span>
    </Link>
  );
}
