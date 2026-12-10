import Image from "next/image";
import Link from "next/link";
import { MotionToggle } from "@/components/MotionToggle";
import { SocialIcon, socialIcons } from "@/components/ui/SocialIcon";
import { company, copyrightYear, socials } from "@/content/site";
import { footerColumns, primaryCta } from "@/content/ds/navigation";
import { FooterVisual } from "@/components/three/FooterVisual";
import { Button } from "./Button";
import { FooterColumn } from "./FooterColumn";
import { ScrollToTop } from "./ScrollToTop";

/**
 * Global footer. Carries the sitemap (five links a column, the rest behind
 * "See more"), the social profiles, the visible motion control and the privacy
 * link. Background is a lazy-loaded three.js dot field (a rolling wave of
 * points plus the dotted globe), with a static fallback when motion is off or
 * 3D is unavailable.
 *
 * It also mounts the floating "back to top" control. That control is a SIBLING
 * of <footer>, not a child: the footer is `overflow-hidden` and carries a
 * three.js canvas, and anything that later puts a transform on it would turn
 * it into the containing block for a `position: fixed` descendant, which would
 * pin the button to the footer instead of the viewport.
 */
export function SiteFooter() {
  return (
    <>
    <footer className="on-dark relative isolate overflow-hidden bg-plum text-white">
      <FooterVisual />
      <div className="relative">
        <div className="shell grid gap-8 py-8 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-12 lg:py-10">
          <div>
            {/* Logo on top, centred over the call to action right under it. */}
            <div className="inline-flex flex-col items-center gap-4">
              <Link href="/" aria-label={`${company.name} home`} className="shrink-0 rounded-full">
                <RingLogo />
              </Link>
              <Button href={primaryCta.href} size="sm" magnetic className="border-run">
                {primaryCta.label}
              </Button>
            </div>
            <p className="mt-4 max-w-[18.625rem] text-justify text-[0.95rem] leading-relaxed text-pretty text-white/75">
              {company.description}
            </p>
            <ul className="mt-4 flex max-w-[18.625rem] flex-wrap gap-1.5" aria-label="Social profiles">
              {socials.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label={`${s.label} (opens in a new tab)`}
                    title={s.label}
                    className="social inline-flex size-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80"
                    style={{ "--brand": `#${socialIcons[s.id].hex}` } as React.CSSProperties}
                  >
                    <SocialIcon id={s.id} className="size-[15px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Sitemap columns, dropped a little below the top edge so they sit
              level as a band rather than hard against the logo row. */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 xl:grid-cols-5 lg:mt-6">
            {footerColumns.map((col) => (
              <FooterColumn key={col.heading} group={col} />
            ))}
          </div>
        </div>

        <div className="shell flex flex-col gap-3 border-t border-white/10 py-4 sm:flex-row sm:items-center sm:justify-between">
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
    <ScrollToTop />
    </>
  );
}

/**
 * The mark inside a ring of "AsNexa Technologies" that runs round it. The
 * mark turns and floats exactly like the nav logo (.logo-3d / .logo-float);
 * the ring rotates on its own (.footer-ring-text). Both stop when motion is
 * off. The ring text is decorative: the link carries the accessible name.
 */
function RingLogo() {
  const ringText = "AsNexa Technologies \u2022 AsNexa Technologies \u2022 ";
  return (
    <span className="relative grid size-32 place-items-center sm:size-36">
      <svg viewBox="0 0 100 100" aria-hidden="true" className="footer-ring-text absolute inset-0 size-full">
        <defs>
          <path id="footer-ring-path" d="M50 50 m-40 0 a40 40 0 1 1 80 0 a40 40 0 1 1 -80 0" />
        </defs>
        <circle cx="50" cy="50" r="47" fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth="0.6" />
        <text
          fill="rgb(255 255 255 / 0.82)"
          fontSize="8.2"
          fontWeight="600"
          letterSpacing="0.6"
          className="font-mono uppercase"
        >
          <textPath href="#footer-ring-path" textLength="250" lengthAdjust="spacing">
            {ringText}
          </textPath>
        </text>
      </svg>
      <span className="logo-3d logo-float">
        <span className="logo-3d-inner">
          <Image
            src="/brand/asnexa-mark-256.webp"
            alt=""
            width={64}
            height={54}
            className="h-14 w-auto drop-shadow-[0_6px_10px_rgba(86,50,207,0.5)] sm:h-16"
          />
        </span>
      </span>
    </span>
  );
}
