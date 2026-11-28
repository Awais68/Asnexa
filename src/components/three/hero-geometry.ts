import type { IconName } from "@/content/types";

/**
 * Shared, dependency-free geometry for the hero AI core. The static SVG still
 * and the WebGL scene both use these numbers, so swapping one for the other
 * does not shift the composition.
 */
export interface CapabilityNode {
  id: string;
  label: string;
  icon: IconName;
  href: string;
  color: string;
  /** Starting angle on the orbit, radians. */
  angle: number;
}

export const capabilityNodes: CapabilityNode[] = [
  { id: "web", label: "Web & Mobile", icon: "globe", href: "#service-web-development", color: "#FFD3C2", angle: Math.PI * 0.5 },
  { id: "voice", label: "Voice Agents", icon: "phone", href: "#service-ai-voice-agents", color: "#C4E2FF", angle: Math.PI * 0.5 + (Math.PI * 2) / 5 },
  { id: "automation", label: "Automation", icon: "workflow", href: "#service-ai-automation", color: "#CDEFDD", angle: Math.PI * 0.5 + (Math.PI * 4) / 5 },
  { id: "rag", label: "RAG Knowledge", icon: "library", href: "#service-rag-chatbots", color: "#FFE7A3", angle: Math.PI * 0.5 + (Math.PI * 6) / 5 },
  { id: "mcp", label: "Integrations", icon: "plug", href: "#service-mcp-integrations", color: "#F4CDEB", angle: Math.PI * 0.5 + (Math.PI * 8) / 5 },
];

export const ORBIT = { a: 2.1, b: 1.6, lift: 0.18 } as const;
export const CAMERA = { position: [0, 3.3, 7.3] as [number, number, number], fov: 37 };
export const CORE_RADIUS = 1.0;
export const NODE_RADIUS = 0.3;
export const ORBIT_SPEED = 0.16; // radians per second

export function orbitPoint(angle: number): [number, number, number] {
  return [Math.cos(angle) * ORBIT.a, Math.sin(angle) * ORBIT.lift, Math.sin(angle) * ORBIT.b];
}

/** Project a world point to percentage coordinates in a square viewport. */
export function projectToPercent(p: [number, number, number], aspect = 1) {
  const [cx, cy, cz] = CAMERA.position;
  // Forward (camera → origin)
  let fx = -cx, fy = -cy, fz = -cz;
  const fl = Math.hypot(fx, fy, fz);
  fx /= fl; fy /= fl; fz /= fl;
  // Right = forward × up(0,1,0)
  let rx = -fz, ry = 0, rz = fx;
  const rl = Math.hypot(rx, ry, rz);
  rx /= rl; ry /= rl; rz /= rl;
  // Up = right × forward
  const ux = ry * fz - rz * fy;
  const uy = rz * fx - rx * fz;
  const uz = rx * fy - ry * fx;
  const dx = p[0] - cx, dy = p[1] - cy, dz = p[2] - cz;
  const xc = dx * rx + dy * ry + dz * rz;
  const yc = dx * ux + dy * uy + dz * uz;
  const zc = dx * fx + dy * fy + dz * fz;
  const t = Math.tan((CAMERA.fov * Math.PI) / 360);
  const ndcX = xc / zc / (t * aspect);
  const ndcY = yc / zc / t;
  return { x: (ndcX * 0.5 + 0.5) * 100, y: (1 - (ndcY * 0.5 + 0.5)) * 100, depth: zc };
}

/** Screen-space radius (percent of viewport height) of a sphere at a point. */
export function projectedRadius(p: [number, number, number], r: number) {
  const { depth } = projectToPercent(p);
  const t = Math.tan((CAMERA.fov * Math.PI) / 360);
  return (r / depth / t) * 50;
}
