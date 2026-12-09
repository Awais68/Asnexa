import { cn } from "@/pf/lib/utils";

const R = 170;
const TILT = 0.38;

/**
 * Front-hemisphere dots of a lat/long lattice, tilted toward the viewer and
 * bucketed by depth. Each bucket is one <path> of zero-length round-capped
 * segments, so ~400 dots cost three elements and a few KB of markup.
 */
function buildDotPaths(): string[] {
  const buckets: string[][] = [[], [], []];
  for (let lat = -80; lat <= 80; lat += 8) {
    const phi = (lat * Math.PI) / 180;
    const ring = Math.cos(phi);
    const steps = Math.max(6, Math.round(44 * ring));
    for (let k = 0; k < steps; k++) {
      const theta = (k / steps) * Math.PI * 2;
      const x = ring * Math.cos(theta);
      const y = Math.sin(phi);
      const z = ring * Math.sin(theta);
      // Tilt around the x axis so the north pole leans back.
      const y2 = y * Math.cos(TILT) - z * Math.sin(TILT);
      const z2 = y * Math.sin(TILT) + z * Math.cos(TILT);
      if (z2 < 0) continue;
      const bucket = z2 > 0.66 ? 2 : z2 > 0.33 ? 1 : 0;
      buckets[bucket].push(`M${(x * R).toFixed(1)} ${(-y2 * R).toFixed(1)}h0`);
    }
  }
  return buckets.map((b) => b.join(""));
}

const DOT_PATHS = buildDotPaths();
const DEPTH_OPACITY = [0.22, 0.45, 0.8];

const ORBITS = [
  { r: 215, tilt: -18, squash: 0.3, duration: 22, delay: 0 },
  { r: 240, tilt: 24, squash: 0.22, duration: 30, delay: -9 },
  { r: 262, tilt: -42, squash: 0.36, duration: 38, delay: -20 },
];

/**
 * Footer backdrop: a dotted globe with orbiting amber packets. Plain SVG and
 * CSS, so the footer ships no WebGL; the packets stop under reduced motion.
 */
export function DottedGlobe({ className }: { className?: string }) {
  return (
    <svg
      viewBox="-280 -280 560 560"
      aria-hidden="true"
      focusable="false"
      className={cn("pointer-events-none", className)}
    >
      <circle r={R} fill="var(--color-bg-soft)" />
      {DOT_PATHS.map((d, i) => (
        <path
          key={i}
          d={d}
          stroke="var(--color-accent)"
          strokeOpacity={DEPTH_OPACITY[i]}
          strokeWidth={i === 2 ? 3.2 : 2.6}
          strokeLinecap="round"
          fill="none"
        />
      ))}
      {ORBITS.map((o) => (
        <g key={o.r} transform={`rotate(${o.tilt}) scale(1 ${o.squash})`}>
          <circle
            r={o.r}
            fill="none"
            stroke="var(--color-accent)"
            strokeOpacity={0.25}
            strokeWidth={1.4}
            vectorEffect="non-scaling-stroke"
          />
          <g
            className="globe-orbit"
            style={{ animationDuration: `${o.duration}s`, animationDelay: `${o.delay}s` }}
          >
            <circle cx={o.r} r={6} fill="var(--color-highlight)" />
          </g>
        </g>
      ))}
    </svg>
  );
}
