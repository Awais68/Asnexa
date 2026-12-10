"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export type AfterHoursMode = "all" | "cases";

/**
 * Portfolio hero backdrop: "after hours".
 *
 * A facade of office windows at night. In "all" mode the windows flick on and
 * off on their own schedules: the systems keep working after everyone has gone
 * home. In "cases" mode the building goes dark except one lit column, one
 * window per case study, top to bottom in reading order.
 *
 * Each window's brightness is damped toward its target, so switching modes
 * reads as the building changing state, not a cut. A sweep keyframed as an
 * AnimationClip on an AnimationMixer passes a band of light up the facade on a
 * loop; the facade turns gently toward the pointer.
 */
export default function AfterHoursScene({
  running,
  onReady,
  mode,
  caseCount,
}: {
  running: boolean;
  onReady: () => void;
  mode: AfterHoursMode;
  caseCount: number;
}) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      frameloop={running ? "always" : "demand"}
      camera={{ position: [0, 0, 14], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ position: "absolute", inset: 0 }}
      onCreated={() => requestAnimationFrame(onReady)}
    >
      <Facade mode={mode} caseCount={caseCount} />
    </Canvas>
  );
}

const COLS = 26;
const ROWS = 16;
const GAP_X = 0.46;
const GAP_Y = 0.54;
const OFF = new THREE.Color("#0a1228");
const WARM = new THREE.Color("#6a56c4");
const CYAN = new THREE.Color("#2fb6d4");
/** The column that stays lit in "cases" mode. */
const CASE_COL = 6;

type Win = { level: number; target: number; next: number; tint: THREE.Color };

function Facade({ mode, caseCount }: { mode: AfterHoursMode; caseCount: number }) {
  const group = useRef<THREE.Group>(null);
  const mesh = useRef<THREE.InstancedMesh>(null);
  const { pointer, size } = useThree();
  const wide = size.width >= 1024;

  // A band of light sweeping up the facade: a clip on a plain Object3D whose
  // y position the shader-free loop below reads each frame.
  const sweep = useMemo(() => {
    const target = new THREE.Object3D();
    const clip = new THREE.AnimationClip("sweep", 9, [
      new THREE.NumberKeyframeTrack(".position[y]", [0, 9], [-ROWS * GAP_Y, ROWS * GAP_Y]),
    ]);
    const mixer = new THREE.AnimationMixer(target);
    mixer.clipAction(clip).play();
    return { target, mixer };
  }, []);
  useEffect(
    () => () => {
      sweep.mixer.stopAllAction();
      sweep.mixer.uncacheRoot(sweep.target);
    },
    [sweep]
  );

  const sim = useRef<{ wins: Win[]; o: THREE.Object3D; c: THREE.Color } | null>(null);

  useEffect(() => {
    const m = mesh.current;
    if (!m) return;
    const o = new THREE.Object3D();
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        o.position.set((c - (COLS - 1) / 2) * GAP_X, (r - (ROWS - 1) / 2) * GAP_Y, 0);
        o.updateMatrix();
        m.setMatrixAt(r * COLS + c, o.matrix);
        m.setColorAt(r * COLS + c, OFF);
      }
    }
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, []);

  useFrame(({ clock }, dt) => {
    const d = Math.min(dt, 0.05);
    const t = clock.elapsedTime;
    sweep.mixer.update(d);
    const g = group.current;
    if (g) {
      g.rotation.y = THREE.MathUtils.damp(g.rotation.y, -0.32 + pointer.x * 0.12, 2.5, d);
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, pointer.y * -0.05, 2.5, d);
    }
    const m = mesh.current;
    if (!m || !m.instanceColor) return;

    sim.current ??= {
      wins: Array.from({ length: ROWS * COLS }, () => ({
        level: 0,
        target: Math.random() < 0.2 ? 1 : 0,
        next: Math.random() * 6,
        tint: Math.random() < 0.18 ? CYAN : WARM,
      })),
      o: new THREE.Object3D(),
      c: new THREE.Color(),
    };
    const { wins, c } = sim.current;
    const sweepY = sweep.target.position.y;
    const firstCaseRow = ROWS - 1 - Math.floor((ROWS - Math.min(caseCount, ROWS)) / 2);

    for (let r = 0; r < ROWS; r++) {
      for (let col = 0; col < COLS; col++) {
        const i = r * COLS + col;
        const w = wins[i];
        if (mode === "all") {
          if (t > w.next) {
            w.target = Math.random() < 0.22 ? 1 : 0;
            w.next = t + 2 + Math.random() * 7;
          }
        } else {
          // One lit window per case study, reading top to bottom.
          const k = firstCaseRow - r;
          w.target = col === CASE_COL && k >= 0 && k < caseCount ? 1 : 0;
        }
        w.level = THREE.MathUtils.damp(w.level, w.target, mode === "cases" ? 4 : 2.2, d);
        const y = (r - (ROWS - 1) / 2) * GAP_Y;
        const band = Math.max(0, 1 - Math.abs(y - sweepY) / 1.2) * (mode === "all" ? 0.22 : 0.08);
        const lit = Math.min(1, w.level + band);
        const tint = mode === "cases" && col === CASE_COL ? CYAN : w.tint;
        c.copy(OFF).lerp(tint, lit);
        m.setColorAt(i, c);
      }
    }
    m.instanceColor.needsUpdate = true;
  });

  return (
    <group ref={group} position={[wide ? 6.4 : 0, 0, wide ? -1 : -8]} rotation={[0, -0.32, 0]}>
      <instancedMesh ref={mesh} args={[undefined, undefined, ROWS * COLS]}>
        <planeGeometry args={[0.24, 0.3]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
    </group>
  );
}
