import Link from "next/link";
import { Logo } from "@/components/Logo";
import { MotionToggle } from "@/components/MotionToggle";
import { SocialIcon, socialIcons } from "@/components/ui/SocialIcon";
import { company, copyrightYear, socials } from "@/content/site";
import { footerColumns, primaryCta } from "@/content/ds/navigation";
import { Button } from "./Button";

/**
 * Global footer for the dark theme. Carries the sitemap, the visible motion
 * control (WCAG 2.2.2 — the page has continuous decorative animation) and the
 * only place the privacy link is allowed to be absent: it renders as plain
 * text until an approved URL is configured, so no link can 404.
 */
export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-navy-2">
      <div aria-hidden="true" className="navy-aurora absolute inset-0 opacity-40" />
      <div className="relative">
        <div className="shell grid gap-12 py-16 lg:grid-cols-[1.1fr_2fr]">
          <div>
            <Link href="/" aria-label={`${company.name} home`} className="inline-block rounded-lg">
              <Logo tone="light" />
            </Link>
            <p className="mt-5 max-w-sm leading-relaxed text-cream-2">{company.description}</p>
            <div className="mt-7">
              <Button href={primaryCta.href} magnetic>
                {primaryCta.label}
              </Button>
            </div>
            <ul className="mt-7 flex flex-wrap gap-2" aria-label="Social profiles">
              {socials.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label={`${s.label} (opens in a new tab)`}
                    title={s.label}
                    className="social inline-flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-cream-2"
                    style={{ "--brand": `#${socialIcons[s.id].hex}` } as React.CSSProperties}
                  >
                    <SocialIcon id={s.id} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {footerColumns.map((col) => (
              <nav key={col.heading} aria-label={col.heading}>
                <p className="font-mono text-eyebrow uppercase text-cyan">{col.heading}</p>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      {l.ready ? (
                        <Link
                          href={l.href}
                          className="text-sm text-cream-2 underline-offset-4 transition-colors hover:text-cream hover:underline"
                        >
                          {l.label}
                        </Link>
                      ) : (
                        <span className="text-sm text-cream-3">
                          {l.label}
                          <span className="ml-1.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-cream-3/70">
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

        <div className="shell flex flex-col gap-4 border-t border-white/10 py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-cream-3">
            © {copyrightYear} {company.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            {company.privacyPolicyUrl ? (
              <a href={company.privacyPolicyUrl} className="text-sm text-cream-2 hover:text-cream">
                Privacy policy
              </a>
            ) : (
              <span className="text-sm text-cream-3">Privacy policy in preparation</span>
            )}
            <MotionToggle tone="dark" />
          </div>
        </div>
      </div>
    </footer>
  );
}
