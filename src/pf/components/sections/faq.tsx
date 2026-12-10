import { faqs } from "@/pf/data/site";
import { FaqJsonLd } from "@/pf/components/JsonLd";
import { SectionHeading } from "@/pf/components/section-heading";
import { Reveal } from "@/pf/components/reveal";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/pf/components/ui/accordion";

/**
 * Every answer is visible on arrival: `type="multiple"` with every value in
 * `defaultValue`, so the section reads as a page of answers rather than a row
 * of closed drawers. Items stay individually collapsible.
 */
const ALL_ITEMS = faqs.map((_, i) => `item-${i}`);

export function Faq({ path }: { path: string }) {
  return (
    <section id="faq" className="py-20 lg:py-24">
      <FaqJsonLd path={path} />
      {/* Wider rail than the original max-w-3xl: answers set two lines
          shorter, so the column stops feeling like a narrow chute. */}
      <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-12">
        <SectionHeading
          align="center"
          eyebrow="Questions we get"
          title="Frequently Asked Questions"
        />

        <Reveal delay={0.1} className="mt-12">
          <Accordion
            type="multiple"
            defaultValue={ALL_ITEMS}
            className="w-full space-y-4"
          >
            {faqs.map((faq, i) => (
              <AccordionItem
                key={faq.q}
                value={`item-${i}`}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-5 sm:px-7 transition-all duration-300 hover:border-[var(--color-accent)]/40 hover:shadow-[0_0_28px_-8px_var(--color-accent)] data-[state=open]:border-[var(--color-accent)]/30"
              >
                <AccordionTrigger className="py-4">{faq.q}</AccordionTrigger>
                <AccordionContent>{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
