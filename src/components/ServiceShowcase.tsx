"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { serviceGroups, services, topServices } from "@/content/services";
import { photo } from "@/lib/photos";
import { preselectService } from "@/lib/brief-store";
import type { Service } from "@/content/types";
import { Photo } from "./Photo";

const groupLabel = Object.fromEntries(serviceGroups.map((g) => [g.id, g.label]));
const more = services.filter((s) => !s.top);

/**
 * Top five AI services in a bento grid; the rest (consulting and the web &
 * mobile engineering that supports them) expand below. Menu links to a hidden
 * service expand the grid first.
 */
export function ServiceShowcase() {
  const [all, setAll] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const check = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (more.some((s) => `service-${s.slug}` === id)) {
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
      <ul className="grid auto-rows-[21rem] gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {topServices.map((s, i) => (
          <Card key={s.slug} service={s} index={i} big={i === 0} reduce={!!reduce} />
        ))}
        <AnimatePresence>
          {all && more.map((s, i) => <Card key={s.slug} service={s} index={i} reduce={!!reduce} late />)}
        </AnimatePresence>
      </ul>
      <div className="mt-10 flex justify-center">
        <button
          type="button"
          aria-expanded={all}
          onClick={() => setAll((v) => !v)}
          className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 px-6 font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-ink"
        >
          {all ? "Show fewer services" : `Show all ${services.length} services`}
          <ChevronDown aria-hidden="true" className={`size-4 transition-transform duration-300 ${all ? "rotate-180" : ""}`} />
        </button>
      </div>
    </div>
  );
}

function Card({
  service: s,
  index,
  big = false,
  late = false,
  reduce,
}: {
  service: Service;
  index: number;
  big?: boolean;
  late?: boolean;
  reduce: boolean;
}) {
  const p = photo(`service-${s.slug}`);
  return (
    <motion.li
      id={`service-${s.slug}`}
      aria-labelledby={`service-${s.slug}-title`}
      className={big ? "sm:col-span-2 lg:row-span-2" : ""}
      // Keep initial DOM styles identical in SSR and hydration. The reduced-
      // motion preference is only available in the browser, so using it to
      // choose `initial` produces a React hydration mismatch.
      initial={{ opacity: 0, y: 32 }}
      whileInView={late ? undefined : { opacity: 1, y: 0 }}
      animate={late ? { opacity: 1, y: 0 } : undefined}
      exit={{ opacity: 0, y: reduce ? 0 : 16 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : index * 0.07, ease: [0.22, 1, 0.36, 1] }}
    >
      <article className="group relative flex h-full flex-col justify-end overflow-hidden rounded-[1.6rem] bg-plum-3 p-6 ring-1 ring-white/10 sm:p-7">
        {p && (
          <span className="absolute inset-0 transition-transform duration-300 ease-out group-hover:scale-[1.05] group-focus-within:scale-[1.05]">
            <Photo
              photo={p}
              sizes={big ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
              alt=""
            />
          </span>
        )}
        <span className="absolute inset-0 bg-scrim-strong" />
        <div className="relative mb-auto flex flex-wrap items-center gap-2 self-start">
          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-white/85 backdrop-blur">
            {groupLabel[s.group]}
          </span>
          {s.pendingApproval && (
            <span className="rounded-full border border-white/25 bg-black/20 px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-white/70 backdrop-blur">
              Soon
            </span>
          )}
        </div>
        <h3
          id={`service-${s.slug}-title`}
          className={`relative font-display font-medium leading-[1.05] tracking-tight text-white ${big ? "text-4xl sm:text-5xl" : "text-2xl"}`}
        >
          {s.name}
        </h3>
        <p className={`relative mt-3 leading-relaxed text-white/75 ${big ? "max-w-lg text-lg" : "line-clamp-3 text-[0.95rem]"}`}>
          {s.summary}
        </p>
        <ul
          className={`relative flex flex-wrap gap-1.5 overflow-hidden transition-all duration-500 ${
            big ? "mt-5 max-h-40" : "max-h-0 opacity-0 group-hover:mt-4 group-hover:max-h-40 group-hover:opacity-100 group-focus-within:mt-4 group-focus-within:max-h-40 group-focus-within:opacity-100"
          }`}
        >
          {s.includes.map((item) => (
            <li key={item} className="rounded-full bg-white/12 px-2.5 py-1 text-[0.76rem] font-medium text-white/90 backdrop-blur">
              {item}
            </li>
          ))}
        </ul>
        {s.pendingApproval ? (
          <span
            aria-disabled="true"
            className="relative mt-5 inline-flex min-h-11 cursor-not-allowed items-center gap-2 self-start font-semibold text-white/55"
          >
            Details soon
            <ArrowRight aria-hidden="true" className="size-4" />
          </span>
        ) : (
          <a
            href="#start"
            onClick={() => preselectService(s.slug)}
            className="relative mt-5 inline-flex min-h-11 items-center gap-2 self-start font-semibold text-lilac-2 hover:text-white"
          >
            Request a Consultancy Session
            <span className="sr-only"> about {s.name}</span>
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
        )}
      </article>
    </motion.li>
  );
}
