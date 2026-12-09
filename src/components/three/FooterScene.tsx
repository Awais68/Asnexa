"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Footer backdrop: a rolling field of dots across the whole footer, with the
 * dotted globe (connection arcs, travelling pulses) on the right. Decorative
 * only: ~4.3k + 2.4k points and 9 lines, all moved in the vertex shader, no
 * textures, no post FX.
 */
export default function FooterScene({ running, onReady }: { running: boolean; onReady: () => void }) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      frameloop={running ? "always" : "demand"}
      camera={{ position: [0, 0, 10], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ position: "absolute", inset: 0 }}
      onCreated={() => requestAnimationFrame(onReady)}
    >
      <DotWave running={running} />
      <Globe running={running} />
    </Canvas>
  );
}

const R = 3.2;

const pointVertex = /* glsl */ `
  uniform float uPixel;
  varying float vFacing;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vec3 n = normalize(normalMatrix * normalize(position));
    vFacing = n.z;
    gl_PointSize = uPixel * (10.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;
const pointFragment = /* glsl */ `
  varying float vFacing;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    if (dot(c, c) > 0.25) discard;
    float a = mix(0.06, 0.75, smoothstep(-0.2, 0.9, vFacing));
    gl_FragColor = vec4(0.80, 0.74, 1.0, a);
  }
`;
const arcVertex = /* glsl */ `
  attribute float aT;
  varying float vT;
  varying float vFacing;
  void main() {
    vT = aT;
    vFacing = normalize(normalMatrix * normalize(position)).z;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const arcFragment = /* glsl */ `
  uniform float uTime;
  uniform float uOffset;
  varying float vT;
  varying float vFacing;
  void main() {
    float head = fract(uTime * 0.18 + uOffset);
    float d = head - vT;
    float pulse = d >= 0.0 ? exp(-d * 9.0) : 0.0;
    float base = 0.12;
    float a = (base + pulse * 0.9) * mix(0.15, 1.0, smoothstep(-0.3, 0.6, vFacing));
    gl_FragColor = vec4(0.80, 0.74, 1.0, a);
  }
`;

function fibonacciSphere(n: number) {
  const arr = new Float32Array(n * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = golden * i;
    arr[i * 3] = Math.cos(th) * r * R;
    arr[i * 3 + 1] = y * R;
    arr[i * 3 + 2] = Math.sin(th) * r * R;
  }
  return arr;
}

/** Rough lat/lon of a few client regions, so the arcs read as "around the world". */
const hubs: [number, number][] = [
  [40.7, -74], // New York
  [43.7, -79.4], // Toronto
  [51.5, -0.1], // London
  [25.2, 55.3], // Dubai
  [1.35, 103.8], // Singapore
  [-33.9, 151.2], // Sydney
  [35.7, 139.7], // Tokyo
  [52.5, 13.4], // Berlin
  [-23.5, -46.6], // São Paulo
];
const routes: [number, number][] = [
  [2, 3], [3, 4], [4, 6], [2, 0], [0, 1], [4, 5], [2, 7], [0, 8], [6, 5],
];
const toVec = ([lat, lon]: [number, number]) => {
  const phi = (90 - lat) * (Math.PI / 180);
  const th = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(-Math.sin(phi) * Math.cos(th), Math.cos(phi), Math.sin(phi) * Math.sin(th));
};

function makeArc(a: THREE.Vector3, b: THREE.Vector3, offset: number) {
  const seg = 64;
  const pos = new Float32Array((seg + 1) * 3);
  const ts = new Float32Array(seg + 1);
  const angle = a.angleTo(b);
  const lift = 0.25 + angle * 0.35;
  const q = new THREE.Quaternion();
  const axis = new THREE.Vector3().crossVectors(a, b).normalize();
  for (let i = 0; i <= seg; i++) {
    const t = i / seg;
    q.setFromAxisAngle(axis, angle * t);
    const p = a.clone().applyQuaternion(q).multiplyScalar(R + Math.sin(Math.PI * t) * lift);
    pos.set([p.x, p.y, p.z], i * 3);
    ts[i] = t;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("aT", new THREE.BufferAttribute(ts, 1));
  const m = new THREE.ShaderMaterial({
    vertexShader: arcVertex,
    fragmentShader: arcFragment,
    uniforms: { uTime: { value: 0 }, uOffset: { value: offset } },
    transparent: true,
    depthWrite: false,
  });
  return new THREE.Line(g, m);
}

function Globe({ running }: { running: boolean }) {
  const group = useRef<THREE.Group>(null);
  const points = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(fibonacciSphere(2400), 3));
    return g;
  }, []);
  const pointUniforms = useMemo(() => ({ uPixel: { value: 2.1 } }), []);
  const arcs = useMemo(
    () => routes.map(([i, j], k) => makeArc(toVec(hubs[i]), toVec(hubs[j]), k / routes.length)),
    [],
  );
  const hubPoints = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const arr = new Float32Array(hubs.length * 3);
    hubs.forEach((h, i) => arr.set(toVec(h).multiplyScalar(R * 1.005).toArray(), i * 3));
    g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return g;
  }, []);
  const hubUniforms = useMemo(() => ({ uPixel: { value: 7 } }), []);

  useFrame((_, delta) => {
    if (!running || !group.current) return;
    const dt = Math.min(delta, 0.05);
    group.current.rotation.y += dt * 0.06;
    // Arcs are children of the rotating group; advance their pulse clocks.
    for (const child of group.current.children) {
      if (child instanceof THREE.Line) (child.material as THREE.ShaderMaterial).uniforms.uTime.value += dt;
    }
  });

  return (
    <group position={[7.1, -1.3, -1]} rotation={[0.35, -1.9, 0.12]} scale={0.95}>
      <group ref={group}>
        <points geometry={points}>
          <shaderMaterial
            vertexShader={pointVertex}
            fragmentShader={pointFragment}
            uniforms={pointUniforms}
            transparent
            depthWrite={false}
          />
        </points>
        <points geometry={hubPoints}>
          <shaderMaterial
            vertexShader={pointVertex}
            fragmentShader={pointFragment}
            uniforms={hubUniforms}
            transparent
            depthWrite={false}
          />
        </points>
        {arcs.map((l, i) => (
          <primitive key={i} object={l} />
        ))}
      </group>
    </group>
  );
}

/* ── Dot wave ──────────────────────────────────────────────────────────── */

const WAVE_COLS = 170;
const WAVE_ROWS = 46;

const waveVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPixel;
  attribute float aSeed;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    // Two crossing swells plus a slow ripple from the centre: reads as a
    // sea of points rolling under the footer.
    float swell = sin(p.x * 0.42 + uTime * 0.9) * 0.32
                + cos(p.z * 0.75 + uTime * 0.65) * 0.26
                + sin(length(p.xz) * 0.55 - uTime * 1.2) * 0.14;
    p.y += swell;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    // Crests glow, troughs dim; far rows (the top of the footer) dim a
    // little but stay visible, so the field fills the whole footer.
    float depth = mix(0.5, 1.0, smoothstep(-15.0, 1.5, p.z));
    vAlpha = (0.3 + smoothstep(-0.4, 0.6, swell) * 0.55) * depth
           * (0.75 + 0.25 * sin(uTime * 2.0 + aSeed * 6.2831));
    gl_PointSize = uPixel * (10.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;
const waveFragment = /* glsl */ `
  varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = dot(c, c);
    if (d > 0.25) discard;
    float soft = 1.0 - smoothstep(0.12, 0.25, d);
    gl_FragColor = vec4(0.72, 0.80, 1.0, vAlpha * soft);
  }
`;

function DotWave({ running }: { running: boolean }) {
  const geometry = useMemo(() => {
    const pos = new Float32Array(WAVE_COLS * WAVE_ROWS * 3);
    const seed = new Float32Array(WAVE_COLS * WAVE_ROWS);
    let k = 0;
    for (let r = 0; r < WAVE_ROWS; r++) {
      for (let c = 0; c < WAVE_COLS; c++) {
        pos[k * 3] = (c / (WAVE_COLS - 1) - 0.5) * 52; // x: -26..26 (wide footers)
        pos[k * 3 + 1] = 0;
        pos[k * 3 + 2] = -15 + (r / (WAVE_ROWS - 1)) * 16; // z: -15..1
        // Deterministic per-dot phase (render must stay pure).
        const h = Math.sin(k * 12.9898) * 43758.5453;
        seed[k] = h - Math.floor(h);
        k++;
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    return g;
  }, []);
  const material = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uPixel: { value: 3.6 } }), []);

  useFrame((_, delta) => {
    if (!running || !material.current) return;
    material.current.uniforms.uTime.value += Math.min(delta, 0.05);
  });

  return (
    // Tilted ~52° toward the camera: the far rows rise to the top edge, so the
    // dots cover the footer's full height instead of a band along the bottom.
    <points geometry={geometry} position={[0, -3.1, 0]} rotation={[0.9, 0, 0]}>
      <shaderMaterial
        ref={material}
        vertexShader={waveVertex}
        fragmentShader={waveFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </points>
  );
}
