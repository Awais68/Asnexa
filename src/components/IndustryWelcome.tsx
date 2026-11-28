"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { Photo, PhotoCredit } from "./Photo";
import { Logo } from "./Logo";
import type { PhotoRecord } from "@/lib/photos";

const ease = [0.22, 1, 0.36, 1] as const;

/** Full-screen "Welcome to industry/<Name>" with a slow photo zoom and staggered type. */
export function IndustryWelcome({ name, photo }: { name: string; photo: PhotoRecord | null }) {
  const reduce = useReducedMotion();
  const letters = Array.from(name);
  const rise = (delay: number) =>
    reduce
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.4, delay: 0 } }
      : {
          initial: { opacity: 0, y: "0.6em", filter: "blur(10px)" },
          animate: { opacity: 1, y: "0em", filter: "blur(0px)" },
          transition: { duration: 0.9, delay, ease },
        };

  return (
    <main className="on-dark relative isolate flex min-h-dvh flex-col overflow-hidden bg-plum text-white">
      {photo && (
        <motion.div
          className="absolute inset-0 -z-10"
          initial={reduce ? false : { scale: 1.25, opacity: 0 }}
          animate={{ scale: 1.05, opacity: 1 }}
          transition={{ duration: 2.6, ease }}
        >
          <div className="kenburns-slow absolute inset-0">
            <Photo photo={photo} sizes="100vw" preload alt="" />
          </div>
        </motion.div>
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#120a22]/75 via-[#120a22]/55 to-[#120a22]/90" aria-hidden="true" />

      <header className="flex items-center justify-between px-5 py-5 sm:px-10">
        <Link href="/" aria-label="AsNexa Technologies home" className="rounded-lg">
          <Logo tone="light" />
        </Link>
        <Link
          href="/#industries"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 text-sm font-semibold backdrop-blur transition-colors hover:bg-white hover:text-ink"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          All industries
        </Link>
      </header>

      <div className="flex flex-1 items-center px-5 pb-24 sm:px-10">
        <h1 className="mx-auto w-full max-w-6xl" aria-label={`Welcome to industry/${name}`}>
          <motion.span {...rise(0.2)} className="block font-display text-2xl italic text-white/80 sm:text-4xl" aria-hidden="true">
            Welcome to
          </motion.span>
          <span className="mt-4 block leading-[0.95]" aria-hidden="true">
            <motion.span {...rise(0.55)} className="inline-block align-baseline font-mono text-xl text-lilac sm:text-3xl lg:text-4xl">
              industry/
            </motion.span>
            <span className="inline-block font-display text-[3.4rem] font-medium tracking-[-0.03em] sm:text-8xl lg:text-[9rem]">
              {letters.map((ch, i) => (
                <motion.span key={i} {...rise(0.8 + i * 0.045)} className="inline-block whitespace-pre">
                  {ch}
                </motion.span>
              ))}
            </span>
          </span>
          <motion.span
            aria-hidden="true"
            className="mt-8 block h-px origin-left bg-gradient-to-r from-lilac via-white/40 to-transparent"
            initial={reduce ? { opacity: 0 } : { scaleX: 0 }}
            animate={reduce ? { opacity: 1 } : { scaleX: 1 }}
            transition={{ duration: 1.4, delay: 1 + letters.length * 0.045, ease }}
          />
        </h1>
      </div>

      {photo && (
        <PhotoCredit photo={photo} className="absolute bottom-4 right-5 text-[0.7rem] text-white/50 sm:right-10" />
      )}
    </main>
  );
}
