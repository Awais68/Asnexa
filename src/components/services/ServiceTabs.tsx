"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { serviceGroups, services } from "@/content/services";
import { Icon } from "@/components/ui/Icon";
import type { ServiceGroupId, Service } from "@/content/types";

const groups = serviceGroups;
const byGroup = (gid: ServiceGroupId) => services.filter((s) => s.group === gid);

export function ServiceTabs() {
  const [active, setActive] = useState<ServiceGroupId>(groups[0].id);
  const reduce = useReducedMotion();

  useEffect(() => {
    const hash = location.hash.slice(1);
    const match = groups.find((g) => g.id === hash);
    // The hash only exists in the browser, so it is read after hydration
    // (reading it during render would mismatch the server HTML).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (match) setActive(match.id);
  }, []);

  const onTab = useCallback((id: ServiceGroupId) => {
    setActive(id);
    history.replaceState(null, "", `#${id}`);
  }, []);

  const activeGroup = groups.find((g) => g.id === active)!;
  const activeServices = byGroup(active);

  return (
    <div>
      {/* Tab bar */}
      <div role="tablist" aria-label="Service categories" className="flex flex-wrap gap-2">
        {groups.map((g) => (
          <button
            key={g.id}
            role="tab"
            id={`tab-${g.id}`}
            aria-selected={active === g.id}
            aria-controls={`panel-${g.id}`}
            onClick={() => onTab(g.id)}
            className={`relative min-h-12 rounded-full px-6 font-semibold transition-colors ${
              active === g.id
                ? "bg-violet text-white"
                : "bg-white text-ink hover:bg-lav-2 ring-1 ring-ink/8"
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      {/* Tab description */}
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-2">
        {activeGroup.blurb}
      </p>

      {/* Tab panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          role="tabpanel"
          id={`panel-${active}`}
          aria-labelledby={`tab-${active}`}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {activeServices.map((s) => (
            <ServiceTabCard key={s.slug} service={s} />
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function ServiceTabCard({ service: s }: { service: Service }) {
  const href = s.slug === "ksor" ? undefined : `/services/${s.slug}`;
  const Wrapper = href ? Link : "div";
  return (
    <article className="group relative flex flex-col rounded-[var(--radius-card)] border border-ink/8 bg-white p-7 transition-shadow hover:shadow-lg hover:shadow-violet/8">
      <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-lav text-violet">
        <Icon name={s.icon} className="size-6" />
      </span>
      <h3 className="mt-5 font-display text-xl font-semibold leading-tight text-ink">
        {s.name}
        {s.pendingApproval && (
          <span className="ml-2 align-middle rounded-full bg-lav px-2 py-0.5 font-mono text-[0.62rem] font-medium uppercase tracking-wider text-ink-2">
            Coming soon
          </span>
        )}
      </h3>
      <p className="mt-2 flex-1 leading-relaxed text-ink-2">{s.summary}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5">
        {s.includes.map((item) => (
          <li key={item} className="rounded-full bg-lav px-2.5 py-1 text-[0.78rem] font-medium text-ink-2">
            {item}
          </li>
        ))}
      </ul>
      {href ? (
        <Wrapper
          href={href}
          className="mt-5 inline-flex min-h-11 items-center gap-2 self-start font-semibold text-violet hover:text-violet-700"
        >
          Learn more
          <span className="sr-only"> about {s.name}</span>
          <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
        </Wrapper>
      ) : (
        <p className="mt-5 text-sm text-ink-3">Details shared on request</p>
      )}
    </article>
  );
}
