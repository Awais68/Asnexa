"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Supply-chain hero backdrop: a live supply graph, left to right.
 *
 * - Three tiers on a tilted floor: suppliers → hubs (plants and warehouses) →
 *   customers, joined by raised arcs (QuadraticBezierCurve3).
 * - Instanced parcels flow along every arc toward the customer side; each
 *   parcel tumbles slightly and is oriented along the arc's tangent.
 * - Every hub carries an inventory column. A keyframed AnimationClip drives
 *   its height (.scale[y]) through a draw-down and a restock, one shared clip
 *   per mixer, each action offset in time, with InterpolateSmooth.
 * - Hub 1 is the "exception" hub: as its stock dips it turns amber and the
 *   arcs feeding it speed up (the replenishment in the hero chips), then it
 *   turns mint again as it refills.
 * - A control-tower ring sweeps the floor, and the rig leans toward the
 *   pointer with frame-rate-independent damping.
 */
export default function SupplyGraphScene({ running, onReady }: { running: boolean; onReady: () => void }) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      frameloop={running ? "always" : "demand"}
      camera={{ position: [0, 7, 11.5], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ position: "absolute", inset: 0 }}
      onCreated={({ camera }) => {
        camera.lookAt(0, 0, 0);
        requestAnimationFrame(onReady);
      }}
    >
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 10, 6]} intensity={1.6} />
      <Rig />
    </Canvas>
  );
}

const MINT = new THREE.Color("#5ef2c0");
const AMBER = new THREE.Color("#ffb547");
const ICE = new THREE.Color("#e8fff7");

type V3 = [number, number, number];
const SUPPLIERS: V3[] = [
  [-5.4, 0, -2.4],
  [-5.8, 0, 0.2],
  [-5.2, 0, 2.6],
];
const HUBS: V3[] = [
  [-1, 0, -1.6],
  [-0.6, 0, 1.8],
];
const CUSTOMERS: V3[] = [
  [3.8, 0, -3],
  [4.6, 0, -0.9],
  [4.4, 0, 1.2],
  [3.6, 0, 3.2],
];

/** The exception hub: its stock dips furthest and its inbound arcs speed up. */
const ALERT_HUB = 1;
const CLIP_LEN = 9;

type Arc = { curve: THREE.QuadraticBezierCurve3; speed: number; count: number; feeds: number | null };

function arc(a: V3, b: V3, lift: number) {
  const A = new THREE.Vector3(...a);
  const B = new THREE.Vector3(...b);
  const mid = A.clone().lerp(B, 0.5).setY(lift);
  return new THREE.QuadraticBezierCurve3(A.setY(0.05), mid, B.setY(0.05));
}

function buildArcs(): Arc[] {
  const arcs: Arc[] = [];
  SUPPLIERS.forEach((s, si) =>
    HUBS.forEach((h, hi) => {
      if ((si + hi) % 3 === 2) return; // not every supplier serves every hub
      arcs.push({ curve: arc(s, h, 1.1 + si * 0.15), speed: 0.11, count: 4, feeds: hi });
    }),
  );
  HUBS.forEach((h, hi) =>
    CUSTOMERS.forEach((c, ci) => {
      if (hi === 0 && ci === 3) return;
      if (hi === 1 && ci === 0) return;
      arcs.push({ curve: arc(h, c, 0.9 + ci * 0.12), speed: 0.09, count: 3, feeds: null });
    }),
  );
  return arcs;
}

/** Shared clock for the stock clip, so parcels can react to the alert hub's level. */
const stock = { level: 1 };

function Rig() {
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  const arcs = useMemo(() => buildArcs(), []);

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    const d = Math.min(dt, 0.05);
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, -0.32 + pointer.x * 0.15, 3, d);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, pointer.y * -0.05, 3, d);
  });

  return (
    <group ref={group} position={[4.6, -1.5, -1.5]} scale={0.82}>
      <Floor />
      <Sweep />
      <Arcs arcs={arcs} />
      <Parcels arcs={arcs} />
      <Nodes points={SUPPLIERS} color="#9fb6ff" height={0.22} />
      <Nodes points={CUSTOMERS} color="#e8fff7" height={0.16} />
      <Hubs />
    </group>
  );
}

function Floor() {
  const grid = useMemo(() => {
    const g = new THREE.GridHelper(18, 30, "#123a37", "#0c2229");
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

/** A control-tower scan: a thin ring segment that sweeps round the hubs. */
function Sweep() {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (mesh.current) mesh.current.rotation.z -= Math.min(dt, 0.05) * 0.6;
  });
  return (
    <mesh ref={mesh} rotation={[-Math.PI / 2, 0, 0]} position={[-0.8, 0.01, 0.1]}>
      <ringGeometry args={[2.6, 2.66, 64, 1, 0, Math.PI * 0.6]} />
      <meshBasicMaterial color="#5ef2c0" transparent opacity={0.35} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
    </mesh>
  );
}

function Arcs({ arcs }: { arcs: Arc[] }) {
  // THREE.Line primitives: JSX <line> would clash with SVG's element.
  const lines = useMemo(
    () =>
      arcs.map(
        (a) =>
          new THREE.Line(
            new THREE.BufferGeometry().setFromPoints(a.curve.getPoints(48)),
            new THREE.LineBasicMaterial({ color: a.feeds === ALERT_HUB ? "#ffb547" : "#5ef2c0", transparent: true, opacity: 0.28 }),
          ),
      ),
    [arcs],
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

function Parcels({ arcs }: { arcs: Arc[] }) {
  const total = arcs.reduce((n, a) => n + a.count, 0);
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const p = useMemo(() => new THREE.Vector3(), []);
  const tan = useMemo(() => new THREE.Vector3(), []);
  const tmp = useMemo(() => new THREE.Color(), []);
  // Each arc integrates its own progress, so a speed change never makes parcels jump.
  const phase = useRef<number[]>(arcs.map(() => 0));

  useFrame(({ clock }, dt) => {
    const m = mesh.current;
    if (!m) return;
    const d = Math.min(dt, 0.05);
    const t = clock.elapsedTime;
    const low = 1 - stock.level; // 0 full … ~0.75 near empty
    let i = 0;
    arcs.forEach((a, ai) => {
      const rush = a.feeds === ALERT_HUB ? 1 + low * 2.2 : 1;
      phase.current[ai] = (phase.current[ai] + d * a.speed * rush) % 1;
      for (let k = 0; k < a.count; k++, i++) {
        const u = (k / a.count + phase.current[ai]) % 1;
        a.curve.getPointAt(u, p);
        a.curve.getTangentAt(u, tan);
        dummy.position.copy(p);
        dummy.lookAt(p.x + tan.x, p.y + tan.y, p.z + tan.z);
        dummy.rotateZ(Math.sin(t * 2 + i) * 0.4);
        // Parcels grow in as they leave and shrink as they arrive.
        dummy.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8));
        dummy.updateMatrix();
        m.setMatrixAt(i, dummy.matrix);
        m.setColorAt(i, tmp.copy(a.feeds === ALERT_HUB ? ICE : MINT).lerp(AMBER, a.feeds === ALERT_HUB ? low : 0));
      }
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, total]}>
      <boxGeometry args={[0.16, 0.16, 0.16]} />
      <meshStandardMaterial roughness={0.45} metalness={0.15} emissive="#0b3d33" emissiveIntensity={0.7} />
    </instancedMesh>
  );
}

function Nodes({ points, color, height }: { points: V3[]; color: string; height: number }) {
  return (
    <group>
      {points.map((pt, i) => (
        <mesh key={i} position={[pt[0], height / 2, pt[2]]}>
          <cylinderGeometry args={[0.16, 0.2, height, 6]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.25} roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Hubs with inventory columns. One keyframed clip (draw-down, then restock)
 * drives every column's .scale[y]; each mixer starts the clip at a different
 * time so the hubs never move in step.
 */
function Hubs() {
  const columns = useRef<(THREE.Mesh | null)[]>([]);
  const mats = useRef<(THREE.MeshStandardMaterial | null)[]>([]);
  const mixers = useRef<THREE.AnimationMixer[]>([]);
  // Shifted up by half its height so scaling y grows the column from its base.
  const columnGeo = useMemo(() => new THREE.BoxGeometry(0.46, 1.5, 0.46).translate(0, 0.75, 0), []);
  useEffect(() => () => columnGeo.dispose(), [columnGeo]);

  const clips = useMemo(() => {
    const make = (name: string, low: number) => {
      const track = new THREE.NumberKeyframeTrack(".scale[y]", [0, 3.5, 5.2, 6.4, CLIP_LEN], [1, 0.62, low, 0.95, 1]);
      track.setInterpolation(THREE.InterpolateSmooth);
      return new THREE.AnimationClip(name, CLIP_LEN, [track]);
    };
    return [make("stock-a", 0.55), make("stock-b", 0.25)];
  }, []);

  useEffect(() => {
    const list: THREE.AnimationMixer[] = [];
    columns.current.forEach((col, i) => {
      if (!col) return;
      const mixer = new THREE.AnimationMixer(col);
      const action = mixer.clipAction(clips[i === ALERT_HUB ? 1 : 0]);
      action.time = i === ALERT_HUB ? 0 : 4.5;
      action.play();
      list.push(mixer);
    });
    mixers.current = list;
    return () =>
      list.forEach((m) => {
        m.stopAllAction();
        m.uncacheRoot(m.getRoot());
      });
  }, [clips]);

  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05);
    mixers.current.forEach((m) => m.update(d));
    const col = columns.current[ALERT_HUB];
    if (!col) return;
    stock.level = col.scale.y;
    const mat = mats.current[ALERT_HUB];
    // Amber while the stock is low, mint again once it is restocked.
    const alert = THREE.MathUtils.clamp((0.75 - col.scale.y) / 0.45, 0, 1);
    if (mat) {
      mat.color.copy(MINT).lerp(AMBER, alert);
      mat.emissive.copy(mat.color).multiplyScalar(0.35);
    }
  });

  return (
    <group>
      {HUBS.map((h, i) => (
        <group key={i} position={h}>
          {/* Hub footprint */}
          <mesh position={[0, 0.06, 0]}>
            <boxGeometry args={[0.9, 0.12, 0.9]} />
            <meshStandardMaterial color="#0f2e2c" emissive="#0b3d33" emissiveIntensity={0.6} roughness={0.6} />
          </mesh>
          {/* Inventory column, scaled from its base */}
          <mesh
            ref={(el) => {
              columns.current[i] = el;
            }}
            geometry={columnGeo}
            position={[0, 0.12, 0]}
          >
            <meshStandardMaterial
              ref={(m) => {
                mats.current[i] = m;
              }}
              color="#5ef2c0"
              emissive="#1f5e50"
              emissiveIntensity={0.9}
              transparent
              opacity={0.85}
              roughness={0.35}
            />
          </mesh>
          {/* Glass housing showing full capacity */}
          <mesh position={[0, 0.87, 0]}>
            <boxGeometry args={[0.56, 1.5, 0.56]} />
            <meshStandardMaterial color="#bff9e6" transparent opacity={0.08} depthWrite={false} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
