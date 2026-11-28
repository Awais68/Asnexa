import {
  CORE_RADIUS,
  NODE_RADIUS,
  capabilityNodes,
  orbitPoint,
  projectToPercent,
  projectedRadius,
} from "./hero-geometry";

/**
 * Static still of the AI core scene. It is the initial render (fast LCP) and
 * the permanent fallback for reduced-motion, save-data and no-WebGL visitors.
 */
export function HeroStill() {
  const core = projectToPercent([0, 0, 0]);
  const coreR = projectedRadius([0, 0, 0], CORE_RADIUS);
  const orbit = Array.from({ length: 73 }, (_, i) => {
    const p = projectToPercent(orbitPoint((i / 72) * Math.PI * 2));
    return `${i === 0 ? "M" : "L"}${p.x.toFixed(2)},${p.y.toFixed(2)}`;
  }).join(" ");
  const nodes = capabilityNodes
    .map((n) => {
      const w = orbitPoint(n.angle);
      const p = projectToPercent(w);
      return { ...n, ...p, r: projectedRadius(w, NODE_RADIUS) };
    })
    .sort((a, b) => b.depth - a.depth); // far first

  const back = nodes.filter((n) => n.depth > core.depth);
  const front = nodes.filter((n) => n.depth <= core.depth);

  const Node = ({ n }: { n: (typeof nodes)[number] }) => (
    <g>
      <ellipse cx={n.x} cy={n.y + n.r * 1.25} rx={n.r * 0.9} ry={n.r * 0.25} fill="#5632CF" opacity="0.12" />
      <circle cx={n.x} cy={n.y} r={n.r} fill={`url(#clay-${n.id})`} />
      <circle cx={n.x - n.r * 0.35} cy={n.y - n.r * 0.4} r={n.r * 0.28} fill="white" opacity="0.55" />
    </g>
  );

  return (
    <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="still-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#B9A4FF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#B9A4FF" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="still-shell" cx="38%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#DCD0FF" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#9C83FF" stopOpacity="0.55" />
        </radialGradient>
        <linearGradient id="still-gem" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#A58BFF" />
          <stop offset="100%" stopColor="#5632CF" />
        </linearGradient>
        {capabilityNodes.map((n) => (
          <radialGradient key={n.id} id={`clay-${n.id}`} cx="35%" cy="30%" r="75%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor={n.color} />
            <stop offset="100%" stopColor={n.color} stopOpacity="0.85" />
          </radialGradient>
        ))}
      </defs>
      <circle cx={core.x} cy={core.y} r={coreR * 2.4} fill="url(#still-halo)" />
      <path d={orbit} fill="none" stroke="#7C62E6" strokeOpacity="0.35" strokeWidth="0.25" strokeDasharray="0.8 0.9" />
      {nodes.map((n) => (
        <line key={n.id} x1={core.x} y1={core.y} x2={n.x} y2={n.y} stroke="#7C62E6" strokeOpacity="0.22" strokeWidth="0.25" />
      ))}
      {back.map((n) => (
        <Node key={n.id} n={n} />
      ))}
      <circle cx={core.x} cy={core.y} r={coreR} fill="url(#still-shell)" stroke="white" strokeOpacity="0.8" strokeWidth="0.3" />
      <polygon
        points={hexagon(core.x, core.y, coreR * 0.55)}
        fill="url(#still-gem)"
        stroke="#ffffff"
        strokeOpacity="0.5"
        strokeWidth="0.2"
      />
      <ellipse cx={core.x} cy={core.y} rx={coreR * 1.38} ry={coreR * 0.42} fill="none" stroke="white" strokeOpacity="0.7" strokeWidth="0.25" />
      {front.map((n) => (
        <Node key={n.id} n={n} />
      ))}
    </svg>
  );
}

function hexagon(cx: number, cy: number, r: number) {
  return Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    return `${(cx + Math.cos(a) * r).toFixed(2)},${(cy + Math.sin(a) * r).toFixed(2)}`;
  }).join(" ");
}

/** Label anchor positions for the still (percent coordinates). */
export function stillLabelPositions() {
  return capabilityNodes.map((n) => {
    const w = orbitPoint(n.angle);
    const p = projectToPercent(w);
    return { id: n.id, x: p.x, y: p.y + projectedRadius(w, NODE_RADIUS) + 2, front: p.depth <= projectToPercent([0, 0, 0]).depth };
  });
}
