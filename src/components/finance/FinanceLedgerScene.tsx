"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Finance hero backdrop: a "living ledger".
 *
 * - A field of instanced bars (a 3D bar chart) whose heights breathe on two
 *   offset sine waves, so the data looks like it is being recomputed.
 * - Transaction particles flow along three curved rails into a central
 *   "decision" node, then out the other side.
 * - The node sends a ring ping on a loop: a keyframed AnimationClip (scale +
 *   opacity) on an AnimationMixer, with a second action offset by half a cycle.
 * - The whole rig leans toward the pointer with frame-rate-independent damping.
 *
 * Solid colours only (no colour ramps), additive blending over the photo scrim.
 */
export default function FinanceLedgerScene({ running, onReady }: { running: boolean; onReady: () => void }) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      frameloop={running ? "always" : "demand"}
      camera={{ position: [0, 3.2, 11], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ position: "absolute", inset: 0 }}
      onCreated={() => requestAnimationFrame(onReady)}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 8, 6]} intensity={1.6} color="#ffffff" />
      <pointLight position={[0, 1.5, 0]} intensity={14} distance={9} color="#3fe0ff" />
      <Rig />
    </Canvas>
  );
}

const COLS = 22;
const ROWS = 9;
const GAP = 0.42;
const CYAN = new THREE.Color("#3fe0ff");
const VIOLET = new THREE.Color("#7c5cff");
const DIM = new THREE.Color("#1b2854");

function Rig() {
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    const d = Math.min(dt, 0.05);
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, -0.35 + pointer.x * 0.18, 3, d);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, pointer.y * -0.06, 3, d);
  });

  return (
    <group ref={group} position={[4.6, -2, -1]} scale={0.82}>
      <Bars />
      <Flows />
      <DecisionNode />
    </group>
  );
}

function Bars() {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const seeds = useMemo(
    () => Array.from({ length: COLS * ROWS }, (_, i) => ({ phase: (i * 0.618) % (Math.PI * 2), amp: 0.4 + ((i * 7919) % 100) / 120 })),
    [],
  );

  useEffect(() => {
    const m = mesh.current;
    if (!m) return;
    // One solid colour per bar: the front rows read as live data, the back as context.
    for (let i = 0; i < COLS * ROWS; i++) {
      const row = Math.floor(i / COLS);
      const c = row < 2 ? CYAN : row < 4 ? VIOLET : DIM;
      m.setColorAt(i, c);
    }
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, []);

  useFrame(({ clock }) => {
    const m = mesh.current;
    if (!m) return;
    const t = clock.elapsedTime;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const i = r * COLS + c;
        const s = seeds[i];
        const wave = Math.sin(t * 0.9 + c * 0.35 + s.phase) * 0.5 + Math.sin(t * 0.43 + r * 0.6) * 0.35;
        const h = 0.18 + Math.max(0, (wave + 0.9) * s.amp);
        dummy.position.set((c - COLS / 2) * GAP, h / 2, (r - ROWS / 2) * GAP - 1.2);
        dummy.scale.set(1, h, 1);
        dummy.updateMatrix();
        m.setMatrixAt(i, dummy.matrix);
      }
    }
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, COLS * ROWS]}>
      <boxGeometry args={[0.24, 1, 0.24]} />
      <meshStandardMaterial roughness={0.35} metalness={0.4} transparent opacity={0.82} />
    </instancedMesh>
  );
}

const PER_RAIL = 26;

function Flows() {
  const rails = useMemo(() => {
    const make = (pts: [number, number, number][]) => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
    return [
      make([[-6, 2.6, 2], [-3, 2.2, 1], [0, 1.6, 0], [3, 2.4, -1], [6, 3, -2]]),
      make([[-6, 0.9, 3], [-3, 1.3, 1.6], [0, 1.6, 0], [3, 1.1, -1.5], [6, 0.8, -3]]),
      make([[-5.5, 3.6, -1], [-2.5, 2.6, -0.4], [0, 1.6, 0], [2.5, 2.9, 1], [5.5, 3.8, 1.6]]),
    ];
  }, []);

  // Continuous polylines (THREE.Line), built once; JSX <line> would clash with SVG's.
  const lines = useMemo(
    () =>
      rails.map(
        (r, i) =>
          new THREE.Line(
            new THREE.BufferGeometry().setFromPoints(r.getPoints(80)),
            new THREE.LineBasicMaterial({ color: i === 1 ? "#7c5cff" : "#3fe0ff", transparent: true, opacity: 0.22 }),
          ),
      ),
    [rails],
  );
  const dots = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const p = useMemo(() => new THREE.Vector3(), []);

  useEffect(
    () => () =>
      lines.forEach((l) => {
        l.geometry.dispose();
        (l.material as THREE.Material).dispose();
      }),
    [lines],
  );

  useFrame(({ clock }) => {
    const m = dots.current;
    if (!m) return;
    const t = clock.elapsedTime;
    rails.forEach((rail, ri) => {
      for (let k = 0; k < PER_RAIL; k++) {
        const u = (k / PER_RAIL + t * (0.05 + ri * 0.012)) % 1;
        rail.getPointAt(u, p);
        // Particles swell as they pass through the decision node at u = 0.5.
        const near = 1 - Math.min(1, Math.abs(u - 0.5) * 6);
        dummy.position.copy(p);
        dummy.scale.setScalar(0.6 + near * 1.1);
        dummy.updateMatrix();
        m.setMatrixAt(ri * PER_RAIL + k, dummy.matrix);
      }
    });
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      {lines.map((l, i) => (
        <primitive key={i} object={l} />
      ))}
      <instancedMesh ref={dots} args={[undefined, undefined, PER_RAIL * rails.length]}>
        <sphereGeometry args={[0.045, 10, 10]} />
        <meshBasicMaterial color="#bff6ff" transparent opacity={0.95} blending={THREE.AdditiveBlending} depthWrite={false} />
      </instancedMesh>
    </group>
  );
}

function DecisionNode() {
  const core = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const mixers = useRef<THREE.AnimationMixer[]>([]);

  useEffect(() => {
    const clip = new THREE.AnimationClip("ping", 2.4, [
      new THREE.VectorKeyframeTrack(".scale", [0, 2.4], [0.4, 0.4, 0.4, 2.6, 2.6, 2.6]),
      new THREE.NumberKeyframeTrack(".material.opacity", [0, 0.3, 2.4], [0, 0.7, 0]),
    ]);
    const list: THREE.AnimationMixer[] = [];
    [ringA.current, ringB.current].forEach((ring, i) => {
      if (!ring) return;
      const mixer = new THREE.AnimationMixer(ring);
      const action = mixer.clipAction(clip);
      action.time = i * 1.2; // half a cycle apart, so one ring is always visible
      action.play();
      list.push(mixer);
    });
    mixers.current = list;
    return () => {
      list.forEach((m) => {
        m.stopAllAction();
        m.uncacheRoot(m.getRoot());
      });
    };
  }, []);

  useFrame(({ clock }, dt) => {
    const d = Math.min(dt, 0.05);
    mixers.current.forEach((m) => m.update(d));
    if (core.current) {
      core.current.rotation.y += d * 0.6;
      core.current.rotation.x = Math.sin(clock.elapsedTime * 0.5) * 0.3;
    }
  });

  return (
    <group position={[0, 1.6, 0]}>
      <mesh ref={core}>
        <icosahedronGeometry args={[0.42, 1]} />
        <meshStandardMaterial color="#3fe0ff" emissive="#0a7490" emissiveIntensity={0.8} wireframe />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.2, 24, 24]} />
        <meshBasicMaterial color="#e9fbff" />
      </mesh>
      <mesh ref={ringA} rotation={[Math.PI / 2.4, 0, 0]}>
        <ringGeometry args={[0.55, 0.6, 64]} />
        <meshBasicMaterial color="#3fe0ff" transparent opacity={0} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh ref={ringB} rotation={[Math.PI / 2.4, 0, 0]}>
        <ringGeometry args={[0.55, 0.6, 64]} />
        <meshBasicMaterial color="#3fe0ff" transparent opacity={0} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}
