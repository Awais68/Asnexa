"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface Props {
  running: boolean;
  onReady: () => void;
  /** "light" | "dark". Changing it tweens the palette; it never remounts. */
  theme: string;
  /**
   * Which stage of the call loop is showing, 0–3. It changes the envelope the
   * bars are driven by — listening is busy and irregular, acting is quiet and
   * mechanical — so the artwork tracks the copy beside it.
   */
  stage: number;
}

/**
 * The voice agent's own artwork: a faceted core ringed by a radial waveform of
 * 96 instanced bars, with three pulses travelling outward like a spoken turn
 * leaving the agent.
 *
 * Like every scene in this system it owns no colours. Material colours, both
 * light colours and the ambient level are read from the `--three-*` CSS tokens
 * on <html>, so the scene is correct in both themes from its first frame; a
 * theme change only moves the target and the live values are lerped across
 * inside the existing loop — no remount, no context loss, no flicker.
 */
export default function VoiceScene({ running, onReady, theme, stage }: Props) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      // A theme change has to repaint even while the loop is parked on
      // "demand", or a toggle made with motion off would leave the old palette
      // on screen until something else invalidated the frame.
      frameloop={running ? "always" : "demand"}
      camera={{ position: [0, 1.5, 5.6], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Voice onReady={onReady} theme={theme} running={running} stage={stage} />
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
  bars: THREE.Color;
  pulse: THREE.Color;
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
    bars: new THREE.Color(readToken("--three-ring-a", "#d8ccff")),
    pulse: new THREE.Color(readToken("--three-ring-b", "#8fb8ff")),
    dots: new THREE.Color(readToken("--three-dots", "#e9e1ff")),
    lightA: new THREE.Color(readToken("--three-light-a", "#ffffff")),
    lightB: new THREE.Color(readToken("--three-light-b", "#b9a4ff")),
    lightC: new THREE.Color(readToken("--three-light-c", "#6aa8ff")),
    ambient: Number(readToken("--three-ambient", "0.35")) || 0.35,
    coreOpacity: Number(readToken("--three-core-opacity", "0.92")) || 0.92,
    wireOpacity: Number(readToken("--three-wire-opacity", "0.16")) || 0.16,
  };
}

const BARS = 96;
const RADIUS = 1.85;

/**
 * One envelope per call stage, so the waveform reads as the thing the copy is
 * describing rather than as generic motion:
 *
 *   speed   how fast the figure moves through the bars
 *   chop    how irregular the heights are (speech is irregular; a tool call is not)
 *   gain    overall amplitude
 *   pulses  how often a turn leaves the core
 */
const ENVELOPES = [
  { speed: 2.4, chop: 1.0, gain: 1.0, pulses: 1.0 }, // 0 listen — busy, irregular
  { speed: 1.1, chop: 0.35, gain: 0.55, pulses: 0.35 }, // 1 understand — quiet, thinking
  { speed: 3.1, chop: 0.12, gain: 0.8, pulses: 1.6 }, // 2 act — fast and mechanical
  { speed: 1.7, chop: 0.6, gain: 0.9, pulses: 0.8 }, // 3 confirm — measured speech
] as const;

function Voice({
  onReady,
  theme,
  running,
  stage,
}: {
  onReady: () => void;
  theme: string;
  running: boolean;
  stage: number;
}) {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const shell = useRef<THREE.Mesh>(null);
  const bars = useRef<THREE.InstancedMesh>(null);
  const pulseA = useRef<THREE.Mesh>(null);
  const pulseB = useRef<THREE.Mesh>(null);
  const pulseC = useRef<THREE.Mesh>(null);
  const dots = useRef<THREE.Points>(null);
  const ambient = useRef<THREE.AmbientLight>(null);
  const keyLight = useRef<THREE.DirectionalLight>(null);
  const fillA = useRef<THREE.PointLight>(null);
  const fillB = useRef<THREE.PointLight>(null);
  const pointer = useRef({ x: 0, y: 0 });

  /** Scratch objects, so the per-frame loop allocates nothing. */
  const dummy = useMemo(() => new THREE.Object3D(), []);

  /** The palette the first frame is painted with. */
  const [initial] = useState(readPalette);
  const target = useRef<Palette>(initial);
  const blend = useRef(1);

  /** Smoothed stage envelope, so a stage change eases instead of snapping. */
  const env = useRef({ ...ENVELOPES[0] });

  useEffect(() => {
    onReady();
    const move = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [onReady]);

  // A theme change only moves the target; the lerp below walks the live
  // material colours over to it.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      target.current = readPalette();
      blend.current = 0;
    });
    return () => cancelAnimationFrame(id);
  }, [theme]);

  /** Per-bar phase offsets, fixed so the figure is stable between renders. */
  const phases = useMemo(() => {
    const arr = new Float32Array(BARS);
    let s = 11;
    const r = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
    for (let i = 0; i < BARS; i++) arr[i] = r() * Math.PI * 2;
    return arr;
  }, []);

  const positions = useMemo(() => {
    const n = 120;
    const arr = new Float32Array(n * 3);
    let s = 23;
    const r = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
    for (let i = 0; i < n; i++) {
      const rad = 2.4 + r() * 1.6;
      const th = r() * Math.PI * 2;
      arr[i * 3] = Math.cos(th) * rad;
      arr[i * 3 + 1] = (r() - 0.5) * 1.6;
      arr[i * 3 + 2] = Math.sin(th) * rad;
    }
    return arr;
  }, []);

  // The bar ring is laid out once on mount so that with motion off — when the
  // loop never runs — the scene still renders as a complete waveform rather
  // than 96 bars stacked at the origin.
  useEffect(() => {
    const mesh = bars.current;
    if (!mesh) return;
    for (let i = 0; i < BARS; i++) {
      const a = (i / BARS) * Math.PI * 2;
      const h = 0.3 + Math.abs(Math.sin(phases[i])) * 0.4;
      dummy.position.set(Math.cos(a) * RADIUS, 0, Math.sin(a) * RADIUS);
      dummy.rotation.set(0, -a, 0);
      dummy.scale.set(1, h, 1);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [dummy, phases]);

  useFrame((state, dt) => {
    // ---- palette cross-fade (runs whether or not decorative motion is on) --
    if (blend.current < 1) {
      blend.current = Math.min(1, blend.current + dt / 0.5);
      // Frame-rate independent: the same perceived 0.5s fade at 30 and 120fps.
      const k = 1 - Math.exp(-dt / 0.12);
      const t = target.current;
      const mat = (m: THREE.Object3D | null) =>
        (m as THREE.Mesh | THREE.Points | null)?.material as
          | (THREE.Material & { color?: THREE.Color; opacity?: number })
          | undefined;
      mat(core.current)?.color?.lerp(t.core, k);
      mat(shell.current)?.color?.lerp(t.wire, k);
      mat(bars.current)?.color?.lerp(t.bars, k);
      mat(pulseA.current)?.color?.lerp(t.pulse, k);
      mat(pulseB.current)?.color?.lerp(t.pulse, k);
      mat(pulseC.current)?.color?.lerp(t.pulse, k);
      mat(dots.current)?.color?.lerp(t.dots, k);
      const cm = mat(core.current);
      if (cm && typeof cm.opacity === "number") cm.opacity += (t.coreOpacity - cm.opacity) * k;
      const sm = mat(shell.current);
      if (sm && typeof sm.opacity === "number") sm.opacity += (t.wireOpacity - sm.opacity) * k;
      if (ambient.current) ambient.current.intensity += (t.ambient - ambient.current.intensity) * k;
      keyLight.current?.color.lerp(t.lightA, k);
      fillA.current?.color.lerp(t.lightB, k);
      fillB.current?.color.lerp(t.lightC, k);
      // On "demand" the loop needs asking for the next frame explicitly.
      if (!running) state.invalidate();
    }

    if (!running) return;

    const t = state.clock.elapsedTime;

    // ---- ease toward the current stage's envelope --------------------------
    const want = ENVELOPES[Math.min(ENVELOPES.length - 1, Math.max(0, stage))];
    const ke = 1 - Math.exp(-dt / 0.45);
    env.current.speed += (want.speed - env.current.speed) * ke;
    env.current.chop += (want.chop - env.current.chop) * ke;
    env.current.gain += (want.gain - env.current.gain) * ke;
    env.current.pulses += (want.pulses - env.current.pulses) * ke;
    const e = env.current;

    // ---- the waveform ring -------------------------------------------------
    const mesh = bars.current;
    if (mesh) {
      for (let i = 0; i < BARS; i++) {
        const a = (i / BARS) * Math.PI * 2;
        // Two travelling waves plus a per-bar chop term: a smooth carrier that
        // reads as a voice rather than as an equaliser.
        const carrier = Math.sin(a * 3 - t * e.speed) * 0.5 + Math.sin(a * 7 + t * e.speed * 0.6) * 0.25;
        const chop = Math.sin(t * e.speed * 2.3 + phases[i]) * 0.45 * e.chop;
        const h = Math.max(0.08, (0.42 + carrier * 0.38 + chop) * e.gain);
        dummy.position.set(Math.cos(a) * RADIUS, 0, Math.sin(a) * RADIUS);
        dummy.rotation.set(0, -a, 0);
        dummy.scale.set(1, h, 1);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    }

    // ---- three pulses leaving the core, evenly spaced in their cycle -------
    const period = 3.2 / Math.max(0.25, e.pulses);
    [pulseA.current, pulseB.current, pulseC.current].forEach((ring, i) => {
      if (!ring) return;
      const p = (((t / period) + i / 3) % 1 + 1) % 1; // 0 → 1
      const scale = 0.55 + p * 2.6;
      ring.scale.setScalar(scale);
      const m = ring.material as THREE.Material & { opacity: number };
      // Fade out as it travels; the ring is one solid colour throughout.
      m.opacity = (1 - p) * 0.42 * Math.min(1, e.gain);
    });

    // ---- core, shell and the drifting field --------------------------------
    const g = group.current;
    if (g) {
      g.rotation.y += (pointer.current.x * 0.3 - g.rotation.y) * Math.min(1, dt * 1.6);
      g.rotation.x += (0.12 + pointer.current.y * 0.12 - g.rotation.x) * Math.min(1, dt * 1.6);
    }
    if (core.current) {
      core.current.rotation.y = t * 0.24;
      core.current.rotation.x = t * 0.09;
      // The core breathes with the envelope, so it reads as the thing speaking.
      const s = 1 + Math.sin(t * e.speed * 1.4) * 0.05 * e.gain;
      core.current.scale.setScalar(s);
    }
    if (shell.current) shell.current.rotation.y = -t * 0.12;
    if (dots.current) dots.current.rotation.y = t * 0.05;
  });

  // The first frame is already in the right theme; the fade only handles
  // *changes*.
  const p = initial;

  return (
    <>
      <ambientLight ref={ambient} intensity={p.ambient} />
      <directionalLight ref={keyLight} position={[3, 5, 4]} intensity={2.1} color={p.lightA.getStyle()} />
      <pointLight ref={fillA} position={[-3.5, 1, 2]} intensity={14} color={p.lightB.getStyle()} />
      <pointLight ref={fillB} position={[3, -2.5, -2]} intensity={10} color={p.lightC.getStyle()} />

      <group ref={group}>
        {/* the agent itself */}
        <mesh ref={core}>
          <icosahedronGeometry args={[0.82, 0]} />
          <meshPhysicalMaterial
            color={p.core.getStyle()}
            roughness={0.08}
            metalness={0.05}
            transmission={0.9}
            thickness={1.1}
            ior={1.45}
            clearcoat={1}
            clearcoatRoughness={0.05}
            iridescence={0.55}
            iridescenceIOR={1.3}
            transparent
            opacity={p.coreOpacity}
            flatShading
          />
        </mesh>
        <mesh ref={shell}>
          <icosahedronGeometry args={[1.18, 1]} />
          <meshBasicMaterial color={p.wire.getStyle()} wireframe transparent opacity={p.wireOpacity} />
        </mesh>

        {/* the radial waveform */}
        <instancedMesh ref={bars} args={[undefined, undefined, BARS]}>
          <boxGeometry args={[0.035, 1, 0.035]} />
          <meshBasicMaterial color={p.bars.getStyle()} transparent opacity={0.72} />
        </instancedMesh>

        {/* turns leaving the agent */}
        {/* The ref objects are only handed to `ref`; `.current` is never read
            during render, which is what react-hooks/refs guards against. */}
        {/* eslint-disable-next-line react-hooks/refs */}
        {[pulseA, pulseB, pulseC].map((ref, i) => (
          <mesh key={i} ref={ref} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1, 0.006, 8, 128]} />
            <meshBasicMaterial color={p.pulse.getStyle()} transparent opacity={0} />
          </mesh>
        ))}

        <points ref={dots}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          </bufferGeometry>
          <pointsMaterial size={0.028} color={p.dots.getStyle()} transparent opacity={0.6} sizeAttenuation />
        </points>
      </group>
    </>
  );
}
