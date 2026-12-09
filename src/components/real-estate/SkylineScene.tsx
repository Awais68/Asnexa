"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Real estate hero backdrop: "a city, valued live".
 *
 * - A district of city blocks: instanced towers on a street grid, heights from
 *   a seeded random so server and client agree and every visit looks the same.
 * - Procedural rise: each tower grows from the ground with frame-rate
 *   independent damping, delayed by its distance from the centre, so the
 *   skyline builds outward like a development coming up.
 * - A valuation sweep: a ring expands across the district on a loop and every
 *   tower it passes flushes copper, then cools back (the "comparables" read).
 * - Listing pins: three markers hover over chosen towers. One keyframed
 *   AnimationClip (bob + spin) is shared by every pin's mixer, offset in time.
 * - The rig leans toward the pointer, damped.
 */
export default function SkylineScene({ running, onReady }: { running: boolean; onReady: () => void }) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      frameloop={running ? "always" : "demand"}
      camera={{ position: [0, 8, 12], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ position: "absolute", inset: 0 }}
      onCreated={({ camera }) => {
        camera.lookAt(0, 0.6, 0);
        requestAnimationFrame(onReady);
      }}
    >
      <ambientLight intensity={0.65} />
      <directionalLight position={[6, 12, 5]} intensity={1.6} />
      <directionalLight position={[-6, 4, -4]} intensity={0.4} color="#7aa8ff" />
      <Rig />
    </Canvas>
  );
}

const COPPER = new THREE.Color("#ff9e7a");
const GLASS = new THREE.Color("#3a5aa0");
const GLASS_HI = new THREE.Color("#7fd8ff");

/** Mulberry32: a tiny seeded PRNG, so the skyline is identical on every visit. */
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Tower = { x: number; z: number; w: number; d: number; h: number; dist: number; tint: number };

/** Lay out a 5×5 grid of blocks, each holding 2×2 lots, with streets between. */
function buildDistrict(): Tower[] {
  const r = rng(20261209);
  const towers: Tower[] = [];
  const BLOCK = 1.7;
  const STREET = 0.55;
  const N = 5;
  const span = N * BLOCK + (N - 1) * STREET;
  for (let bx = 0; bx < N; bx++) {
    for (let bz = 0; bz < N; bz++) {
      const ox = -span / 2 + bx * (BLOCK + STREET);
      const oz = -span / 2 + bz * (BLOCK + STREET);
      for (let lx = 0; lx < 2; lx++) {
        for (let lz = 0; lz < 2; lz++) {
          if (r() < 0.12) continue; // the odd empty lot: a park or a plot for sale
          const x = ox + BLOCK * (0.25 + lx * 0.5);
          const z = oz + BLOCK * (0.25 + lz * 0.5);
          const dist = Math.hypot(x, z);
          // Taller near the centre, a few landmark towers.
          const core = Math.max(0, 1 - dist / 6.5);
          const h = 0.3 + core * 2.6 * (0.4 + r()) + (r() < 0.06 ? 1.6 : 0);
          const w = BLOCK * (0.3 + r() * 0.12);
          const d = BLOCK * (0.3 + r() * 0.12);
          towers.push({ x, z, w, d, h, dist, tint: r() });
        }
      }
    }
  }
  return towers;
}

function Rig() {
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  const towers = useMemo(() => buildDistrict(), []);

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    const d = Math.min(dt, 0.05);
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, -0.5 + pointer.x * 0.18, 3, d);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, pointer.y * -0.05, 3, d);
  });

  // The three tallest towers carry the listing pins.
  const pinned = useMemo(
    () =>
      towers
        .map((t, i) => ({ t, i }))
        .sort((a, b) => b.t.h - a.t.h)
        .slice(0, 3)
        .map(({ t }) => t),
    [towers],
  );

  return (
    <group ref={group} position={[5.2, -1.7, -2.2]} scale={0.72}>
      <Ground />
      <Towers towers={towers} />
      <Sweep />
      <Pins towers={pinned} />
    </group>
  );
}

function Ground() {
  const grid = useMemo(() => {
    const g = new THREE.GridHelper(16, 32, "#22305e", "#141c3c");
    const m = g.material as THREE.Material;
    m.transparent = true;
    m.opacity = 0.5;
    return g;
  }, []);
  useEffect(
    () => () => {
      grid.geometry.dispose();
      (grid.material as THREE.Material).dispose();
    },
    [grid],
  );
  return <primitive object={grid} position={[0, -0.01, 0]} />;
}

/** Sweep period in seconds; the ring and the tower highlight share it. */
const SWEEP = 5.5;
const SWEEP_MAX = 8.5;

function Towers({ towers }: { towers: Tower[] }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const tmp = useMemo(() => new THREE.Color(), []);
  const rise = useRef<number[]>(towers.map(() => 0));
  const start = useRef<number | null>(null);

  useFrame(({ clock }, dt) => {
    const m = mesh.current;
    if (!m) return;
    const d = Math.min(dt, 0.05);
    const t = clock.elapsedTime;
    if (start.current === null) start.current = t;
    const since = t - start.current;
    const sweepR = ((t % SWEEP) / SWEEP) * SWEEP_MAX;

    towers.forEach((tw, i) => {
      // Grow outward from the centre: each tower waits its turn, then damps up.
      const target = since > tw.dist * 0.18 ? 1 : 0;
      rise.current[i] = THREE.MathUtils.damp(rise.current[i], target, 2.6, d);
      const h = Math.max(0.001, tw.h * rise.current[i]);
      dummy.position.set(tw.x, h / 2, tw.z);
      dummy.scale.set(tw.w, h, tw.d);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);

      // Copper where the valuation ring is passing, cooling behind it.
      const behind = sweepR - tw.dist;
      const glow = behind >= 0 && behind < 1.4 ? 1 - behind / 1.4 : 0;
      tmp.copy(GLASS).lerp(GLASS_HI, tw.tint * 0.45).lerp(COPPER, glow);
      m.setColorAt(i, tmp);
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, towers.length]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial roughness={0.25} metalness={0.55} emissive="#0b1a3a" emissiveIntensity={0.7} />
    </instancedMesh>
  );
}

function Sweep() {
  const ring = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    const r = ring.current;
    if (!r) return;
    const p = (clock.elapsedTime % SWEEP) / SWEEP;
    const s = Math.max(0.01, p * SWEEP_MAX);
    r.scale.set(s, s, s);
    (r.material as THREE.MeshBasicMaterial).opacity = 0.55 * (1 - p);
  });
  return (
    <mesh ref={ring} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
      <ringGeometry args={[0.96, 1, 96]} />
      <meshBasicMaterial color="#ff9e7a" transparent opacity={0} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
    </mesh>
  );
}

function Pins({ towers }: { towers: Tower[] }) {
  const pins = useRef<(THREE.Group | null)[]>([]);
  const mixers = useRef<THREE.AnimationMixer[]>([]);

  // One clip for every pin: a gentle bob on the group's local y and a full turn.
  const clip = useMemo(
    () =>
      new THREE.AnimationClip("hover", 3, [
        new THREE.NumberKeyframeTrack(".position[y]", [0, 1.5, 3], [0, 0.22, 0]).setInterpolation(THREE.InterpolateSmooth),
        new THREE.NumberKeyframeTrack(".rotation[y]", [0, 3], [0, Math.PI * 2]),
      ]),
    [],
  );

  useEffect(() => {
    const list: THREE.AnimationMixer[] = [];
    pins.current.forEach((pin, i) => {
      if (!pin) return;
      const mixer = new THREE.AnimationMixer(pin);
      const action = mixer.clipAction(clip);
      action.time = i * 1; // staggered so the pins never move in step
      action.play();
      list.push(mixer);
    });
    mixers.current = list;
    return () =>
      list.forEach((m) => {
        m.stopAllAction();
        m.uncacheRoot(m.getRoot());
      });
  }, [clip]);

  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05);
    mixers.current.forEach((m) => m.update(d));
  });

  return (
    <group>
      {towers.map((tw, i) => (
        // Outer group places the pin above its tower; the inner group is what
        // the clip animates, so the bob is relative to that spot.
        <group key={i} position={[tw.x, tw.h + 0.55, tw.z]}>
          <group
            ref={(el) => {
              pins.current[i] = el;
            }}
          >
            {/* A little house: glass body, copper roof (a 4-sided cone turned 45°). */}
            <mesh position={[0, 0.12, 0]}>
              <boxGeometry args={[0.3, 0.24, 0.3]} />
              <meshStandardMaterial color="#e9f3ff" emissive="#7fd8ff" emissiveIntensity={0.35} metalness={0.1} roughness={0.3} />
            </mesh>
            <mesh position={[0, 0.36, 0]} rotation={[0, Math.PI / 4, 0]}>
              <coneGeometry args={[0.27, 0.24, 4]} />
              <meshStandardMaterial color="#ff9e7a" emissive="#7a2e12" emissiveIntensity={0.9} metalness={0.2} roughness={0.35} />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
}
