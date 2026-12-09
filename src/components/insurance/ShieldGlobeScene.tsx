"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Insurance hero backdrop: "a book of risk, under cover".
 *
 * - A Fibonacci point sphere is the portfolio; it turns slowly.
 * - A faceted icosahedron shell is the cover around it, breathing gently.
 * - Instanced "claims" fly in from outside along curved paths. Most are mint
 *   (fast-track); every fifth is periwinkle (routed to a person).
 * - Each arrival fires an impact ring: one keyframed AnimationClip (scale +
 *   opacity) shared by a small pool of mixers, reused round-robin.
 * - The rig leans toward the pointer with frame-rate-independent damping.
 */
export default function ShieldGlobeScene({ running, onReady }: { running: boolean; onReady: () => void }) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      frameloop={running ? "always" : "demand"}
      camera={{ position: [0, 0, 9], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ position: "absolute", inset: 0 }}
      onCreated={() => requestAnimationFrame(onReady)}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 5]} intensity={1.4} />
      <Rig />
    </Canvas>
  );
}

const MINT = new THREE.Color("#5ef2c2");
const PERI = new THREE.Color("#9aa8ff");
const R = 2.1; // shell radius
const CLAIMS = 18;
const RINGS = 6;

function Rig() {
  const group = useRef<THREE.Group>(null);
  const { pointer, viewport } = useThree();
  // Sit right of the copy on wide screens, centred behind it on narrow ones.
  const x = viewport.width > 9 ? viewport.width * 0.24 : 0;

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    const d = Math.min(dt, 0.05);
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, pointer.x * 0.35, 2.5, d);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -pointer.y * 0.2, 2.5, d);
  });

  return (
    <group ref={group} position={[x, 0, 0]}>
      <Portfolio />
      <Shell />
      <Orbit />
      <Claims />
    </group>
  );
}

function Portfolio() {
  const ref = useRef<THREE.Points>(null);
  const geo = useMemo(() => {
    const n = 900;
    const pos = new Float32Array(n * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      pos.set([Math.cos(t) * r * 1.55, y * 1.55, Math.sin(t) * r * 1.55], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);
  useEffect(() => () => geo.dispose(), [geo]);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += Math.min(dt, 0.05) * 0.12;
  });
  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial color="#cfd6ff" size={0.035} sizeAttenuation transparent opacity={0.85} depthWrite={false} />
    </points>
  );
}

function Shell() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }, dt) => {
    const m = ref.current;
    if (!m) return;
    m.rotation.y -= Math.min(dt, 0.05) * 0.05;
    m.scale.setScalar(1 + Math.sin(clock.elapsedTime * 0.9) * 0.015);
  });
  return (
    <group>
      <mesh ref={ref}>
        <icosahedronGeometry args={[R, 1]} />
        <meshBasicMaterial color="#9aa8ff" wireframe transparent opacity={0.22} depthWrite={false} />
      </mesh>
      {/* A faint glassy body behind the wireframe, so the shell reads as cover. */}
      <mesh>
        <sphereGeometry args={[R * 0.98, 48, 32]} />
        <meshStandardMaterial color="#1a2460" transparent opacity={0.18} roughness={0.2} metalness={0.6} depthWrite={false} />
      </mesh>
    </group>
  );
}

function Orbit() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.z += Math.min(dt, 0.05) * 0.25;
  });
  return (
    <mesh ref={ref} rotation={[Math.PI / 2.4, 0.3, 0]}>
      <torusGeometry args={[R * 1.45, 0.006, 8, 160]} />
      <meshBasicMaterial color="#5ef2c2" transparent opacity={0.5} />
    </mesh>
  );
}

/** Claims travel from a random far point to a point on the shell, then ping. */
function Claims() {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const rings = useRef<(THREE.Mesh | null)[]>([]);
  const mixers = useRef<THREE.AnimationMixer[]>([]);
  const actions = useRef<THREE.AnimationAction[]>([]);
  const next = useRef(0);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const p = useMemo(() => new THREE.Vector3(), []);

  // Per-claim path: start far out, a bent control point, end on the shell.
  const paths = useMemo(() => {
    const rnd = mulberry(7);
    return Array.from({ length: CLAIMS }, (_, i) => {
      const end = new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() * 0.6 + 0.2).normalize().multiplyScalar(R);
      const start = end.clone().normalize().multiplyScalar(7 + rnd() * 2).add(new THREE.Vector3((rnd() - 0.5) * 4, (rnd() - 0.5) * 3, 0));
      const ctrl = start.clone().lerp(end, 0.5).add(new THREE.Vector3((rnd() - 0.5) * 3, (rnd() - 0.5) * 3, 1));
      return {
        curve: new THREE.QuadraticBezierCurve3(start, ctrl, end),
        speed: 0.18 + rnd() * 0.12,
        offset: rnd(),
        flagged: i % 5 === 0,
        last: -1,
      };
    });
  }, []);

  const clip = useMemo(
    () =>
      new THREE.AnimationClip("impact", 1.4, [
        new THREE.VectorKeyframeTrack(".scale", [0, 1.4], [0.2, 0.2, 0.2, 1.6, 1.6, 1.6]),
        new THREE.NumberKeyframeTrack(".material.opacity", [0, 0.15, 1.4], [0, 0.9, 0]),
      ]),
    [],
  );

  useEffect(() => {
    const ms: THREE.AnimationMixer[] = [];
    const as: THREE.AnimationAction[] = [];
    rings.current.forEach((ring) => {
      if (!ring) return;
      const m = new THREE.AnimationMixer(ring);
      const a = m.clipAction(clip);
      a.setLoop(THREE.LoopOnce, 1);
      a.clampWhenFinished = true;
      ms.push(m);
      as.push(a);
    });
    mixers.current = ms;
    actions.current = as;
    return () =>
      ms.forEach((m) => {
        m.stopAllAction();
        m.uncacheRoot(m.getRoot());
      });
  }, [clip]);

  const fire = (at: THREE.Vector3, flagged: boolean) => {
    const i = next.current++ % RINGS;
    const ring = rings.current[i];
    const action = actions.current[i];
    if (!ring || !action) return;
    ring.position.copy(at);
    ring.lookAt(at.clone().multiplyScalar(2)); // face outward from the centre
    (ring.material as THREE.MeshBasicMaterial).color.copy(flagged ? PERI : MINT);
    action.reset().play();
  };

  useFrame(({ clock }, dt) => {
    const d = Math.min(dt, 0.05);
    mixers.current.forEach((m) => m.update(d));
    const m = mesh.current;
    if (!m) return;
    const t = clock.elapsedTime;
    paths.forEach((c, i) => {
      const cycle = t * c.speed + c.offset;
      const u = cycle % 1;
      const lap = Math.floor(cycle);
      // Fly for the first 80% of the cycle, then rest hidden inside the shell.
      const fly = Math.min(u / 0.8, 1);
      c.curve.getPoint(easeIn(fly), p);
      dummy.position.copy(p);
      dummy.scale.setScalar(fly < 1 ? 1 : 0.0001);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
      if (fly >= 1 && c.last !== lap) {
        c.last = lap;
        fire(c.curve.v2, c.flagged);
      }
    });
    m.instanceMatrix.needsUpdate = true;
  });

  useEffect(() => {
    const m = mesh.current;
    if (!m) return;
    paths.forEach((c, i) => m.setColorAt(i, c.flagged ? PERI : MINT));
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [paths]);

  return (
    <group>
      <instancedMesh ref={mesh} args={[undefined, undefined, CLAIMS]}>
        <octahedronGeometry args={[0.07, 0]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
      {Array.from({ length: RINGS }, (_, i) => (
        <mesh
          key={i}
          ref={(el) => {
            rings.current[i] = el;
          }}
        >
          <ringGeometry args={[0.18, 0.22, 40]} />
          <meshBasicMaterial transparent opacity={0} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>
      ))}
    </group>
  );
}

const easeIn = (x: number) => x * x * (3 - 2 * x);

/** Small seeded PRNG, so the claim paths are the same on every visit. */
function mulberry(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
