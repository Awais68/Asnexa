"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Retail hero backdrop: "a store that senses demand".
 *
 * - Eight shelf rows of instanced products on a tilted floor.
 * - A demand hotspot glides between the aisles on one keyframed AnimationClip
 *   (smooth position track + opacity pulse) played by an AnimationMixer.
 * - Products near the hotspot sell down: they shrink and warm to rose, then
 *   restock over time back to full height and cool cyan, the hero's story of
 *   demand read early and stock refilled before it runs out.
 * - Restock parcels arc from the stockroom hub to the aisles, instanced and
 *   oriented along each arc's tangent.
 * - The rig leans toward the pointer with frame-rate-independent damping.
 */
export default function StoreFloorScene({ running, onReady }: { running: boolean; onReady: () => void }) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      frameloop={running ? "always" : "demand"}
      camera={{ position: [0, 7, 10.5], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ position: "absolute", inset: 0 }}
      onCreated={({ camera }) => {
        camera.lookAt(0, 0, 0);
        requestAnimationFrame(onReady);
      }}
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 10, 6]} intensity={1.4} />
      <Rig />
    </Canvas>
  );
}

const ROSE = new THREE.Color("#ff7aa2");
const CYAN = new THREE.Color("#3fe0ff");
const LILAC = new THREE.Color("#b9a4ff");

const ROWS = [-3.3, -2.7, -1.1, -0.5, 1.1, 1.7, 3.3, 3.9].map((z) => z - 0.3);
const PER_ROW = 13;
const TIERS = 3;
const SPAN = 7.2; // shelf length on x
const PRODUCTS = ROWS.length * PER_ROW * TIERS;
const HUB = new THREE.Vector3(-5.6, 0, -4.6);

/** The hotspot's route, through the aisle gaps, as keyframes (seconds, xyz). */
const ROUTE_T = [0, 3, 6, 9, 12, 15, 18];
const ROUTE_P = [
  [-3.2, 0.05, -1.9],
  [2.8, 0.05, -1.9],
  [3.2, 0.05, 0.3],
  [-2.6, 0.05, 0.3],
  [-3, 0.05, 2.5],
  [2.4, 0.05, 2.5],
  [-3.2, 0.05, -1.9],
].flat();

function Rig() {
  const group = useRef<THREE.Group>(null);
  const hotspot = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    const d = Math.min(dt, 0.05);
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, 0.32 + pointer.x * 0.16, 3, d);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, pointer.y * -0.05, 3, d);
  });

  return (
    <group ref={group} position={[3.2, -1.3, -1]} scale={0.92}>
      <Floor />
      <Shelves />
      <Hotspot meshRef={hotspot} />
      <Products hotspot={hotspot} />
      <Parcels />
      <Stockroom />
    </group>
  );
}

function Floor() {
  const grid = useMemo(() => {
    const g = new THREE.GridHelper(18, 36, "#3a1f4a", "#1e1430");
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

/** Thin shelf boards: one instanced mesh, TIERS boards per row. */
function Shelves() {
  const mesh = useRef<THREE.InstancedMesh>(null);
  useEffect(() => {
    const m = mesh.current;
    if (!m) return;
    const o = new THREE.Object3D();
    let i = 0;
    ROWS.forEach((z) => {
      for (let t = 0; t < TIERS; t++, i++) {
        o.position.set(0, t * 0.42 + 0.02, z);
        o.updateMatrix();
        m.setMatrixAt(i, o.matrix);
      }
    });
    m.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, ROWS.length * TIERS]}>
      <boxGeometry args={[SPAN + 0.3, 0.03, 0.36]} />
      <meshStandardMaterial color="#2a1f45" transparent opacity={0.75} roughness={0.8} />
    </instancedMesh>
  );
}

/** The demand hotspot: a glowing ring driven by one keyframed clip. */
function Hotspot({ meshRef }: { meshRef: React.RefObject<THREE.Mesh | null> }) {
  const mixer = useRef<THREE.AnimationMixer | null>(null);

  const clip = useMemo(() => {
    const route = new THREE.VectorKeyframeTrack(".position", ROUTE_T, ROUTE_P);
    route.setInterpolation(THREE.InterpolateSmooth);
    const pulse = new THREE.NumberKeyframeTrack(".material.opacity", [0, 0.75, 1.5], [0.35, 0.85, 0.35]);
    const breathe = new THREE.VectorKeyframeTrack(".scale", [0, 0.75, 1.5], [1, 1, 1, 1.25, 1.25, 1.25, 1, 1, 1]);
    // Two clips: the route loops every 18 s, the pulse every 1.5 s.
    return {
      route: new THREE.AnimationClip("route", 18, [route]),
      pulse: new THREE.AnimationClip("pulse", 1.5, [pulse, breathe]),
    };
  }, []);

  useEffect(() => {
    const ring = meshRef.current;
    if (!ring) return;
    const m = new THREE.AnimationMixer(ring);
    m.clipAction(clip.route).play();
    m.clipAction(clip.pulse).play();
    mixer.current = m;
    return () => {
      m.stopAllAction();
      m.uncacheRoot(ring);
    };
  }, [clip, meshRef]);

  useFrame((_, dt) => mixer.current?.update(Math.min(dt, 0.05)));

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[0.55, 0.9, 64]} />
      <meshBasicMaterial color={ROSE} transparent opacity={0.5} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
    </mesh>
  );
}

function Products({ hotspot }: { hotspot: React.RefObject<THREE.Mesh | null> }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const tmp = useMemo(() => new THREE.Color(), []);

  // Fixed slot positions plus a per-product stock level (1 = full shelf).
  const slots = useMemo(() => {
    const out: { x: number; y: number; z: number; tint: THREE.Color }[] = [];
    ROWS.forEach((z, r) => {
      for (let t = 0; t < TIERS; t++) {
        for (let k = 0; k < PER_ROW; k++) {
          const x = -SPAN / 2 + 0.3 + (k * (SPAN - 0.6)) / (PER_ROW - 1);
          out.push({ x, y: t * 0.42 + 0.04, z, tint: (r + k + t) % 3 === 0 ? LILAC : CYAN });
        }
      }
    });
    return out;
  }, []);
  const stockRef = useRef<Float32Array>(new Float32Array(PRODUCTS).fill(1));

  useFrame((_, dt) => {
    const m = mesh.current;
    const h = hotspot.current;
    if (!m || !h) return;
    const d = Math.min(dt, 0.05);
    const hx = h.position.x;
    const hz = h.position.z;
    const stock = stockRef.current;
    for (let i = 0; i < PRODUCTS; i++) {
      const sl = slots[i];
      const dist = Math.hypot(sl.x - hx, sl.z - hz);
      // Demand near the hotspot sells stock down; elsewhere it restocks slowly.
      if (dist < 1.3) stock[i] = Math.max(0.18, stock[i] - d * 1.1 * (1.3 - dist));
      else stock[i] = Math.min(1, stock[i] + d * 0.09);
      const s = stock[i];
      dummy.position.set(sl.x, sl.y + 0.15 * s, sl.z);
      dummy.scale.set(1, s, 1);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
      m.setColorAt(i, tmp.copy(sl.tint).lerp(ROSE, 1 - s));
    }
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, PRODUCTS]}>
      <boxGeometry args={[0.32, 0.3, 0.24]} />
      <meshStandardMaterial roughness={0.45} metalness={0.15} emissive="#2a0f2a" emissiveIntensity={0.5} />
    </instancedMesh>
  );
}

/** Restock parcels arcing from the stockroom hub to points along the aisles. */
function Parcels() {
  const COUNT = 10;
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const p = useMemo(() => new THREE.Vector3(), []);
  const tan = useMemo(() => new THREE.Vector3(), []);

  const arcs = useMemo(
    () =>
      Array.from({ length: COUNT }, (_, i) => {
        const z = ROWS[(i * 3) % ROWS.length];
        const x = -2.8 + ((i * 1.7) % 5.6);
        const end = new THREE.Vector3(x, 1.25, z);
        const mid = HUB.clone().lerp(end, 0.5).setY(2.6 + (i % 3) * 0.4);
        return new THREE.QuadraticBezierCurve3(HUB.clone().setY(0.4), mid, end);
      }),
    [],
  );

  useFrame(({ clock }) => {
    const m = mesh.current;
    if (!m) return;
    const t = clock.elapsedTime;
    arcs.forEach((arc, i) => {
      const u = (t * 0.16 + i / COUNT) % 1;
      arc.getPointAt(u, p);
      arc.getTangentAt(u, tan);
      dummy.position.copy(p);
      dummy.lookAt(p.x + tan.x, p.y + tan.y, p.z + tan.z);
      // Pop in at the hub, shrink into the shelf.
      dummy.scale.setScalar(Math.sin(Math.PI * u) * 0.9 + 0.1);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, COUNT]}>
      <boxGeometry args={[0.2, 0.16, 0.2]} />
      <meshStandardMaterial color="#ffd1de" emissive="#ff7aa2" emissiveIntensity={0.6} roughness={0.3} />
    </instancedMesh>
  );
}

/** The stockroom hub, with a ring ping on one shared keyframed clip. */
function Stockroom() {
  const ring = useRef<THREE.Mesh>(null);
  const mixer = useRef<THREE.AnimationMixer | null>(null);
  const clip = useMemo(
    () =>
      new THREE.AnimationClip("ping", 2.4, [
        new THREE.VectorKeyframeTrack(".scale", [0, 2.4], [0.4, 0.4, 0.4, 2.6, 2.6, 2.6]),
        new THREE.NumberKeyframeTrack(".material.opacity", [0, 0.3, 2.4], [0, 0.8, 0]),
      ]),
    [],
  );
  useEffect(() => {
    const r = ring.current;
    if (!r) return;
    const m = new THREE.AnimationMixer(r);
    m.clipAction(clip).play();
    mixer.current = m;
    return () => {
      m.stopAllAction();
      m.uncacheRoot(r);
    };
  }, [clip]);
  useFrame((_, dt) => mixer.current?.update(Math.min(dt, 0.05)));

  return (
    <group position={HUB}>
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[0.9, 0.6, 0.9]} />
        <meshStandardMaterial color="#ff7aa2" emissive="#5a1030" emissiveIntensity={0.9} roughness={0.4} />
      </mesh>
      <mesh ref={ring} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[0.6, 0.68, 48]} />
        <meshBasicMaterial color={ROSE} transparent opacity={0} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}
