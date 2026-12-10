"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Backdrop for the project index: "the sheet keeps going".
 *
 * A lattice of thin plates — the same unit the cards above are built from —
 * receding into the page. A wave front keyframed as an AnimationClip on an
 * AnimationMixer sweeps across the lattice on a loop; each plate it passes
 * turns edge-on and lights up, then settles back. Every plate damps toward
 * its target, so the wave reads as a pass of light over a physical sheet
 * rather than a row of plates switching state.
 *
 * Colours come from the page's `--three-*` tokens and are re-read when the
 * theme attribute flips, so the field belongs to whichever theme is on.
 */
export default function PlateFieldScene({ running, onReady }: { running: boolean; onReady: () => void }) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      frameloop={running ? "always" : "demand"}
      camera={{ position: [0, 0, 12], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ position: "absolute", inset: 0 }}
      onCreated={() => requestAnimationFrame(onReady)}
    >
      <Lattice />
    </Canvas>
  );
}

const COLS = 18;
const ROWS = 11;
const GAP_X = 0.94;
const GAP_Y = 0.8;
const SPAN = ((COLS - 1) / 2) * GAP_X + 2.5;
/** Seconds for one pass of the wave front across the lattice. */
const SWEEP = 9;

function readToken(name: string, fallback: string) {
  if (typeof window === "undefined") return fallback;
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

type Palette = { rest: THREE.Color; lit: THREE.Color; edge: THREE.Color };

/** Rest is the token dimmed toward the page ground; lit and edge are the two accents. */
function readPalette(): Palette {
  return {
    rest: new THREE.Color(readToken("--three-wire", "#b9a4ff")).multiplyScalar(0.55),
    lit: new THREE.Color(readToken("--three-ring-b", "#8fb8ff")),
    edge: new THREE.Color(readToken("--three-ring-a", "#d8ccff")),
  };
}

function Lattice() {
  const group = useRef<THREE.Group>(null);
  const mesh = useRef<THREE.InstancedMesh>(null);
  const { pointer, size } = useThree();
  const wide = size.width >= 1024;
  const count = COLS * ROWS;

  const [palette, setPalette] = useState(readPalette);
  // The theme attribute flips on <html>; re-read the tokens when it does.
  useEffect(() => {
    const ob = new MutationObserver(() => setPalette(readPalette()));
    ob.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => ob.disconnect();
  }, []);

  /** The wave front: one keyframed position the frame loop samples. */
  const sweep = useMemo(() => {
    const target = new THREE.Object3D();
    const clip = new THREE.AnimationClip("sweep", SWEEP, [
      new THREE.NumberKeyframeTrack(".position[x]", [0, SWEEP], [-SPAN, SPAN]),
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

  /**
   * Per-plate state: where it sits, its place in the wave, and how far it has
   * turned. Held in a ref and built on the first frame — the loop writes
   * `turn` into it every frame, which a value memoised during render may not
   * be.
   */
  const sim = useRef<{
    plates: { x: number; y: number; phase: number; turn: number; skew: number }[];
    dummy: THREE.Object3D;
    scratch: THREE.Color;
  } | null>(null);

  /**
   * Lay the lattice out once on mount. Until the gate lets the loop run the
   * canvas renders on demand, and an unwritten instance matrix is the
   * identity — without this every plate would stack at the origin and the
   * field would show as a single quad.
   */
  useEffect(() => {
    const m = mesh.current;
    if (!m) return;
    const o = new THREE.Object3D();
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        o.position.set((c - (COLS - 1) / 2) * GAP_X, (r - (ROWS - 1) / 2) * GAP_Y, 0);
        o.updateMatrix();
        m.setMatrixAt(r * COLS + c, o.matrix);
        m.setColorAt(r * COLS + c, palette.rest);
      }
    }
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [palette]);

  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05);
    sweep.mixer.update(d);
    const g = group.current;
    if (g) {
      g.rotation.y = THREE.MathUtils.damp(g.rotation.y, -0.24 + pointer.x * 0.1, 2.2, d);
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -0.34 + pointer.y * -0.06, 2.2, d);
    }
    const m = mesh.current;
    if (!m || !m.instanceColor) return;

    sim.current ??= (() => {
      const plates: { x: number; y: number; phase: number; turn: number; skew: number }[] = [];
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const x = (c - (COLS - 1) / 2) * GAP_X;
          const y = (r - (ROWS - 1) / 2) * GAP_Y;
          plates.push({ x, y, phase: x + y * 0.42, turn: 0, skew: (c * 7 + r * 13) % 5 === 0 ? 1 : 0 });
        }
      }
      return { plates, dummy: new THREE.Object3D(), scratch: new THREE.Color() };
    })();
    const { plates, dummy, scratch } = sim.current;

    const front = sweep.target.position.x;
    for (let i = 0; i < plates.length; i++) {
      const p = plates[i];
      const dist = p.phase - front;
      // A soft band: 1 at the front, nothing a couple of columns out.
      const w = Math.exp(-(dist * dist) / 1.9);
      p.turn = THREE.MathUtils.damp(p.turn, w, 5, d);

      dummy.position.set(p.x, p.y, p.turn * 0.5);
      dummy.rotation.set(0, p.turn * Math.PI * (p.skew ? -0.9 : 0.78), p.turn * 0.12);
      const s = 1 + p.turn * 0.22;
      dummy.scale.set(s, s, 1);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);

      scratch.copy(palette.rest).lerp(p.skew ? palette.edge : palette.lit, p.turn);
      m.setColorAt(i, scratch);
    }
    m.instanceMatrix.needsUpdate = true;
    m.instanceColor.needsUpdate = true;
  });

  return (
    <group ref={group} position={[wide ? -1.2 : 0, 0, wide ? 0 : -4]} rotation={[-0.34, -0.24, 0]}>
      <instancedMesh ref={mesh} args={[undefined, undefined, count]} frustumCulled={false}>
        <planeGeometry args={[0.52, 0.34]} />
        <meshBasicMaterial toneMapped={false} transparent opacity={0.85} side={THREE.DoubleSide} />
      </instancedMesh>
    </group>
  );
}
