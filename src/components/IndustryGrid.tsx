"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { industries } from "@/content/industries";
import { photo } from "@/lib/photos";
import { Photo } from "./Photo";

const TOP = 5;

/**
 * All industries as photo tiles. Five show by default; the rest expand in
 * place. Each tile opens that industry's page. If a menu link targets a
 * hidden tile, the grid expands first so the anchor resolves.
 */
export function IndustryGrid() {
  const [all, setAll] = useState(false);
  const reduce = useReducedMotion();
  const list = all ? industries : industries.slice(0, TOP);

  useEffect(() => {
    const check = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      const i = industries.findIndex((ind) => `industry-${ind.slug}` === id);
      if (i >= TOP) {
        setAll(true);
        requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "center" }));
      }
    };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, []);

  return (
    <div>
      <ul className="grid auto-rows-[15rem] gap-4 sm:grid-cols-2 lg:auto-rows-[17rem] lg:grid-cols-6">
        <AnimatePresence initial={false}>
          {list.map((ind, i) => {
            const p = photo(`industry-${ind.slug}`);
            // Bento rhythm: two wide tiles, then thirds; the last row stretches to stay full.
            const rest = list.length - 2;
            const tail = rest % 3;
            const span =
              i < 2 || (tail === 2 && i >= list.length - 2)
                ? "lg:col-span-3"
                : tail === 1 && i === list.length - 1
                  ? "lg:col-span-6"
                  : "lg:col-span-2";
            return (
              <motion.li
                key={ind.slug}
                id={`industry-${ind.slug}`}
                className={`${span} ${i === 0 ? "sm:col-span-2 lg:col-span-3" : ""}`}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: reduce ? 0 : Math.max(0, i - TOP) * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  href={`/industries/${ind.slug}`}
                  className="group relative flex h-full flex-col justify-end overflow-hidden rounded-[1.6rem] bg-plum-2 p-5 text-white ring-1 ring-ink/5"
                >
                  {p && (
                    <span className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-110">
                      <Photo photo={p} sizes="(min-width: 1024px) 34vw, (min-width: 640px) 50vw, 100vw" alt="" />
                    </span>
                  )}
                  <span className="absolute inset-0 bg-gradient-to-t from-[#120a22]/90 via-[#120a22]/45 to-[#120a22]/5 transition-opacity duration-500 group-hover:opacity-90" />
                  <span className="absolute right-4 top-4 inline-flex size-10 items-center justify-center rounded-full bg-white/15 backdrop-blur transition-all duration-500 group-hover:rotate-45 group-hover:bg-white group-hover:text-ink">
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </span>
                  {ind.status === "proposed" && (
                    <span className="absolute left-4 top-4 rounded-full bg-white/15 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-wider backdrop-blur">
                      Proposed
                    </span>
                  )}
                  <span className="relative font-mono text-[0.68rem] uppercase tracking-[0.18em] text-white/70">
                    {String(i + 1).padStart(2, "0")} · {ind.useCase.title}
                  </span>
                  <span className="relative mt-1 font-display text-2xl font-medium leading-tight sm:text-[1.7rem]">{ind.name}</span>
                  <span className="relative mt-2 line-clamp-2 max-w-md text-sm leading-relaxed text-white/80 opacity-0 transition-all duration-500 group-hover:opacity-100 max-lg:opacity-100">
                    {ind.useCase.description}
                  </span>
                </Link>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
      <div className="mt-8 flex justify-center">
        <button
          type="button"
          aria-expanded={all}
          onClick={() => setAll((v) => !v)}
          className="group inline-flex min-h-12 items-center gap-2 rounded-full border border-ink/15 bg-white px-6 font-semibold text-ink transition-colors hover:border-violet hover:text-violet"
        >
          {all ? "Show fewer industries" : `Show all ${industries.length} industries`}
          <ChevronDown aria-hidden="true" className={`size-4 transition-transform duration-300 ${all ? "rotate-180" : ""}`} />
        </button>
      </div>
    </div>
  );
}
