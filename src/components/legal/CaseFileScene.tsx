"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Legal hero backdrop: "automate the reading, never the judgement".
 *
 * - A balance scale stands at the centre. Its beam rocks on a slow procedural
 *   sine (damped toward the pointer), and each pan counter-rotates so it hangs
 *   level, the way a real pan does.
 * - Instanced document sheets circle the scale on a rising helix, each one
 *   gently tumbling: the matter file being read.
 * - A scan ring rides up and down the helix on one keyframed AnimationClip
 *   (smooth-interpolated position + opacity). Sheets it passes light cyan;
 *   every seventh sheet is "privileged" and lights brass instead, echoing the
 *   hero chips (41 documents held back for a lawyer).
 * - The rig leans toward the pointer with frame-rate-independent damping.
 */
export default function CaseFileScene({ running, onReady }: { running: boolean; onReady: () => void }) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      frameloop={running ? "always" : "demand"}
      camera={{ position: [0, 1.6, 9.5], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ position: "absolute", inset: 0 }}
      onCreated={({ camera }) => {
        camera.lookAt(0, 0.6, 0);
        requestAnimationFrame(onReady);
      }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 8, 6]} intensity={1.6} />
      <pointLight position={[-3, 2, 3]} intensity={6} color="#3fe0ff" distance={12} />
      <Rig />
    </Canvas>
  );
}

const CYAN = new THREE.Color("#3fe0ff");
const BRASS = new THREE.Color("#d9b26a");
const PAPER = new THREE.Color("#c9d6f2");

const SHEETS = 40;
const HELIX = { radius: 2.2, bottom: -1.5, top: 2.9, turns: 2.4 };

function Rig() {
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  // The scan ring's height, written by the mixer and read by the sheets.
  const scan = useRef<THREE.Mesh>(null);

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    const d = Math.min(dt, 0.05);
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, -0.35 + pointer.x * 0.22, 3, d);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0.08 + pointer.y * -0.06, 3, d);
  });

  return (
    <group ref={group} position={[3.9, -0.5, -1.2]} scale={0.82}>
      <Scale />
      <Sheets scan={scan} />
      <ScanRing ref={scan} />
      <Floor />
    </group>
  );
}

/* ── The scale: pillar, beam, chains and two pans. ─────────────────────── */
function Scale() {
  const beam = useRef<THREE.Group>(null);
  const panL = useRef<THREE.Group>(null);
  const panR = useRef<THREE.Group>(null);
  const tilt = useRef(0);

  useFrame(({ clock, pointer }, dt) => {
    const d = Math.min(dt, 0.05);
    const t = clock.elapsedTime;
    // Two slow sines out of phase read as "weighing", not a metronome.
    const target = Math.sin(t * 0.55) * 0.09 + Math.sin(t * 0.21 + 1.3) * 0.05 + pointer.x * 0.06;
    tilt.current = THREE.MathUtils.damp(tilt.current, target, 2.2, d);
    if (beam.current) beam.current.rotation.z = tilt.current;
    // Pans hang from the beam ends, so undo the beam's rotation to keep them level.
    if (panL.current) panL.current.rotation.z = -tilt.current;
    if (panR.current) panR.current.rotation.z = -tilt.current;
  });

  const metal = { color: "#9fb2d8", metalness: 0.85, roughness: 0.28 } as const;
  const brass = { color: "#d9b26a", metalness: 0.9, roughness: 0.3, emissive: "#3a2a08", emissiveIntensity: 0.6 } as const;

  return (
    <group>
      {/* base and pillar */}
      <mesh position={[0, -1.55, 0]}>
        <cylinderGeometry args={[0.75, 0.9, 0.18, 48]} />
        <meshStandardMaterial {...metal} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.07, 0.1, 3.0, 24]} />
        <meshStandardMaterial {...metal} />
      </mesh>
      <mesh position={[0, 1.6, 0]}>
        <sphereGeometry args={[0.16, 32, 16]} />
        <meshStandardMaterial {...brass} />
      </mesh>

      {/* beam pivots at the top of the pillar */}
      <group ref={beam} position={[0, 1.42, 0]}>
        <mesh>
          <boxGeometry args={[3.2, 0.07, 0.09]} />
          <meshStandardMaterial {...metal} />
        </mesh>
        {[-1, 1].map((side) => (
          <group key={side} ref={side < 0 ? panL : panR} position={[side * 1.55, 0, 0]}>
            {/* three chains to the pan */}
            {[0, 1, 2].map((k) => {
              const a = (k / 3) * Math.PI * 2;
              return (
                <mesh key={k} position={[Math.cos(a) * 0.22, -0.55, Math.sin(a) * 0.22]} rotation={[Math.sin(a) * 0.2, 0, -Math.cos(a) * 0.2]}>
                  <cylinderGeometry args={[0.008, 0.008, 1.1, 6]} />
                  <meshStandardMaterial {...metal} />
                </mesh>
              );
            })}
            <mesh position={[0, -1.12, 0]}>
              <cylinderGeometry args={[0.5, 0.3, 0.1, 40, 1, true]} />
              <meshStandardMaterial {...brass} side={THREE.DoubleSide} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

/* ── Document sheets on a rising helix. ────────────────────────────────── */
function Sheets({ scan }: { scan: React.RefObject<THREE.Mesh | null> }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const tmp = useMemo(() => new THREE.Color(), []);
  // A per-sheet glow that decays after the scan ring passes it.
  const glowRef = useRef(new Float32Array(SHEETS));
  const seeds = useMemo(() => Array.from({ length: SHEETS }, (_, i) => ((i * 9301 + 49297) % 233280) / 233280), []);

  useFrame(({ clock }, dt) => {
    const m = mesh.current;
    if (!m) return;
    const d = Math.min(dt, 0.05);
    const t = clock.elapsedTime;
    const glow = glowRef.current;
    const ringY = scan.current?.position.y ?? -99;
    const span = HELIX.top - HELIX.bottom;
    for (let i = 0; i < SHEETS; i++) {
      const s = seeds[i];
      // Each sheet climbs the helix and wraps to the bottom.
      const u = (i / SHEETS + t * 0.012) % 1;
      const a = u * Math.PI * 2 * HELIX.turns + s * 0.4;
      const r = HELIX.radius + Math.sin(t * 0.6 + i) * 0.12;
      const y = HELIX.bottom + u * span;
      dummy.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
      // Face outward, with a gentle tumble so the sheets read as paper, not tiles.
      dummy.rotation.set(Math.sin(t * 0.7 + s * 6) * 0.35, -a + Math.PI / 2, Math.cos(t * 0.5 + s * 5) * 0.25);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);

      // Light up while the ring is close, then fade over ~1.2 s.
      const near = Math.max(0, 1 - Math.abs(y - ringY) / 0.35);
      glow[i] = Math.max(near, glow[i] - d * 0.8);
      const privileged = i % 7 === 0;
      m.setColorAt(i, tmp.copy(PAPER).lerp(privileged ? BRASS : CYAN, glow[i]));
    }
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, SHEETS]}>
      {/* A4 proportions, very thin. */}
      <boxGeometry args={[0.24, 0.34, 0.006]} />
      <meshStandardMaterial roughness={0.6} metalness={0.05} emissive="#0b2a4a" emissiveIntensity={0.5} transparent opacity={0.7} depthWrite={false} />
    </instancedMesh>
  );
}

/* ── The scan ring: one keyframed clip drives height and opacity. ─────── */
function ScanRing({ ref }: { ref: React.RefObject<THREE.Mesh | null> }) {
  const clip = useMemo(() => {
    const lo = HELIX.bottom;
    const hi = HELIX.top;
    const pos = new THREE.VectorKeyframeTrack(".position", [0, 4.5, 9], [0, lo, 0, 0, hi, 0, 0, lo, 0]);
    pos.setInterpolation(THREE.InterpolateSmooth);
    const fade = new THREE.NumberKeyframeTrack(".material.opacity", [0, 0.6, 3.9, 4.5, 5.1, 8.4, 9], [0.15, 0.7, 0.7, 0.25, 0.7, 0.7, 0.15]);
    return new THREE.AnimationClip("scan", 9, [pos, fade]);
  }, []);
  const mixer = useRef<THREE.AnimationMixer | null>(null);

  useEffect(() => {
    const ring = ref.current;
    if (!ring) return;
    const m = new THREE.AnimationMixer(ring);
    m.clipAction(clip).play();
    mixer.current = m;
    return () => {
      m.stopAllAction();
      m.uncacheRoot(ring);
      mixer.current = null;
    };
  }, [clip, ref]);

  useFrame((_, dt) => mixer.current?.update(Math.min(dt, 0.05)));

  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, HELIX.bottom, 0]}>
      <ringGeometry args={[HELIX.radius - 0.32, HELIX.radius + 0.32, 96]} />
      <meshBasicMaterial color="#3fe0ff" transparent opacity={0.4} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
    </mesh>
  );
}

function Floor() {
  const grid = useMemo(() => {
    const g = new THREE.PolarGridHelper(4.2, 12, 6, 64, "#1d2c5c", "#131d40");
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
  return <primitive object={grid} position={[0, -1.65, 0]} />;
}
