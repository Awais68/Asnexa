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
 * The AI Voice Agents hero scene: one call, written out as it happens.
 *
 * A write head sweeps left to right once every eight seconds. Behind it the
 * caller's turn is drawn above the baseline and the agent's turn below it, so
 * the figure is a transcript being produced rather than a generic equaliser —
 * the pause between the two turns is the agent deciding, and the ring at the
 * right-hand end is the moment the call is closed out and logged.
 *
 * It is deliberately NOT the radial waveform used further down the page (see
 * VoiceScene): that figure is one agent speaking, this one is a whole call on
 * a timeline, and the two should not be mistaken for each other.
 *
 * Like every scene in this system it owns no colours. Materials and lights
 * read the `--three-*` CSS tokens on <html>, so the first frame is already in
 * the right theme and a theme change only moves the lerp target.
 */
export default function VoiceLineScene({ running, onReady, theme }: Props) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      // A theme change has to repaint even while the loop is parked, or a
      // toggle made with motion off would leave the old palette on screen.
      frameloop={running ? "always" : "demand"}
      camera={{ position: [0, 0.35, 4.3], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ position: "absolute", inset: 0 }}
    >
      <CallTrace onReady={onReady} theme={theme} running={running} />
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
  caller: THREE.Color;
  agent: THREE.Color;
  head: THREE.Color;
  rule: THREE.Color;
  dots: THREE.Color;
}

function readPalette(): Palette {
  return {
    caller: new THREE.Color(readToken("--three-ring-a", "#d8ccff")),
    agent: new THREE.Color(readToken("--three-ring-b", "#8fb8ff")),
    head: new THREE.Color(readToken("--three-core", "#cfc2ff")),
    rule: new THREE.Color(readToken("--three-wire", "#b9a4ff")),
    dots: new THREE.Color(readToken("--three-dots", "#e9e1ff")),
  };
}

/** Samples per trace. 150 is dense enough to read as speech at hero width. */
const N = 150;
/** World width of the timeline. */
const SPAN = 7.2;
/** Seconds for one whole call: ring, caller, pause, agent, close. */
const CYCLE = 8;

/**
 * The two turns, as fractions of the cycle. The gap between them is the only
 * silence in the figure, and it is the point the copy beside it is about: the
 * agent deciding whether it is allowed to act.
 */
const CALLER = [0.04, 0.36] as const;
const AGENT = [0.47, 0.88] as const;

/** x of sample i along the timeline. */
function xAt(i: number) {
  return -SPAN / 2 + (i / (N - 1)) * SPAN;
}

/** A bell over [a, b], zero outside it. */
function turn(p: number, a: number, b: number) {
  if (p <= a || p >= b) return 0;
  return Math.sin(((p - a) / (b - a)) * Math.PI);
}

function CallTrace({
  onReady,
  theme,
  running,
}: {
  onReady: () => void;
  theme: string;
  running: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const callerBars = useRef<THREE.InstancedMesh>(null);
  const agentBars = useRef<THREE.InstancedMesh>(null);
  const baseline = useRef<THREE.Mesh>(null);
  const head = useRef<THREE.Mesh>(null);
  const closeRing = useRef<THREE.Mesh>(null);
  const dots = useRef<THREE.Points>(null);
  const pointer = useRef({ x: 0, y: 0 });

  /** Scratch object, so the per-frame loop allocates nothing. */
  const dummy = useMemo(() => new THREE.Object3D(), []);

  /**
   * The written trace: two rows of sample heights that decay behind the head,
   * so the figure keeps breathing instead of freezing once a pass is done.
   * It lives in a ref rather than a memo because the frame loop writes to it
   * every frame, and a memoized value is not ours to mutate.
   */
  const trace = useRef<{ caller: Float32Array; agent: Float32Array } | null>(null);
  const cursor = useRef(0);

  /** Fixed per-sample jitter, so the speech texture is stable between renders. */
  const grain = useMemo(() => {
    const arr = new Float32Array(N);
    let s = 7;
    const r = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
    for (let i = 0; i < N; i++) arr[i] = r();
    return arr;
  }, []);

  const field = useMemo(() => {
    const n = 90;
    const arr = new Float32Array(n * 3);
    let s = 31;
    const r = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
    for (let i = 0; i < n; i++) {
      arr[i * 3] = (r() - 0.5) * SPAN * 1.15;
      arr[i * 3 + 1] = (r() - 0.5) * 2.6;
      arr[i * 3 + 2] = -0.6 - r() * 1.8;
    }
    return arr;
  }, []);

  const [initial] = useState(readPalette);
  const target = useRef<Palette>(initial);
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

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      target.current = readPalette();
      blend.current = 0;
    });
    return () => cancelAnimationFrame(id);
  }, [theme]);

  /**
   * Allocates the trace and lays both rows out once on mount, so that with
   * motion off — when the frame loop never runs — the scene still renders a
   * whole call rather than 300 bars collapsed onto the baseline.
   */
  useEffect(() => {
    const caller = new Float32Array(N);
    const agent = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const p = i / (N - 1);
      caller[i] = turn(p, CALLER[0], CALLER[1]) * (0.45 + grain[i] * 0.55) * 0.8;
      agent[i] = turn(p, AGENT[0], AGENT[1]) * (0.55 + grain[i] * 0.3) * 0.62;
    }
    trace.current = { caller, agent };
    writeRow(callerBars.current, caller, 1);
    writeRow(agentBars.current, agent, -1);

    function writeRow(mesh: THREE.InstancedMesh | null, heights: Float32Array, dir: 1 | -1) {
      if (!mesh) return;
      for (let i = 0; i < N; i++) {
        const h = Math.max(0.006, heights[i]);
        dummy.position.set(xAt(i), dir * (h / 2 + 0.035), 0);
        dummy.scale.set(1, h, 1);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    }
  }, [dummy, grain]);

  useFrame((state, dt) => {
    /* ---- palette cross-fade (runs whether or not motion is on) ---------- */
    if (blend.current < 1) {
      blend.current = Math.min(1, blend.current + dt / 0.5);
      const k = 1 - Math.exp(-dt / 0.12);
      const t = target.current;
      const mat = (m: THREE.Object3D | null) =>
        (m as THREE.Mesh | THREE.Points | null)?.material as
          | (THREE.Material & { color?: THREE.Color })
          | undefined;
      mat(callerBars.current)?.color?.lerp(t.caller, k);
      mat(agentBars.current)?.color?.lerp(t.agent, k);
      mat(head.current)?.color?.lerp(t.head, k);
      mat(closeRing.current)?.color?.lerp(t.head, k);
      mat(baseline.current)?.color?.lerp(t.rule, k);
      mat(dots.current)?.color?.lerp(t.dots, k);
      if (!running) state.invalidate();
    }

    const tr = trace.current;
    if (!running || !tr) return;

    const { caller: callerH, agent: agentH } = tr;
    const t = state.clock.elapsedTime;
    const p = (t % CYCLE) / CYCLE;

    /* ---- write the trace under the head -------------------------------- */
    const want = Math.min(N - 1, Math.floor(p * N));
    let i = cursor.current;
    if (want < i) {
      // Wrapped: finish the old pass, then start the new one.
      while (i < N) {
        writeSample(i, (i + 0.5) / N);
        i++;
      }
      i = 0;
    }
    while (i <= want) {
      writeSample(i, (i + 0.5) / N);
      i++;
    }
    cursor.current = want;

    function writeSample(idx: number, at: number) {
      const chop = 0.4 + grain[idx] * 0.6 + Math.sin(idx * 2.9 + t * 7) * 0.18;
      callerH[idx] = turn(at, CALLER[0], CALLER[1]) * chop * 0.86;
      agentH[idx] = turn(at, AGENT[0], AGENT[1]) * (0.62 + grain[idx] * 0.28) * 0.64;
    }

    /* ---- decay, then push both rows to the GPU -------------------------- */
    const decay = Math.exp(-dt / 5.5);
    const cm = callerBars.current;
    const am = agentBars.current;
    for (let j = 0; j < N; j++) {
      callerH[j] *= decay;
      agentH[j] *= decay;
      const ch = Math.max(0.006, callerH[j]);
      dummy.position.set(xAt(j), ch / 2 + 0.035, 0);
      dummy.scale.set(1, ch, 1);
      dummy.updateMatrix();
      cm?.setMatrixAt(j, dummy.matrix);
      const ah = Math.max(0.006, agentH[j]);
      dummy.position.set(xAt(j), -(ah / 2 + 0.035), 0);
      dummy.scale.set(1, ah, 1);
      dummy.updateMatrix();
      am?.setMatrixAt(j, dummy.matrix);
    }
    if (cm) cm.instanceMatrix.needsUpdate = true;
    if (am) am.instanceMatrix.needsUpdate = true;

    /* ---- the write head and the close-out ring -------------------------- */
    if (head.current) {
      head.current.position.x = -SPAN / 2 + p * SPAN;
      const speaking = turn(p, CALLER[0], CALLER[1]) + turn(p, AGENT[0], AGENT[1]);
      head.current.scale.y = 0.5 + speaking * 1.3;
    }
    if (closeRing.current) {
      // Opens out as the call is closed and logged, then resets with the cycle.
      const q = Math.max(0, (p - AGENT[1]) / (1 - AGENT[1]));
      closeRing.current.scale.setScalar(0.25 + q * 1.5);
      (closeRing.current.material as THREE.Material & { opacity: number }).opacity =
        q > 0 ? (1 - q) * 0.75 : 0;
    }

    /* ---- the whole figure leans a little toward the pointer ------------- */
    const g = group.current;
    if (g) {
      const kk = Math.min(1, dt * 1.5);
      g.rotation.y += (pointer.current.x * 0.16 - g.rotation.y) * kk;
      g.rotation.x += (0.17 + pointer.current.y * 0.08 - g.rotation.x) * kk;
    }
    if (dots.current) dots.current.rotation.z = Math.sin(t * 0.06) * 0.05;
  });

  const c = initial;

  return (
    <group ref={group} rotation={[0.17, 0, 0]}>
      {/* the timeline the call is written on */}
      <mesh ref={baseline}>
        <boxGeometry args={[SPAN, 0.006, 0.006]} />
        <meshBasicMaterial color={c.rule.getStyle()} transparent opacity={0.5} />
      </mesh>

      {/* the caller's turn, above the line */}
      <instancedMesh ref={callerBars} args={[undefined, undefined, N]}>
        <boxGeometry args={[0.022, 1, 0.022]} />
        <meshBasicMaterial color={c.caller.getStyle()} transparent opacity={0.85} />
      </instancedMesh>

      {/* the agent's turn, below it */}
      <instancedMesh ref={agentBars} args={[undefined, undefined, N]}>
        <boxGeometry args={[0.022, 1, 0.022]} />
        <meshBasicMaterial color={c.agent.getStyle()} transparent opacity={0.85} />
      </instancedMesh>

      {/* the write head */}
      <mesh ref={head} position={[-SPAN / 2, 0, 0.02]}>
        <boxGeometry args={[0.018, 1.1, 0.018]} />
        <meshBasicMaterial color={c.head.getStyle()} transparent opacity={0.9} />
      </mesh>

      {/* the call closed out and logged */}
      <mesh ref={closeRing} position={[SPAN / 2, 0, 0]} rotation={[0, 0, 0]}>
        <torusGeometry args={[1, 0.008, 8, 96]} />
        <meshBasicMaterial color={c.head.getStyle()} transparent opacity={0} />
      </mesh>

      <points ref={dots}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[field, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.022} color={c.dots.getStyle()} transparent opacity={0.45} sizeAttenuation />
      </points>
    </group>
  );
}
