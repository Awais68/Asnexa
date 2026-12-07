"use client";

import { m } from "framer-motion";
import { heroStatement } from "@/pf/data/site";
import { ScrambleText } from "@/pf/components/scramble-text";

export function HeroStatement() {
  return (
    <section className="py-16 lg:py-20">
      <m.p
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-4xl text-center text-3xl font-medium leading-relaxed text-[var(--color-text)] sm:text-4xl lg:text-5xl"
      >
        <ScrambleText text={heroStatement} duration={1000} />
      </m.p>
    </section>
  );
}
