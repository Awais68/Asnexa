"use client";

import { motion, useReducedMotion } from "motion/react";

/** Highlight that sweeps under a phrase once it scrolls into view (Motion-owned). */
export function Sweep({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      className={`sweep box-decoration-clone px-1 ${dark ? "[background-image:linear-gradient(100deg,#6d4fe0,#3a6fd8)]" : ""}`}
      initial={{ backgroundSize: "0% 0.32em" }}
      whileInView={{ backgroundSize: "100% 0.32em" }}
      viewport={{ once: true, amount: 0.8 }}
      transition={reduce ? { duration: 0 } : { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
    >
      {children}
    </motion.span>
  );
}
