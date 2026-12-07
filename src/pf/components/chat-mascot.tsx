"use client";

import { useEffect, useRef } from "react";

// Robot mascot for the chat launcher. Port of the standalone mascot.js, with
// its two embedded PNGs moved to /public/mascot as WebP (453 KB -> 24 KB) and
// the shell hue-shifted from blue to the brand mark's purple (hue ~275, the
// centre of the asnexa logo gradient).
// Layers, outermost first: walk (horizontal travel) > float (idle bob) >
// jump (one-shot actions) > breath (idle scale) > body, arm, face.

// Eyes: a light tint of the mark's purple. The accent itself (#7c6cff) and
// accent-hover only reach 3.4:1 / 4.3:1 on the visor's lightest pixels;
// this is 6.6:1.
const EYE = "#d4afff";

const W = 408;
const H = 612;
const EASE = "cubic-bezier(.3,.7,.4,1)";
// Gap between engagement routines.
const ROUTINE_EVERY_MS = 10_000;

type Frames = Keyframe[];

const rot = (d: number): Keyframe => ({ transform: `rotate(${d}deg)` });

const WAVE_ARM: Frames = [0, -128, -108, -136, -108, -136, -108, -132, 0].map(rot);
const WAVE_BODY: Frames = [
  { transform: "rotate(0)" },
  { transform: "rotate(-2.5deg) translateY(-1%)", offset: 0.15 },
  { transform: "rotate(-2.5deg) translateY(-1%)", offset: 0.8 },
  { transform: "rotate(0)" },
];
const JUMP: Frames = [
  { transform: "translateY(0) scale(1,1)" },
  { transform: "translateY(0) scale(1.07,.9)", offset: 0.22 },
  { transform: "translateY(-6%) scale(.97,1.05)", offset: 0.5 },
  { transform: "translateY(0) scale(1.05,.93)", offset: 0.74 },
  { transform: "translateY(0) scale(.99,1.015)", offset: 0.88 },
  { transform: "translateY(0) scale(1,1)" },
];
const ATTENTION: Frames = [
  { transform: "rotate(0)" },
  { transform: "rotate(-6deg) translateY(-1.5%)", offset: 0.2 },
  { transform: "rotate(6deg) translateY(-1.5%)", offset: 0.45 },
  { transform: "rotate(-4deg)", offset: 0.7 },
  { transform: "rotate(2deg)", offset: 0.88 },
  { transform: "rotate(0)" },
];
// Stroll left, pause, stroll back. The launcher sits in the bottom-right
// corner, so "right" is the return leg; going further right would clip.
// 62.5% of the mascot's width (50px at w-20, 40px at w-16).
const WALK: Frames = [
  { transform: "translateX(0)" },
  { transform: "translateX(-62.5%)", offset: 0.4 },
  { transform: "translateX(-62.5%)", offset: 0.55 },
  { transform: "translateX(0)" },
];
// Footsteps: a small bob and alternating tilt, layered on the jump node.
const STEPS: Frames = [
  { transform: "translateY(0) rotate(0)" },
  { transform: "translateY(-2.5%) rotate(-3deg)" },
  { transform: "translateY(0) rotate(0)" },
  { transform: "translateY(-2.5%) rotate(3deg)" },
  { transform: "translateY(0) rotate(0)" },
];
// Eyes glance left (towards the page) then right, then settle.
const LOOK: Frames = [
  { transform: "translateX(0)" },
  { transform: "translateX(-14px)", offset: 0.2 },
  { transform: "translateX(-14px)", offset: 0.45 },
  { transform: "translateX(12px)", offset: 0.65 },
  { transform: "translateX(12px)", offset: 0.85 },
  { transform: "translateX(0)" },
];

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Width comes from the caller's classes (CSS breakpoints, so no post-hydration
// resize); height follows from the sprite's aspect ratio.
export function ChatMascot({ className = "w-20" }: { className?: string }) {
  const walkRef = useRef<HTMLDivElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const jumpRef = useRef<HTMLDivElement>(null);
  const breathRef = useRef<HTMLDivElement>(null);
  const armRef = useRef<HTMLImageElement>(null);
  const lookRef = useRef<SVGGElement>(null);
  const blinkRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const walk = walkRef.current!;
    const float = floatRef.current!;
    const shadow = shadowRef.current!;
    const jump = jumpRef.current!;
    const breath = breathRef.current!;
    const arm = armRef.current!;
    const look = lookRef.current!;
    const blink = blinkRef.current!;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let dead = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const running: Animation[] = [];
    const later = (fn: () => void, ms: number) => timers.push(setTimeout(fn, ms));
    const play = (node: Element, kf: Frames, opts: KeyframeAnimationOptions) => {
      const a = node.animate(kf, opts);
      running.push(a);
      a.finished
        .catch(() => {})
        .finally(() => running.splice(running.indexOf(a) >>> 0, 1));
      return a.finished.catch(() => {});
    };

    // Idle loops.
    const loop = { iterations: Infinity, easing: "ease-in-out" };
    play(float, [{ transform: "translateY(0)" }, { transform: "translateY(-1.6%)" }, { transform: "translateY(0)" }], { ...loop, duration: 3200 });
    play(shadow, [{ transform: "scaleX(1)", opacity: 0.9 }, { transform: "scaleX(.88)", opacity: 0.65 }, { transform: "scaleX(1)", opacity: 0.9 }], { ...loop, duration: 3200 });
    play(breath, [{ transform: "scale(1,1)" }, { transform: "scale(1.008,1.014)" }, { transform: "scale(1,1)" }], { ...loop, duration: 2600 });

    // Random blinks, occasionally a double blink.
    const doBlink = (double = false) => {
      if (dead) return;
      // Hidden tabs freeze the animation timeline, so don't queue blinks there.
      if (!document.hidden) blink.animate(
        [{ transform: "scaleY(1)" }, { transform: "scaleY(.08)", offset: 0.45 }, { transform: "scaleY(1)" }],
        { duration: 220, easing: "ease-in-out" }
      );
      later(() => doBlink(Math.random() < 0.2), double ? 180 : 2200 + Math.random() * 3200);
    };
    later(() => doBlink(), 1800);

    const wave = () =>
      Promise.all([
        play(arm, WAVE_ARM, { duration: 1900, easing: "ease-in-out" }),
        play(jump, WAVE_BODY, { duration: 1900, easing: EASE }),
      ]);
    const stroll = () =>
      Promise.all([
        play(walk, WALK, { duration: 3600, easing: "ease-in-out" }),
        play(jump, STEPS, { duration: 450, iterations: 8, easing: "ease-in-out" }),
        play(look, LOOK, { duration: 3600, easing: "ease-in-out" }),
      ]);
    const hop = () => play(jump, JUMP, { duration: 900, easing: EASE });
    const wiggle = () => play(jump, ATTENTION, { duration: 1100, easing: EASE });

    // Every 10 s: wave, stroll left and back while glancing around, and
    // sometimes finish with a hop or a wiggle. Skipped while the tab is
    // hidden so the routine doesn't pile up in the background.
    let turn = 0;
    const routine = async () => {
      if (dead) return;
      if (!document.hidden) {
        await wave();
        if (dead) return;
        await wait(300);
        await stroll();
        if (dead) return;
        const r = Math.random();
        if (r < 0.4 || turn % 3 === 2) await hop();
        else if (r < 0.6) await wiggle();
        turn++;
      }
      later(routine, ROUTINE_EVERY_MS);
    };
    // Greet shortly after the launcher pops in, then settle into the routine.
    later(() => {
      if (dead) return;
      wave().then(() => later(routine, ROUTINE_EVERY_MS));
    }, 1200);

    return () => {
      dead = true;
      timers.forEach(clearTimeout);
      [...running].forEach((a) => a.cancel());
    };
  }, []);

  const layer = "pointer-events-none absolute inset-0 h-full w-full select-none";

  return (
    <div
      ref={walkRef}
      aria-hidden="true"
      className={`relative ${className}`}
      style={{ aspectRatio: `${W} / ${H}` }}
    >
      <div
        ref={shadowRef}
        className="pointer-events-none absolute bottom-0 left-[18%] right-[18%] h-[3%]"
        style={{ background: "radial-gradient(closest-side, rgba(0,0,0,.35), transparent)" }}
      />
      <div ref={floatRef} className={layer}>
        <div ref={jumpRef} className={layer} style={{ transformOrigin: "50% 92%" }}>
          <div ref={breathRef} className={layer} style={{ transformOrigin: "50% 92%" }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- layered sprite, next/image wrappers break the stacking */}
            <img src="/mascot/body.webp" alt="" draggable={false} className={layer} />
            {/* eslint-disable-next-line @next/next/no-img-element -- see above */}
            <img
              ref={armRef}
              src="/mascot/arm.webp"
              alt=""
              draggable={false}
              className={layer}
              style={{ transformOrigin: "70.6% 56.4%" }}
            />
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className={layer}
              style={{ filter: "drop-shadow(0 0 3px #d4afff) drop-shadow(0 0 7px #a838f0)" }}
            >
              <g ref={lookRef}>
                <g
                  ref={blinkRef}
                  style={{ transformBox: "view-box", transformOrigin: `50% ${(197 / H) * 100}%` }}
                  fill="none"
                  stroke={EYE}
                  strokeWidth={11}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M152 162 L186 187 L152 212" />
                  <path d="M205 226 H238" />
                </g>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
