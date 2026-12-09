"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Healthcare hero backdrop: "a living record".
 *
 * - A DNA double helix: two instanced strands of nucleotides joined by
 *   instanced rungs. Matrices are built once; the whole helix turns slowly.
 * - A scan ring sweeps up and down the helix. Each base pair brightens as the
 *   ring passes (per-instance colour, eased with a Gaussian falloff), and one
 *   region reads rose, echoing the hero's "risk routed to a nurse" chip.
 * - The ring emits a pulse on a loop: one keyframed AnimationClip (scale +
 *   opacity) played by an AnimationMixer, the ECG "beat" of the scene.
 * - Fine particles drift upward through the volume like a sample in solution.
 * - The rig leans toward the pointer with frame-rate-independent damping.
 */
export default function VitalsScene({ running, onReady }: { running: boolean; onReady: () => void }) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      frameloop={running ? "always" : "demand"}
      camera={{ position: [0, 0, 11], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ position: "absolute", inset: 0 }}
      onCreated={() => requestAnimationFrame(onReady)}
    >
      <ambientLight intensity={0.7} />
      <pointLight position={[4, 3, 6]} intensity={40} color="#bff6ff" />
      <pointLight position={[-5, -3, 2]} intensity={18} color="#7354f5" />
      <Rig />
    </Canvas>
  );
}

const PAIRS = 46;
const HEIGHT = 9.2;
const RADIUS = 1.15;
const TURNS = 2.6;

const CYAN = new THREE.Color("#3fe0ff");
const MINT = new THREE.Color("#4fe3c1");
const VIOLET = new THREE.Color("#7354f5");
const ROSE = new THREE.Color("#ff6b8b");
const WHITE = new THREE.Color("#f2feff");

/** Base-pair heights and angles, shared by strands, rungs and the scan. */
function pairAt(i: number) {
  const u = i / (PAIRS - 1);
  return { y: (u - 0.5) * HEIGHT, a: u * TURNS * Math.PI * 2 };
}

function Rig() {
  const group = useRef<THREE.Group>(null);
  const helix = useRef<THREE.Group>(null);
  const scan = useRef(0);
  const { pointer, viewport } = useThree();
  // Sit right of the copy on wide screens, centred behind it on narrow ones.
  const x = viewport.width > 9 ? viewport.width * 0.26 : 0;

  useFrame(({ clock }, dt) => {
    const d = Math.min(dt, 0.05);
    const t = clock.elapsedTime;
    if (helix.current) helix.current.rotation.y += d * 0.32;
    const g = group.current;
    if (g) {
      g.rotation.z = THREE.MathUtils.damp(g.rotation.z, -0.32 + pointer.x * 0.08, 3, d);
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0.12 + pointer.y * -0.1, 3, d);
    }
    // Ease the scan between the helix ends: a slow sine, never a hard turn.
    scan.current = Math.sin(t * 0.45) * (HEIGHT / 2 - 0.4);
  });

  return (
    <group ref={group} position={[x, -0.2, 0]} scale={0.78}>
      <group ref={helix}>
        <Strands scan={scan} />
        <Rungs />
      </group>
      <ScanRing scan={scan} />
      <Particles />
    </group>
  );
}

function Strands({ scan }: { scan: RefObject<number> }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const tmp = useMemo(() => new THREE.Color(), []);

  // Static layout: two nucleotides per pair, opposite each other.
  useEffect(() => {
    const m = mesh.current;
    if (!m) return;
    const o = new THREE.Object3D();
    for (let i = 0; i < PAIRS; i++) {
      const { y, a } = pairAt(i);
      for (let s = 0; s < 2; s++) {
        const ang = a + s * Math.PI;
        o.position.set(Math.cos(ang) * RADIUS, y, Math.sin(ang) * RADIUS);
        o.scale.setScalar(s ? 0.9 : 1);
        o.updateMatrix();
        m.setMatrixAt(i * 2 + s, o.matrix);
      }
    }
    m.instanceMatrix.needsUpdate = true;
  }, []);

  useFrame(() => {
    const m = mesh.current;
    if (!m) return;
    for (let i = 0; i < PAIRS; i++) {
      const { y } = pairAt(i);
      const near = Math.exp(-((y - scan.current) ** 2) / 0.35);
      const alert = i > 27 && i < 33; // the flagged region
      for (let s = 0; s < 2; s++) {
        tmp.copy(s ? MINT : CYAN).lerp(VIOLET, 0.25 * Math.abs(Math.sin(i * 0.4)));
        tmp.lerp(alert ? ROSE : WHITE, near * (alert ? 1 : 0.85));
        m.setColorAt(i * 2 + s, tmp);
      }
    }
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, PAIRS * 2]}>
      <sphereGeometry args={[0.12, 18, 18]} />
      <meshStandardMaterial roughness={0.25} metalness={0.2} emissive="#0a5a6b" emissiveIntensity={0.55} />
    </instancedMesh>
  );
}

function Rungs() {
  const mesh = useRef<THREE.InstancedMesh>(null);

  useEffect(() => {
    const m = mesh.current;
    if (!m) return;
    const o = new THREE.Object3D();
    const up = new THREE.Vector3(0, 1, 0);
    const a3 = new THREE.Vector3();
    const b3 = new THREE.Vector3();
    for (let i = 0; i < PAIRS; i++) {
      const { y, a } = pairAt(i);
      a3.set(Math.cos(a) * RADIUS, y, Math.sin(a) * RADIUS);
      b3.set(Math.cos(a + Math.PI) * RADIUS, y, Math.sin(a + Math.PI) * RADIUS);
      const dir = b3.clone().sub(a3);
      o.position.copy(a3).addScaledVector(dir, 0.5);
      o.quaternion.setFromUnitVectors(up, dir.clone().normalize());
      o.scale.set(1, dir.length() * 0.82, 1);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
  }, []);

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, PAIRS]}>
      <cylinderGeometry args={[0.022, 0.022, 1, 6]} />
      <meshBasicMaterial color="#8fe9ff" transparent opacity={0.32} depthWrite={false} />
    </instancedMesh>
  );
}

function ScanRing({ scan }: { scan: RefObject<number> }) {
  const holder = useRef<THREE.Group>(null);
  const pulse = useRef<THREE.Mesh>(null);
  const mixer = useRef<THREE.AnimationMixer | null>(null);

  // One heartbeat: a fast double flash, like the QRS spike, then rest.
  const clip = useMemo(
    () =>
      new THREE.AnimationClip("beat", 1.6, [
        new THREE.VectorKeyframeTrack(".scale", [0, 1.1, 1.6], [1, 1, 1, 2.1, 2.1, 2.1, 2.1, 2.1, 2.1]),
        new THREE.NumberKeyframeTrack(".material.opacity", [0, 0.12, 0.22, 0.32, 1.1, 1.6], [0, 0.8, 0.25, 0.65, 0, 0]),
      ]),
    [],
  );

  useEffect(() => {
    if (!pulse.current) return;
    const m = new THREE.AnimationMixer(pulse.current);
    m.clipAction(clip).play();
    mixer.current = m;
    return () => {
      m.stopAllAction();
      m.uncacheRoot(m.getRoot());
    };
  }, [clip]);

  useFrame((_, dt) => {
    mixer.current?.update(Math.min(dt, 0.05));
    if (holder.current) holder.current.position.y = scan.current;
  });

  return (
    <group ref={holder}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[RADIUS + 0.38, RADIUS + 0.44, 72]} />
        <meshBasicMaterial color="#bff6ff" transparent opacity={0.75} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh ref={pulse} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[RADIUS + 0.3, RADIUS + 0.36, 72]} />
        <meshBasicMaterial color="#4fe3c1" transparent opacity={0} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

/** Seeded PRNG (mulberry32): the same particle field on every render. */
function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function Particles() {
  const COUNT = 240;
  const points = useRef<THREE.Points>(null);
  const { geometry, speed } = useMemo(() => {
    const pos = new Float32Array(COUNT * 3);
    const spd = new Float32Array(COUNT);
    const rand = rng(7);
    for (let i = 0; i < COUNT; i++) {
      const r = 1.6 + rand() * 2.6;
      const a = rand() * Math.PI * 2;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = (rand() - 0.5) * HEIGHT * 1.2;
      pos[i * 3 + 2] = Math.sin(a) * r;
      spd[i] = 0.12 + rand() * 0.3;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return { geometry: g, speed: spd };
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05);
    const attr = geometry.getAttribute("position") as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    const top = (HEIGHT * 1.2) / 2;
    for (let i = 0; i < COUNT; i++) {
      let y = arr[i * 3 + 1] + speed[i] * d;
      if (y > top) y = -top;
      arr[i * 3 + 1] = y;
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial color="#9ff3ff" size={0.045} sizeAttenuation transparent opacity={0.6} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}
