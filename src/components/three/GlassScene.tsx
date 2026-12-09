"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface Props {
  running: boolean;
  onReady: () => void;
  /** "light" | "dark". Changing it tweens the palette; it never remounts. */
  theme: string;
}

/**
 * Faceted glass core with two orbit rings and drifting data points.
 *
 * The scene owns no colours of its own: every material colour, both light
 * colours and the ambient level are read from the `--three-*` CSS tokens on
 * <html>, which are declared once per theme in globals.css. On a theme change
 * the tokens are re-read and each material is lerped toward the new value over
 * ~0.5s inside the existing render loop — the Canvas, the geometry and the
 * WebGL context all stay exactly where they are, so there is no remount, no
 * context loss and no flicker.
 */
export default function GlassScene({ running, onReady, theme }: Props) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      // A theme change must repaint even while the loop is parked on "demand",
      // otherwise a toggle made with motion off would leave the old palette on
      // screen until something else invalidated the frame.
      frameloop={running ? "always" : "demand"}
      camera={{ position: [0, 0, 6.2], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Core onReady={onReady} theme={theme} running={running} />
    </Canvas>
  );
}

/** Reads a colour token off <html>; falls back to a neutral if it is unset. */
function readToken(name: string, fallback: string) {
  if (typeof window === "undefined") return fallback;
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v || fallback;
}

interface Palette {
  core: THREE.Color;
  wire: THREE.Color;
  ringA: THREE.Color;
  ringB: THREE.Color;
  dots: THREE.Color;
  lightA: THREE.Color;
  lightB: THREE.Color;
  lightC: THREE.Color;
  ambient: number;
  coreOpacity: number;
  wireOpacity: number;
}

function readPalette(): Palette {
  return {
    core: new THREE.Color(readToken("--three-core", "#cfc2ff")),
    wire: new THREE.Color(readToken("--three-wire", "#b9a4ff")),
    ringA: new THREE.Color(readToken("--three-ring-a", "#d8ccff")),
    ringB: new THREE.Color(readToken("--three-ring-b", "#8fb8ff")),
    dots: new THREE.Color(readToken("--three-dots", "#e9e1ff")),
    lightA: new THREE.Color(readToken("--three-light-a", "#ffffff")),
    lightB: new THREE.Color(readToken("--three-light-b", "#b9a4ff")),
    lightC: new THREE.Color(readToken("--three-light-c", "#6aa8ff")),
    ambient: Number(readToken("--three-ambient", "0.35")) || 0.35,
    coreOpacity: Number(readToken("--three-core-opacity", "0.92")) || 0.92,
    wireOpacity: Number(readToken("--three-wire-opacity", "0.16")) || 0.16,
  };
}

function Core({ onReady, theme, running }: { onReady: () => void; theme: string; running: boolean }) {
  const group = useRef<THREE.Group>(null);
  const crystal = useRef<THREE.Mesh>(null);
  const shell = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const dots = useRef<THREE.Points>(null);
  const ambient = useRef<THREE.AmbientLight>(null);
  const keyLight = useRef<THREE.DirectionalLight>(null);
  const fillA = useRef<THREE.PointLight>(null);
  const fillB = useRef<THREE.PointLight>(null);
  const pointer = useRef({ x: 0, y: 0 });

  /**
   * The palette the first frame is painted with. Held as state rather than a
   * ref, because it is read during render — a ref read in render is both a
   * lint error and a correctness trap.
   */
  const [initial] = useState(readPalette);
  /** Where the palette is heading. Swapped on a theme change. */
  const target = useRef<Palette>(initial);
  /** How far through the cross-fade we are: 1 = settled. */
  const blend = useRef(1);

  useEffect(() => {
    onReady();
    const move = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [onReady]);

  // A theme change only moves the target. The lerp below walks the live
  // material colours over to it, so nothing snaps and nothing remounts.
  useEffect(() => {
    // next-themes flips the attribute and the token values in the same paint,
    // but reading on the next frame is the safe order.
    const id = requestAnimationFrame(() => {
      target.current = readPalette();
      blend.current = 0;
    });
    return () => cancelAnimationFrame(id);
  }, [theme]);

  const positions = useMemo(() => {
    const n = 160;
    const arr = new Float32Array(n * 3);
    let s = 7;
    const r = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
    for (let i = 0; i < n; i++) {
      const rad = 1.9 + r() * 1.4;
      const th = r() * Math.PI * 2;
      const ph = Math.acos(2 * r() - 1);
      arr[i * 3] = rad * Math.sin(ph) * Math.cos(th);
      arr[i * 3 + 1] = rad * Math.sin(ph) * Math.sin(th) * 0.7;
      arr[i * 3 + 2] = rad * Math.cos(ph);
    }
    return arr;
  }, []);

  useFrame((state, dt) => {
    // ---- palette cross-fade (runs whether or not decorative motion is on) --
    if (blend.current < 1) {
      blend.current = Math.min(1, blend.current + dt / 0.5);
      // Frame-rate independent approach: the same perceived 0.5s fade at 30fps
      // and at 120fps.
      const k = 1 - Math.exp(-dt / 0.12);
      const t = target.current;
      const mat = (m: THREE.Object3D | null) =>
        (m as THREE.Mesh | THREE.Points | null)?.material as
          | (THREE.Material & { color?: THREE.Color; opacity?: number })
          | undefined;
      mat(crystal.current)?.color?.lerp(t.core, k);
      mat(shell.current)?.color?.lerp(t.wire, k);
      mat(ringA.current)?.color?.lerp(t.ringA, k);
      mat(ringB.current)?.color?.lerp(t.ringB, k);
      mat(dots.current)?.color?.lerp(t.dots, k);
      const cm = mat(crystal.current);
      if (cm && typeof cm.opacity === "number") cm.opacity += (t.coreOpacity - cm.opacity) * k;
      const sm = mat(shell.current);
      if (sm && typeof sm.opacity === "number") sm.opacity += (t.wireOpacity - sm.opacity) * k;
      if (ambient.current) ambient.current.intensity += (t.ambient - ambient.current.intensity) * k;
      keyLight.current?.color.lerp(t.lightA, k);
      fillA.current?.color.lerp(t.lightB, k);
      fillB.current?.color.lerp(t.lightC, k);
      // With motion off the loop is on "demand", so ask for the next frame
      // explicitly until the fade has finished.
      if (!running) state.invalidate();
    }

    if (!running) return;

    // ---- the idle animation itself -----------------------------------------
    const t = state.clock.elapsedTime;
    const g = group.current;
    if (g) {
      g.rotation.y += (pointer.current.x * 0.35 - g.rotation.y) * Math.min(1, dt * 2);
      g.rotation.x += (pointer.current.y * 0.2 - g.rotation.x) * Math.min(1, dt * 2);
      g.position.y = Math.sin(t * 0.6) * 0.08;
    }
    if (crystal.current) {
      crystal.current.rotation.y = t * 0.22;
      crystal.current.rotation.z = t * 0.08;
    }
    if (shell.current) shell.current.rotation.y = -t * 0.1;
    if (ringA.current) ringA.current.rotation.z = t * 0.15;
    if (ringB.current) ringB.current.rotation.z = -t * 0.11;
    if (dots.current) dots.current.rotation.y = t * 0.04;
  });

  // Initial values come from the tokens too, so the very first frame is
  // already in the right theme — the fade only ever handles *changes*.
  const p = initial;

  return (
    <>
      <ambientLight ref={ambient} intensity={p.ambient} />
      <directionalLight ref={keyLight} position={[4, 5, 3]} intensity={2.2} color={p.lightA.getStyle()} />
      <pointLight ref={fillA} position={[-3, -1, 2]} intensity={14} color={p.lightB.getStyle()} />
      <pointLight ref={fillB} position={[3, -3, -2]} intensity={10} color={p.lightC.getStyle()} />
      <group ref={group}>
        <mesh ref={crystal}>
          <icosahedronGeometry args={[1.05, 0]} />
          <meshPhysicalMaterial
            color={p.core.getStyle()}
            roughness={0.08}
            metalness={0.05}
            transmission={0.92}
            thickness={1.2}
            ior={1.45}
            clearcoat={1}
            clearcoatRoughness={0.05}
            iridescence={0.6}
            iridescenceIOR={1.3}
            transparent
            opacity={p.coreOpacity}
            flatShading
          />
        </mesh>
        <mesh ref={shell}>
          <icosahedronGeometry args={[1.42, 1]} />
          <meshBasicMaterial color={p.wire.getStyle()} wireframe transparent opacity={p.wireOpacity} />
        </mesh>
        <mesh ref={ringA} rotation={[Math.PI / 2.3, 0.2, 0]}>
          <torusGeometry args={[2.0, 0.012, 12, 160]} />
          <meshBasicMaterial color={p.ringA.getStyle()} transparent opacity={0.55} />
        </mesh>
        <mesh ref={ringB} rotation={[Math.PI / 1.7, -0.5, 0.3]}>
          <torusGeometry args={[2.45, 0.008, 12, 160]} />
          <meshBasicMaterial color={p.ringB.getStyle()} transparent opacity={0.35} />
        </mesh>
        <points ref={dots}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          </bufferGeometry>
          <pointsMaterial size={0.03} color={p.dots.getStyle()} transparent opacity={0.75} sizeAttenuation />
        </points>
      </group>
    </>
  );
}
