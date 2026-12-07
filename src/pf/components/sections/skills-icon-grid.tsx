"use client";

import type { CSSProperties } from "react";
import { m } from "framer-motion";
import { skillsIcons, type SkillTint } from "@/pf/data/site";
import { DynamicIcon } from "@/pf/lib/icons";
import { RevealStagger, staggerItem } from "@/pf/components/reveal";

// Brand hue per tint. The tile wash and the glyph colour are both derived from
// this one value in CSS (see .tint-tile / .tint-glyph in globals.css), because
// the pale hues, amber, teal, sky, drop under 2:1 on the light theme's paper
// and have to be deepened there without losing the hue.
const tintHex: Record<SkillTint, string> = {
  slate: "#94a3b8",
  amber: "#ffb454",
  rose: "#fb7185",
  green: "#3ddc97",
  blue: "#4a90ff",
  violet: "#7c6cff",
  teal: "#2dd4bf",
  sky: "#38bdf8",
};

export function SkillsIconGrid() {
  return (
    <section className="pt-4 pb-8">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <RevealStagger className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7">
          {skillsIcons.map((skill) => {
            const hue = tintHex[skill.tint ?? "slate"];
            return (
              <m.div
                key={skill.name}
                variants={staggerItem}
                className="flex flex-col items-center gap-2 text-center"
              >
                <div
                  className="tint-tile flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--color-border)]"
                  style={{ "--tint": hue } as CSSProperties}
                >
                  <DynamicIcon name={skill.icon} className="tint-glyph h-6 w-6" />
                </div>
                <span className="text-xs text-[var(--color-text-muted)]">
                  {skill.name}
                </span>
              </m.div>
            );
          })}
        </RevealStagger>
      </div>
    </section>
  );
}
