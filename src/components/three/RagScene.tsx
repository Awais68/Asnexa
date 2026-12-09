"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface Props {
  running: boolean;
  onReady: () => void;
  /** "light" | "dark". Changing it lerps the palette; it never remounts. */
  theme: string;
  /**
   * Which stage of the retrieval loop is showing, 0–3:
   *   0 ingest    chunks stream in from the edge of the field
   *   1 embed     they settle into topic clusters
   *   2 retrieve  a query probe arrives and its nearest chunks light up
   *   3 answer    the lit chunks connect to the core, which pulses
   */
  stage: number;
}

/**
 * The RAG chatbot's own artwork: a field of document chunks laid out as an
 * embedding space, a glass core standing in for the model, and a query probe
 * that finds its nearest passages.
 *
 * Like every scene in this system it owns no colours: everything is read from
 * the `--three-*` CSS tokens, and a theme change lerps the live materials over
 * to the new values inside the existing loop. All motion is procedural and
 * damped (`MathUtils.damp`), so a stage change eases rather than snaps and the
 * figure reads the same at 30 and 120 fps.
 */
export default function RagScene({ running, onReady, theme, stage }: Props) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      frameloop={running ? "always" : "demand"}
      camera={{ position: [0, 0.6, 7.2], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Field onReady={onReady} theme={theme} running={running} stage={stage} />
    </Canvas>
  );
}

function readToken(name: string, fallback: string) {
  if (typeof window === "undefined") return fallback;
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v || fallback;
}

interface Palette {
  core: THREE.Color;
  wire: THREE.Color;
  node: THREE.Color;
  hit: THREE.Color;
  link: THREE.Color;
  lightA: THREE.Color;
  lightB: THREE.Color;
  ambient: number;
}

function readPalette(): Palette {
  return {
    core: new THREE.Color(readToken("--three-core", "#cfc2ff")),
    wire: new THREE.Color(readToken("--three-wire", "#b9a4ff")),
    node: new THREE.Color(readToken("--three-dots", "#e9e1ff")),
    hit: new THREE.Color(readToken("--three-ring-b", "#8fb8ff")),
    link: new THREE.Color(readToken("--three-ring-a", "#d8ccff")),
    lightA: new THREE.Color(readToken("--three-light-a", "#ffffff")),
    lightB: new THREE.Color(readToken("--three-light-b", "#b9a4ff")),
    ambient: Number(readToken("--three-ambient", "0.35")) || 0.35,
  };
}

const NODES = 168;
const CLUSTERS = 6;
const TOP_K = 5;

/** Seeded PRNG so the layout is identical on every render and every visit. */
function rng(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

function Field({ onReady, theme, running, stage }: Props) {
  const group = useRef<THREE.Group>(null);
  const nodes = useRef<THREE.InstancedMesh>(null);
  const core = useRef<THREE.Mesh>(null);
  const shell = useRef<THREE.Mesh>(null);
  const probe = useRef<THREE.Mesh>(null);
  const links = useRef<THREE.LineSegments>(null);
  const ring = useRef<THREE.Mesh>(null);
  const ambient = useRef<THREE.AmbientLight>(null);
  const keyLight = useRef<THREE.DirectionalLight>(null);
  const fill = useRef<THREE.PointLight>(null);
  const pointer = useRef({ x: 0, y: 0 });

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const scratch = useMemo(() => new THREE.Color(), []);

  const [initial] = useState(readPalette);
  const target = useRef<Palette>(initial);
  const live = useRef<Palette>({
    ...initial,
    node: initial.node.clone(),
    hit: initial.hit.clone(),
  });
  const blend = useRef(1);

  /**
   * Layout, computed once: each chunk has a scattered start position (where it
   * streams in from), a home inside its topic cluster, and a phase for its
   * idle drift. The query probe's target sits inside cluster 0, and the TOP_K
   * chunks nearest to it are precomputed as the "retrieved" set.
   */
  const layout = useMemo(() => {
    const r = rng(41);
    const centers: THREE.Vector3[] = [];
    for (let c = 0; c < CLUSTERS; c++) {
      const a = (c / CLUSTERS) * Math.PI * 2 + 0.4;
      centers.push(new THREE.Vector3(Math.cos(a) * 2.3, (r() - 0.5) * 1.4, Math.sin(a) * 1.5));
    }
    const home = new Float32Array(NODES * 3);
    const start = new Float32Array(NODES * 3);
    const phase = new Float32Array(NODES);
    const cluster = new Uint8Array(NODES);
    for (let i = 0; i < NODES; i++) {
      const c = i % CLUSTERS;
      cluster[i] = c;
      const ctr = centers[c];
      // Gaussian-ish spread around the centre.
      const g = () => (r() + r() + r() - 1.5) * 0.62;
      home[i * 3] = ctr.x + g();
      home[i * 3 + 1] = ctr.y + g();
      home[i * 3 + 2] = ctr.z + g();
      const th = r() * Math.PI * 2;
      const rad = 6 + r() * 3;
      start[i * 3] = Math.cos(th) * rad;
      start[i * 3 + 1] = (r() - 0.5) * 5;
      start[i * 3 + 2] = Math.sin(th) * rad - 2;
      phase[i] = r() * Math.PI * 2;
    }
    const query = centers[0].clone().add(new THREE.Vector3(0.15, 0.1, 0.2));
    const nearest = Array.from({ length: NODES }, (_, i) => i)
      .map((i) => ({
        i,
        d: query.distanceToSquared(new THREE.Vector3(home[i * 3], home[i * 3 + 1], home[i * 3 + 2])),
      }))
      .sort((a, b) => a.d - b.d)
      .slice(0, TOP_K)
      .map((n) => n.i);
    return { home, start, phase, cluster, query, nearest, hit: new Set(nearest) };
  }, []);

  /** Live per-node positions; begin at home so a motion-off render is complete. */
  const posRef = useRef<Float32Array | null>(null);
  /** Smoothed stage controls. */
  const ctl = useRef({ gather: 1, probe: 0, link: 0, glow: 0 });

  /** Initial line buffer; mutated afterwards through the geometry, not this value. */
  const [lineInit] = useState(() => new Float32Array(TOP_K * 2 * 2 * 3));

  useEffect(() => {
    onReady();
    const move = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [onReady]);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      target.current = readPalette();
      blend.current = 0;
    });
    return () => cancelAnimationFrame(id);
  }, [theme]);

  // Entering the ingest stage restarts the stream-in, so scrolling back up to
  // stage 01 replays it rather than showing an already-settled field.
  useEffect(() => {
    if (stage === 0 && running) ctl.current.gather = 0;
  }, [stage, running]);

  // First paint: every chunk at home with its resting colour.
  useEffect(() => {
    const mesh = nodes.current;
    if (!mesh) return;
    for (let i = 0; i < NODES; i++) {
      dummy.position.set(layout.home[i * 3], layout.home[i * 3 + 1], layout.home[i * 3 + 2]);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, initial.node);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [dummy, layout, initial]);

  useFrame((state, dt) => {
    const d = Math.min(dt, 0.05);
    const P = live.current;

    // ---- palette cross-fade -------------------------------------------------
    if (blend.current < 1) {
      blend.current = Math.min(1, blend.current + d / 0.5);
      const k = 1 - Math.exp(-d / 0.12);
      const t = target.current;
      P.node.lerp(t.node, k);
      P.hit.lerp(t.hit, k);
      const m = (o: THREE.Object3D | null) =>
        (o as THREE.Mesh | null)?.material as (THREE.Material & { color?: THREE.Color }) | undefined;
      m(core.current)?.color?.lerp(t.core, k);
      m(shell.current)?.color?.lerp(t.wire, k);
      m(probe.current)?.color?.lerp(t.hit, k);
      m(ring.current)?.color?.lerp(t.hit, k);
      m(links.current)?.color?.lerp(t.link, k);
      if (ambient.current) ambient.current.intensity += (t.ambient - ambient.current.intensity) * k;
      keyLight.current?.color.lerp(t.lightA, k);
      fill.current?.color.lerp(t.lightB, k);
      if (!running) state.invalidate();
    }

    if (!running) return;
    const t = state.clock.elapsedTime;
    const c = ctl.current;
    const s = Math.max(0, Math.min(3, stage));

    // ---- stage controls, damped toward their targets ------------------------
    c.gather = THREE.MathUtils.damp(c.gather, 1, s === 0 ? 0.9 : 3, d);
    c.probe = THREE.MathUtils.damp(c.probe, s >= 2 ? 1 : 0, 3, d);
    c.link = THREE.MathUtils.damp(c.link, s >= 3 ? 1 : 0, 3.2, d);
    c.glow = THREE.MathUtils.damp(c.glow, s >= 3 ? 1 : s === 2 ? 0.35 : 0, 2.5, d);
    const settle = s >= 1 ? 1 : 0.55; // drift amplitude shrinks once indexed

    // ---- chunks ---------------------------------------------------------------
    const pos = (posRef.current ??= Float32Array.from(layout.home));
    const mesh = nodes.current;
    if (mesh) {
      // Eased gather: chunks arrive staggered by index, like a sync in progress.
      for (let i = 0; i < NODES; i++) {
        const stagger = Math.min(1, Math.max(0, c.gather * 1.6 - (i / NODES) * 0.6));
        const e = 1 - Math.pow(1 - stagger, 3);
        const ph = layout.phase[i];
        const drift = 0.06 / settle;
        const hx = layout.home[i * 3] + Math.sin(t * 0.6 + ph) * drift;
        const hy = layout.home[i * 3 + 1] + Math.cos(t * 0.5 + ph) * drift;
        const hz = layout.home[i * 3 + 2] + Math.sin(t * 0.4 + ph * 2) * drift;
        pos[i * 3] = layout.start[i * 3] + (hx - layout.start[i * 3]) * e;
        pos[i * 3 + 1] = layout.start[i * 3 + 1] + (hy - layout.start[i * 3 + 1]) * e;
        pos[i * 3 + 2] = layout.start[i * 3 + 2] + (hz - layout.start[i * 3 + 2]) * e;

        const isHit = layout.hit.has(i);
        const lit = isHit ? c.probe : 0;
        // Retrieved chunks swell and take the highlight colour; the rest dim a
        // little while a query is live, so the eye goes to the hits.
        const scale = (0.85 + lit * 1.25 + (isHit ? Math.sin(t * 4 + ph) * 0.12 * lit : 0)) * (0.4 + e * 0.6);
        dummy.position.set(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
        dummy.scale.setScalar(scale);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
        scratch.copy(P.node).multiplyScalar(isHit ? 1 : 1 - c.probe * 0.45).lerp(P.hit, lit);
        mesh.setColorAt(i, scratch);
      }
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }

    // ---- query probe: flies in from the front and settles in cluster 0 ------
    const q = layout.query;
    if (probe.current) {
      const p = c.probe;
      probe.current.position.set(q.x + (1 - p) * 2.5, q.y + (1 - p) * 1.8, q.z + (1 - p) * 4);
      probe.current.scale.setScalar(0.001 + p * (1 + Math.sin(t * 5) * 0.08));
    }
    if (ring.current) {
      const p = (t * 0.7) % 1;
      ring.current.position.copy(q);
      ring.current.scale.setScalar((0.2 + p * 1.1) * c.probe);
      (ring.current.material as THREE.MeshBasicMaterial).opacity = (1 - p) * 0.5 * c.probe;
      ring.current.lookAt(state.camera.position);
    }

    // ---- links: probe → hits, then hits → core --------------------------------
    const ln = links.current;
    if (ln) {
      const linePositions = (ln.geometry.attributes.position as THREE.BufferAttribute).array as Float32Array;
      let o = 0;
      const put = (ax: number, ay: number, az: number, bx: number, by: number, bz: number, amt: number) => {
        linePositions[o++] = ax;
        linePositions[o++] = ay;
        linePositions[o++] = az;
        linePositions[o++] = ax + (bx - ax) * amt;
        linePositions[o++] = ay + (by - ay) * amt;
        linePositions[o++] = az + (bz - az) * amt;
      };
      for (const i of layout.nearest) {
        put(q.x, q.y, q.z, pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2], c.probe);
      }
      for (const i of layout.nearest) {
        put(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2], 0, 0, 0, c.link);
      }
      (ln.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      (ln.material as THREE.LineBasicMaterial).opacity = 0.15 + c.probe * 0.55;
    }

    // ---- core: the model, which answers once the passages reach it ----------
    if (core.current) {
      core.current.rotation.y = t * 0.25;
      core.current.rotation.x = t * 0.1;
      core.current.scale.setScalar(1 + c.glow * 0.14 + Math.sin(t * 3) * 0.03 * c.glow);
    }
    if (shell.current) {
      shell.current.rotation.y = -t * 0.15;
      shell.current.rotation.z = t * 0.05;
      shell.current.scale.setScalar(1 + c.glow * 0.25);
    }
    if (fill.current) fill.current.intensity = 10 + c.glow * 16;

    // ---- whole field leans toward the pointer --------------------------------
    const g = group.current;
    if (g) {
      g.rotation.y = THREE.MathUtils.damp(g.rotation.y, t * 0.04 + pointer.current.x * 0.35, 1.6, d);
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0.08 + pointer.current.y * 0.15, 1.6, d);
    }
  });

  const p = initial;

  return (
    <>
      <ambientLight ref={ambient} intensity={p.ambient} />
      <directionalLight ref={keyLight} position={[3, 5, 4]} intensity={2} color={p.lightA.getStyle()} />
      <pointLight ref={fill} position={[0, 0, 2]} intensity={10} color={p.lightB.getStyle()} />

      <group ref={group}>
        <mesh ref={core}>
          <octahedronGeometry args={[0.62, 0]} />
          <meshPhysicalMaterial
            color={p.core.getStyle()}
            roughness={0.06}
            transmission={0.9}
            thickness={1}
            ior={1.45}
            clearcoat={1}
            iridescence={0.6}
            transparent
            opacity={0.92}
            flatShading
          />
        </mesh>
        <mesh ref={shell}>
          <icosahedronGeometry args={[0.98, 1]} />
          <meshBasicMaterial color={p.wire.getStyle()} wireframe transparent opacity={0.18} />
        </mesh>

        <instancedMesh ref={nodes} args={[undefined, undefined, NODES]}>
          <icosahedronGeometry args={[0.05, 1]} />
          <meshBasicMaterial toneMapped={false} />
        </instancedMesh>

        <mesh ref={probe}>
          <sphereGeometry args={[0.09, 20, 20]} />
          <meshBasicMaterial color={p.hit.getStyle()} toneMapped={false} />
        </mesh>
        <mesh ref={ring}>
          <ringGeometry args={[0.92, 1, 64]} />
          <meshBasicMaterial color={p.hit.getStyle()} transparent opacity={0} side={THREE.DoubleSide} />
        </mesh>

        <lineSegments ref={links}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[lineInit, 3]} />
          </bufferGeometry>
          <lineBasicMaterial color={p.link.getStyle()} transparent opacity={0.15} />
        </lineSegments>
      </group>
    </>
  );
}
