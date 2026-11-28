"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { preselectService } from "@/lib/brief-store";
import type { Service } from "@/content/types";

/** Motion owns hover/focus lift on service cards. */
export function ServiceCard({ service }: { service: Service }) {
  const reduce = useReducedMotion();
  const [focused, setFocused] = useState(false);
  const lift = {
    rest: { y: 0, boxShadow: "0 1px 0 rgba(34,26,53,0.04)" },
    hover: reduce ? {} : { y: -6, boxShadow: "0 28px 50px -28px rgba(56,30,140,0.45)" },
  };
  const icon = { rest: { rotate: 0, scale: 1 }, hover: reduce ? {} : { rotate: -8, scale: 1.08 } };
  return (
    <motion.article
      id={`service-${service.slug}`}
      aria-labelledby={`service-${service.slug}-title`}
      className="group relative flex h-full flex-col rounded-[var(--radius-card)] border border-ink/8 bg-white p-6 focus-within:ring-2 focus-within:ring-violet/40"
      variants={lift}
      initial="rest"
      animate={focused ? "hover" : "rest"}
      whileHover="hover"
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={() => setFocused(false)}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
    >
      <motion.span
        className="clay inline-flex size-12 items-center justify-center rounded-2xl text-violet"
        variants={icon}
      >
        <Icon name={service.icon} className="size-6" />
      </motion.span>
      <h3 id={`service-${service.slug}-title`} className="mt-5 font-display text-xl font-semibold leading-tight text-ink">
        {service.name}
        {service.pendingApproval && (
          <span className="ml-2 align-middle rounded-full bg-lav px-2 py-0.5 font-mono text-[0.62rem] font-medium uppercase tracking-wider text-ink-2">
            Details pending
          </span>
        )}
      </h3>
      <p className="mt-2 flex-1 leading-relaxed text-ink-2">{service.summary}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5">
        {service.includes.map((item) => (
          <li key={item} className="rounded-full bg-lav px-2.5 py-1 text-[0.78rem] font-medium text-ink-2">
            {item}
          </li>
        ))}
      </ul>
      <a
        href="#start"
        onClick={() => preselectService(service.slug)}
        className="mt-5 inline-flex min-h-11 items-center gap-2 self-start rounded-full font-semibold text-violet hover:text-violet-700"
      >
        Start a {service.pendingApproval ? "conversation" : "project"}
        <span className="sr-only"> about {service.name}</span>
        <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
      </a>
    </motion.article>
  );
}
