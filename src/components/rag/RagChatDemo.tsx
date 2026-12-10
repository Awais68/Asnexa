"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Bot, FileText, SendHorizontal, UserRound } from "lucide-react";
import { usePrefs } from "@/lib/prefs";
import { RagVisual } from "@/components/three/RagVisual";
import type { DemoTurn } from "@/content/pages/rag-chatbots";
import { glassBlur } from "./glass";

const spring = { type: "spring", stiffness: 320, damping: 28 } as const;

/**
 * The hero's live widget: a scripted conversation with a knowledge assistant,
 * played turn by turn, over the WebGL retrieval field.
 *
 * Framer Motion owns the message choreography: each bubble springs in, the
 * source chips stagger in under an answer, and a typing indicator stands in
 * while the bot "retrieves". The 3D field behind it follows along. A user
 * question puts it in the retrieve stage, an answer in the answer stage.
 *
 * It only plays while on screen and with motion on. Otherwise every turn is
 * rendered at once, statically, so the content is the same either way. The
 * conversation is decorative and illustrative: it is hidden from assistive
 * technology, and the visible caption says so.
 */
export function RagChatDemo({ turns }: { turns: DemoTurn[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-80px" });
  const reduce = useReducedMotion();
  const { ready, motion: motionOn } = usePrefs();
  const animate = ready && motionOn && !reduce;

  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (!animate || !inView) return;
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const wait = (ms: number) => new Promise<void>((r) => timers.push(setTimeout(r, ms)));

    (async () => {
      while (!cancelled) {
        setShown(0);
        await wait(700);
        for (let i = 0; i < turns.length && !cancelled; i++) {
          if (turns[i].from === "bot") {
            setTyping(true);
            await wait(1500);
            if (cancelled) return;
            setTyping(false);
          }
          setShown(i + 1);
          await wait(turns[i].from === "bot" ? 3200 : 900);
        }
        await wait(3000);
      }
    })();

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [animate, inView, turns]);

  const visible = animate ? turns.slice(0, shown) : turns;
  const last = visible[visible.length - 1];
  // Field stage follows the conversation: idle → retrieving → answering.
  const stage = typing ? 2 : last?.from === "bot" ? 3 : last?.from === "user" ? 2 : 1;

  return (
    <div ref={ref} className="relative">
      {/* the field, bleeding out behind the window */}
      <div aria-hidden="true" className="absolute -inset-6 -z-10">
        <RagVisual stage={stage} className="absolute inset-0 opacity-90" />
      </div>

      <div
        aria-hidden="true"
        data-glass
        className="lglass glass-distort relative overflow-hidden rounded-glass-lg shadow-2xl"
        style={glassBlur}
      >
        {/* window chrome */}
        <div className="flex items-center gap-3 border-b border-line px-5 py-4">
          <span className="relative inline-flex size-9 items-center justify-center rounded-xl bg-accent-2 text-on-accent">
            <Bot className="size-4.5" />
            <span className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full border-2 border-panel bg-mint" />
          </span>
          <div className="min-w-0">
            <p className="font-display text-sm font-medium text-text">Knowledge assistant</p>
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-faint">
              Answers from 412 approved documents
            </p>
          </div>
        </div>

        {/* conversation */}
        <div className="flex h-[23rem] flex-col justify-end gap-3 overflow-hidden px-4 py-5 sm:h-[25rem] sm:px-5">
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((t, i) => (
              <motion.div
                key={`${i}-${t.text.slice(0, 12)}`}
                layout={animate}
                initial={animate ? { opacity: 0, y: 16, scale: 0.96 } : false}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }}
                transition={spring}
                className={`flex gap-2.5 ${t.from === "user" ? "flex-row-reverse" : ""}`}
              >
                <span
                  className={`mt-1 inline-flex size-7 shrink-0 items-center justify-center rounded-full ${
                    t.from === "user" ? "bg-raise-2 text-muted" : "bg-accent/15 text-accent"
                  }`}
                >
                  {t.from === "user" ? <UserRound className="size-3.5" /> : <Bot className="size-3.5" />}
                </span>
                <div className={`max-w-[82%] ${t.from === "user" ? "text-right" : ""}`}>
                  <p
                    className={`inline-block rounded-2xl px-4 py-2.5 text-left text-sm leading-relaxed ${
                      t.from === "user"
                        ? "rounded-tr-md bg-accent-2 text-on-accent"
                        : "rounded-tl-md border border-line bg-panel text-text shadow-sm"
                    }`}
                  >
                    {t.text}
                  </p>
                  {t.sources && (
                    <motion.ul
                      className="mt-2 flex flex-wrap gap-1.5"
                      initial={animate ? "hidden" : false}
                      animate="show"
                      variants={{
                        hidden: {},
                        show: { transition: { staggerChildren: 0.12, delayChildren: 0.35 } },
                      }}
                    >
                      {t.sources.map((s) => (
                        <motion.li
                          key={s.doc}
                          variants={{ hidden: { opacity: 0, y: 6 }, show: { opacity: 1, y: 0 } }}
                          className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-[0.68rem] text-accent-soft"
                        >
                          <FileText className="size-3" />
                          {s.doc} · {s.where}
                        </motion.li>
                      ))}
                    </motion.ul>
                  )}
                </div>
              </motion.div>
            ))}
            {typing && (
              <motion.div
                key="typing"
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                className="flex items-center gap-2.5"
              >
                <span className="inline-flex size-7 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <Bot className="size-3.5" />
                </span>
                <span className="inline-flex items-center gap-2 rounded-2xl rounded-tl-md border border-line bg-panel px-4 py-3">
                  {[0, 1, 2].map((d) => (
                    <motion.span
                      key={d}
                      className="size-1.5 rounded-full bg-accent"
                      animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
                      transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }}
                    />
                  ))}
                  <span className="ml-1 font-mono text-[0.68rem] text-faint">searching sources…</span>
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* composer */}
        <div className="flex items-center gap-2 border-t border-line px-4 py-3">
          <span className="flex-1 truncate rounded-full border border-line bg-panel px-4 py-2.5 text-sm text-faint">
            Ask about returns, shipping, warranty…
          </span>
          <span className="inline-flex size-10 items-center justify-center rounded-full bg-accent-2 text-on-accent">
            <SendHorizontal className="size-4" />
          </span>
        </div>
      </div>

      <p className="mt-3 text-center font-mono text-[0.68rem] uppercase tracking-[0.14em] text-faint">
        Illustrative conversation · sources shown on every answer
      </p>
    </div>
  );
}
