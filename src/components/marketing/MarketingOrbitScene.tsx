"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Marketing hero backdrop: an "audience orbit".
 *
 * - A spiral funnel of audience particles (one Points cloud) drifts inward and
 *   down toward the brand core, then respawns at the rim: the funnel, live.
 * - Three tilted orbit rings carry channel nodes (email, social, search...)
 *   on instanced meshes; each node fires a pulse along a beam to the core.
 * - The core breathes on a keyframed AnimationClip (scale + emissive) played by
 *   an AnimationMixer, with two ping rings half a cycle apart.
 * - The rig leans toward the pointer with frame-rate-independent damping.
 *
 * Solid colours, additive blending over the dark hero scrim.
 */
export default function MarketingOrbitScene({ running, onReady }: { running: boolean; onReady: () => void }) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      frameloop={running ? "always" : "demand"}
      camera={{ position: [0, 1.6, 12], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ position: "absolute", inset: 0 }}
      onCreated={() => requestAnimationFrame(onReady)}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[0, 0, 0]} intensity={18} distance={10} color="#ff5fa2" />
      <directionalLight position={[3, 6, 5]} intensity={1.2} />
      <Rig />
    </Canvas>
  );
}

const PINK = "#ff5fa2";
const CYAN = "#3fe0ff";
const VIOLET = "#8b6bff";

function Rig() {
  const group = useRef<THREE.Group>(null);
  const { pointer, viewport } = useThree();
  // Sit right of the copy on wide screens, centred and smaller on narrow ones.
  const wide = viewport.width > 12;

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    const d = Math.min(dt, 0.05);
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, pointer.x * 0.35, 2.5, d);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0.18 - pointer.y * 0.15, 2.5, d);
  });

  return (
    <group ref={group} position={wide ? [5.6, -0.9, -1.5] : [0, 0.4, -2]} scale={wide ? 0.95 : 0.8}>
      <Funnel />
      <Orbits />
      <Core />
    </group>
  );
}

const COUNT = 1400;

function Funnel() {
  const points = useRef<THREE.Points>(null);
  const seeds = useMemo(
    () =>
      Array.from({ length: COUNT }, (_, i) => ({
        a: (i * 2.39996) % (Math.PI * 2), // golden-angle spread
        t: (i * 0.6180339) % 1, // life position 0..1
        speed: 0.05 + ((i * 7919) % 100) / 2200,
        jitter: (((i * 104729) % 100) / 100 - 0.5) * 0.35,
      })),
    [],
  );
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(COUNT * 3), 3));
    const col = new Float32Array(COUNT * 3);
    const palette = [new THREE.Color(PINK), new THREE.Color(CYAN), new THREE.Color(VIOLET)];
    for (let i = 0; i < COUNT; i++) palette[i % 3].toArray(col, i * 3);
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return g;
  }, []);
  useEffect(() => () => geo.dispose(), [geo]);

  useFrame(({ clock }) => {
    const pts = points.current;
    if (!pts) return;
    // Read the geometry through the ref: it is mutated every frame.
    const pos = pts.geometry.attributes.position as THREE.BufferAttribute;
    const arr = pos.array as Float32Array;
    const time = clock.elapsedTime;
    for (let i = 0; i < COUNT; i++) {
      const s = seeds[i];
      const life = (s.t + time * s.speed) % 1; // 0 = rim, 1 = core
      const r = 0.35 + (1 - life) * (1 - life) * 4.6 + s.jitter;
      const ang = s.a + life * 7.5 + time * 0.15;
      arr[i * 3] = Math.cos(ang) * r;
      arr[i * 3 + 1] = 2.6 - life * 2.6 + Math.sin(ang * 2 + time) * 0.08;
      arr[i * 3 + 2] = Math.sin(ang) * r;
    }
    pos.needsUpdate = true;
    pts.rotation.y = time * 0.04;
  });

  return (
    <points ref={points} geometry={geo} position={[0, -1.3, 0]}>
      <pointsMaterial size={0.05} vertexColors transparent opacity={0.85} blending={THREE.AdditiveBlending} depthWrite={false} sizeAttenuation />
    </points>
  );
}

const RINGS = [
  { radius: 2.4, tilt: [1.25, 0, 0.2], speed: 0.32, nodes: 3, color: PINK },
  { radius: 3.3, tilt: [1.05, 0.4, -0.35], speed: -0.22, nodes: 4, color: CYAN },
  { radius: 4.1, tilt: [1.4, -0.3, 0.5], speed: 0.16, nodes: 5, color: VIOLET },
] as const;

function Orbits() {
  const ringLines = useMemo(
    () =>
      RINGS.map((r) => {
        const curve = new THREE.EllipseCurve(0, 0, r.radius, r.radius, 0, Math.PI * 2);
        const pts = curve.getPoints(128).map((p) => new THREE.Vector3(p.x, p.y, 0));
        return new THREE.LineLoop(
          new THREE.BufferGeometry().setFromPoints(pts),
          new THREE.LineBasicMaterial({ color: r.color, transparent: true, opacity: 0.22 }),
        );
      }),
    [],
  );
  useEffect(
    () => () =>
      ringLines.forEach((l) => {
        l.geometry.dispose();
        (l.material as THREE.Material).dispose();
      }),
    [ringLines],
  );

  return (
    <group>
      {RINGS.map((r, i) => (
        <group key={i} rotation={r.tilt as unknown as THREE.Euler}>
          <primitive object={ringLines[i]} />
          <RingNodes radius={r.radius} count={r.nodes} speed={r.speed} color={r.color} />
        </group>
      ))}
    </group>
  );
}

/** Channel nodes on one ring, each sending a pulse down a beam to the core. */
function RingNodes({ radius, count, speed, color }: { radius: number; count: number; speed: number; color: string }) {
  const nodes = useRef<THREE.InstancedMesh>(null);
  const pulses = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const n = nodes.current;
    const p = pulses.current;
    if (!n || !p) return;
    for (let k = 0; k < count; k++) {
      const ang = (k / count) * Math.PI * 2 + t * speed;
      const x = Math.cos(ang) * radius;
      const y = Math.sin(ang) * radius;
      dummy.position.set(x, y, 0);
      dummy.scale.setScalar(1 + Math.sin(t * 2 + k) * 0.15);
      dummy.updateMatrix();
      n.setMatrixAt(k, dummy.matrix);
      // Pulse travels node → core once per 2.2s, staggered per node.
      const u = (t / 2.2 + k / count) % 1;
      dummy.position.set(x * (1 - u), y * (1 - u), 0);
      dummy.scale.setScalar(0.4 + Math.sin(u * Math.PI) * 0.9);
      dummy.updateMatrix();
      p.setMatrixAt(k, dummy.matrix);
    }
    n.instanceMatrix.needsUpdate = true;
    p.instanceMatrix.needsUpdate = true;
  });

  return (
    <>
      <instancedMesh ref={nodes} args={[undefined, undefined, count]}>
        <octahedronGeometry args={[0.16, 0]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} roughness={0.3} metalness={0.2} />
      </instancedMesh>
      <instancedMesh ref={pulses} args={[undefined, undefined, count]}>
        <sphereGeometry args={[0.06, 10, 10]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.9} blending={THREE.AdditiveBlending} depthWrite={false} />
      </instancedMesh>
    </>
  );
}

function Core() {
  const core = useRef<THREE.Mesh>(null);
  const shell = useRef<THREE.Mesh>(null);
  const pingA = useRef<THREE.Mesh>(null);
  const pingB = useRef<THREE.Mesh>(null);
  const mixers = useRef<THREE.AnimationMixer[]>([]);

  useEffect(() => {
    const list: THREE.AnimationMixer[] = [];
    // Heartbeat: a double-thump scale curve on the core.
    const beat = new THREE.AnimationClip("beat", 1.8, [
      new THREE.VectorKeyframeTrack(
        ".scale",
        [0, 0.15, 0.3, 0.45, 1.8],
        [1, 1, 1, 1.18, 1.18, 1.18, 1.02, 1.02, 1.02, 1.1, 1.1, 1.1, 1, 1, 1],
      ),
      new THREE.NumberKeyframeTrack(".material.emissiveIntensity", [0, 0.15, 0.45, 1.8], [0.6, 1.6, 1.1, 0.6]),
    ]);
    const ping = new THREE.AnimationClip("ping", 2.6, [
      new THREE.VectorKeyframeTrack(".scale", [0, 2.6], [0.5, 0.5, 0.5, 3.4, 3.4, 3.4]),
      new THREE.NumberKeyframeTrack(".material.opacity", [0, 0.25, 2.6], [0, 0.6, 0]),
    ]);
    if (core.current) {
      const mx = new THREE.AnimationMixer(core.current);
      mx.clipAction(beat).play();
      list.push(mx);
    }
    [pingA.current, pingB.current].forEach((ring, i) => {
      if (!ring) return;
      const mx = new THREE.AnimationMixer(ring);
      const a = mx.clipAction(ping);
      a.time = i * 1.3;
      a.play();
      list.push(mx);
    });
    mixers.current = list;
    return () =>
      list.forEach((mx) => {
        mx.stopAllAction();
        mx.uncacheRoot(mx.getRoot());
      });
  }, []);

  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05);
    mixers.current.forEach((mx) => mx.update(d));
    if (shell.current) {
      shell.current.rotation.y += d * 0.4;
      shell.current.rotation.z += d * 0.15;
    }
  });

  return (
    <group>
      <mesh ref={core}>
        <sphereGeometry args={[0.42, 32, 32]} />
        <meshStandardMaterial color={PINK} emissive={PINK} emissiveIntensity={0.6} roughness={0.25} />
      </mesh>
      <mesh ref={shell}>
        <icosahedronGeometry args={[0.78, 1]} />
        <meshBasicMaterial color={CYAN} wireframe transparent opacity={0.35} />
      </mesh>
      <mesh ref={pingA} rotation={[Math.PI / 2.3, 0, 0]}>
        <ringGeometry args={[0.6, 0.64, 64]} />
        <meshBasicMaterial color={PINK} transparent opacity={0} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh ref={pingB} rotation={[Math.PI / 2.3, 0, 0]}>
        <ringGeometry args={[0.6, 0.64, 64]} />
        <meshBasicMaterial color={PINK} transparent opacity={0} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}
