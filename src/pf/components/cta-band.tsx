import Link from "next/link";
import { Mail } from "lucide-react";
import { profile } from "@/pf/data/site";
import { buttonVariants } from "@/pf/components/ui/button";
import { GradientText } from "@/pf/components/gradient-text";
import { Reveal } from "@/pf/components/reveal";

/**
 * "Ready to Start Your Project?" CTA band, reused across the /services overview page
 * and every /services/[slug] detail page. Book my Free Consultation + Email Me.
 */
export function CtaBand({
  heading = "Ready to Start Your Project?",
  gradientWord = "Your Project?",
  subtext = "Let's talk about what you're building.",
}: {
  heading?: string;
  gradientWord?: string;
  subtext?: string;
}) {
  // Split so only the trailing keyword gets the gradient treatment.
  const lead = gradientWord && heading.endsWith(gradientWord)
    ? heading.slice(0, heading.length - gradientWord.length)
    : heading;

  return (
    <section className="border-t border-[var(--color-border)] py-24">
      <div className="mx-auto max-w-3xl px-6 sm:px-8 text-center">
        <Reveal>
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {lead}
            {gradientWord && heading.endsWith(gradientWord) && (
              <GradientText>{gradientWord}</GradientText>
            )}
          </h2>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mx-auto mt-4 max-w-xl font-display font-bold text-[var(--color-text)]">
            {subtext}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/contact" className={buttonVariants({ size: "lg" })}>
              Book my Free Consultation
            </Link>
            <a
              href={`mailto:${profile.email}?subject=Project%20Inquiry&body=Hi%20AsNexa%20team%2C%0A%0A`}
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              <Mail className="h-4 w-4" />
              Email Me
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
