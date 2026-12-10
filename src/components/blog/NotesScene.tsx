"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Blog hero backdrop: "notes in flight".
 *
 * Sheets of paper rise along a slow helix around an empty centre, turning as
 * they climb, like pages leaving a desk. One sheet in seven is lit cyan: the
 * note that got written up. Instanced, so the whole flight is one draw call.
 *
 * A keyframed AnimationClip on an AnimationMixer drives the helix's breathing
 * radius (a loop the mixer plays forever); the per-sheet climb and turn are
 * procedural on top of it. The rig leans toward the pointer with damping.
 */
export default function NotesScene({ running, onReady }: { running: boolean; onReady: () => void }) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      frameloop={running ? "always" : "demand"}
      camera={{ position: [0, 0, 11], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ position: "absolute", inset: 0 }}
      onCreated={() => requestAnimationFrame(onReady)}
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 6, 8]} intensity={1.4} />
      <pointLight position={[0, 0, 3]} intensity={8} distance={14} color="#3fe0ff" />
      <Flight />
    </Canvas>
  );
}

const COUNT = 60;
const HEIGHT = 9;
const PAPER = new THREE.Color("#8f88b8");
const LIT = new THREE.Color("#3fe0ff");

type Sheet = { phase: number; y: number; speed: number; spin: number; tilt: number };

function seed(): Sheet[] {
  return Array.from({ length: COUNT }, (_, i) => ({
    phase: (i / COUNT) * Math.PI * 2 * 3,
    y: (i / COUNT) * HEIGHT - HEIGHT / 2,
    speed: 0.25 + Math.random() * 0.2,
    spin: (Math.random() - 0.5) * 1.6,
    tilt: Math.random() * Math.PI,
  }));
}

function Flight() {
  const group = useRef<THREE.Group>(null);
  const mesh = useRef<THREE.InstancedMesh>(null);
  const { pointer, size } = useThree();
  // Off to the right of the copy on wide screens, centred and smaller on narrow.
  const wide = size.width >= 1024;

  // The helix radius "breathes": a looping clip on a plain object the mixer drives.
  const breath = useMemo(() => {
    const target = new THREE.Object3D();
    const clip = new THREE.AnimationClip("breathe", 8, [
      new THREE.NumberKeyframeTrack(".position[x]", [0, 4, 8], [1.7, 2.3, 1.7]),
    ]);
    clip.tracks[0].setInterpolation(THREE.InterpolateSmooth);
    const mixer = new THREE.AnimationMixer(target);
    mixer.clipAction(clip).play();
    return { target, mixer };
  }, []);
  useEffect(
    () => () => {
      breath.mixer.stopAllAction();
      breath.mixer.uncacheRoot(breath.target);
    },
    [breath]
  );

  const sim = useRef<{ sheets: Sheet[]; o: THREE.Object3D } | null>(null);

  useEffect(() => {
    const m = mesh.current;
    if (!m) return;
    for (let i = 0; i < COUNT; i++) m.setColorAt(i, i % 7 === 0 ? LIT : PAPER);
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, []);

  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05);
    breath.mixer.update(d);
    const g = group.current;
    if (g) {
      g.rotation.y = THREE.MathUtils.damp(g.rotation.y, pointer.x * 0.35, 2.5, d);
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, pointer.y * -0.12, 2.5, d);
    }
    const m = mesh.current;
    if (!m) return;
    sim.current ??= { sheets: seed(), o: new THREE.Object3D() };
    const { sheets, o } = sim.current;
    const radius = breath.target.position.x;
    for (let i = 0; i < sheets.length; i++) {
      const s = sheets[i];
      s.y += s.speed * d;
      if (s.y > HEIGHT / 2) s.y -= HEIGHT;
      s.phase += d * 0.18;
      s.tilt += s.spin * d;
      // Wider at the top: notes spread out as they leave.
      const r = radius + (s.y + HEIGHT / 2) * 0.12;
      o.position.set(Math.cos(s.phase) * r, s.y, Math.sin(s.phase) * r);
      o.rotation.set(s.tilt * 0.4, -s.phase + Math.PI / 2, Math.sin(s.tilt) * 0.5);
      // Fade in at the bottom and out at the top by scale.
      const edge = 1 - Math.abs(s.y) / (HEIGHT / 2);
      o.scale.setScalar(Math.min(1, edge * 3));
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <group ref={group} position={[wide ? 4.9 : 0, 0, wide ? -1 : -4]}>
      <instancedMesh ref={mesh} args={[undefined, undefined, COUNT]}>
        <planeGeometry args={[0.28, 0.38]} />
        <meshStandardMaterial side={THREE.DoubleSide} roughness={0.85} transparent opacity={0.7} />
      </instancedMesh>
    </group>
  );
}
