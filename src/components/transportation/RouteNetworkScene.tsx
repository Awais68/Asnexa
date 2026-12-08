"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Transportation hero backdrop: a "network that never stops".
 *
 * - Five hubs on a tilted ground plane, joined by curved lanes (CatmullRom).
 * - Instanced vehicles run each lane, oriented along the curve's tangent, so
 *   every truck faces the way it is driving. Speeds differ per lane.
 * - Each hub sends a ring ping on a loop: one keyframed AnimationClip (scale +
 *   opacity) shared by every hub's mixer, each action offset in time.
 * - One lane is the "exception" lane: its vehicles turn amber near the middle,
 *   echoing the hero chips (a delay flagged to dispatch).
 * - The rig leans toward the pointer with frame-rate-independent damping.
 */
export default function RouteNetworkScene({ running, onReady }: { running: boolean; onReady: () => void }) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      frameloop={running ? "always" : "demand"}
      camera={{ position: [0, 7.5, 11], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ position: "absolute", inset: 0 }}
      onCreated={({ camera }) => {
        camera.lookAt(0, 0, 0);
        requestAnimationFrame(onReady);
      }}
    >
      <ambientLight intensity={0.8} />
      <directionalLight position={[5, 10, 4]} intensity={1.5} />
      <Rig />
    </Canvas>
  );
}

const CYAN = new THREE.Color("#3fe0ff");
const AMBER = new THREE.Color("#ffb547");
const WHITE = new THREE.Color("#e9fbff");

const HUBS: [number, number, number][] = [
  [-5.2, 0, -1.4],
  [-1.6, 0, 1.9],
  [1.4, 0, -2.2],
  [4.6, 0, 0.9],
  [0.6, 0, 3.6],
];

/** Lanes as hub index pairs plus a bend for the control point. */
const LANES: { a: number; b: number; bend: number; speed: number; count: number; alert?: boolean }[] = [
  { a: 0, b: 1, bend: 0.9, speed: 0.07, count: 6 },
  { a: 1, b: 2, bend: -1.1, speed: 0.055, count: 7, alert: true },
  { a: 2, b: 3, bend: 0.8, speed: 0.065, count: 6 },
  { a: 1, b: 4, bend: 0.6, speed: 0.08, count: 5 },
  { a: 4, b: 3, bend: -0.9, speed: 0.06, count: 6 },
  { a: 0, b: 2, bend: -1.4, speed: 0.045, count: 6 },
];

function Rig() {
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    const d = Math.min(dt, 0.05);
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, -0.28 + pointer.x * 0.16, 3, d);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, pointer.y * -0.05, 3, d);
  });

  const curves = useMemo(
    () =>
      LANES.map(({ a, b, bend }) => {
        const A = new THREE.Vector3(...HUBS[a]);
        const B = new THREE.Vector3(...HUBS[b]);
        const mid = A.clone().lerp(B, 0.5);
        const dir = B.clone().sub(A).normalize();
        const side = new THREE.Vector3(-dir.z, 0, dir.x).multiplyScalar(bend);
        return new THREE.CatmullRomCurve3([A, mid.clone().add(side).setY(0.02), B]);
      }),
    [],
  );

  return (
    <group ref={group} position={[3.4, -1.4, -1]} scale={0.95}>
      <Ground />
      <Lanes curves={curves} />
      <Vehicles curves={curves} />
      <Hubs />
    </group>
  );
}

function Ground() {
  const grid = useMemo(() => {
    const g = new THREE.GridHelper(18, 36, "#1d2c5c", "#131d40");
    const m = g.material as THREE.Material;
    m.transparent = true;
    m.opacity = 0.55;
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

function Lanes({ curves }: { curves: THREE.CatmullRomCurve3[] }) {
  // THREE.Line primitives: JSX <line> would clash with SVG's element.
  const lines = useMemo(
    () =>
      curves.map(
        (c, i) =>
          new THREE.Line(
            new THREE.BufferGeometry().setFromPoints(c.getPoints(64)),
            new THREE.LineBasicMaterial({ color: LANES[i].alert ? "#ffb547" : "#3fe0ff", transparent: true, opacity: 0.32 }),
          ),
      ),
    [curves],
  );
  useEffect(
    () => () =>
      lines.forEach((l) => {
        l.geometry.dispose();
        (l.material as THREE.Material).dispose();
      }),
    [lines],
  );
  return (
    <group>
      {lines.map((l, i) => (
        <primitive key={i} object={l} />
      ))}
    </group>
  );
}

function Vehicles({ curves }: { curves: THREE.CatmullRomCurve3[] }) {
  const total = LANES.reduce((n, l) => n + l.count, 0);
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const p = useMemo(() => new THREE.Vector3(), []);
  const tan = useMemo(() => new THREE.Vector3(), []);
  const tmp = useMemo(() => new THREE.Color(), []);

  useFrame(({ clock }) => {
    const m = mesh.current;
    if (!m) return;
    const t = clock.elapsedTime;
    let i = 0;
    LANES.forEach((lane, li) => {
      const curve = curves[li];
      for (let k = 0; k < lane.count; k++, i++) {
        // Half the vehicles drive back the other way, offset to their own side.
        const back = k % 2 === 1;
        const raw = (k / lane.count + t * lane.speed) % 1;
        const u = back ? 1 - raw : raw;
        curve.getPointAt(u, p);
        curve.getTangentAt(u, tan);
        if (back) tan.negate();
        const off = 0.09;
        dummy.position.set(p.x - tan.z * off, 0.08, p.z + tan.x * off);
        dummy.lookAt(dummy.position.x + tan.x, 0.08, dummy.position.z + tan.z);
        dummy.updateMatrix();
        m.setMatrixAt(i, dummy.matrix);
        const near = lane.alert ? 1 - Math.min(1, Math.abs(u - 0.5) * 4) : 0;
        m.setColorAt(i, tmp.copy(lane.alert ? CYAN : WHITE).lerp(AMBER, near));
      }
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, total]}>
      {/* lookAt points +z forward, so the box is long on z: a tractor-trailer. */}
      <boxGeometry args={[0.13, 0.12, 0.34]} />
      <meshStandardMaterial roughness={0.4} metalness={0.3} emissive="#0a3a48" emissiveIntensity={0.6} />
    </instancedMesh>
  );
}

function Hubs() {
  const rings = useRef<(THREE.Mesh | null)[]>([]);

  const clip = useMemo(
    () =>
      new THREE.AnimationClip("ping", 2.8, [
        new THREE.VectorKeyframeTrack(".scale", [0, 2.8], [0.3, 0.3, 0.3, 2.4, 2.4, 2.4]),
        new THREE.NumberKeyframeTrack(".material.opacity", [0, 0.35, 2.8], [0, 0.75, 0]),
      ]),
    [],
  );
  const mixers = useRef<THREE.AnimationMixer[]>([]);

  useEffect(() => {
    const list: THREE.AnimationMixer[] = [];
    rings.current.forEach((ring, i) => {
      if (!ring) return;
      const mixer = new THREE.AnimationMixer(ring);
      const action = mixer.clipAction(clip);
      action.time = (i * 0.56) % clip.duration; // staggered, so the network pulses in turn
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
      {HUBS.map((h, i) => (
        <group key={i} position={h}>
          <mesh position={[0, 0.16, 0]}>
            <cylinderGeometry args={[0.2, 0.26, 0.32, 6]} />
            <meshStandardMaterial color={i === 1 ? "#ffb547" : "#3fe0ff"} emissive={i === 1 ? "#6b3d00" : "#0a7490"} emissiveIntensity={0.9} />
          </mesh>
          <mesh
            ref={(el) => {
              rings.current[i] = el;
            }}
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, 0.02, 0]}
          >
            <ringGeometry args={[0.42, 0.48, 48]} />
            <meshBasicMaterial
              color={i === 1 ? "#ffb547" : "#3fe0ff"}
              transparent
              opacity={0}
              side={THREE.DoubleSide}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
