"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Enterprise hero backdrop: "the governed core".
 *
 * - Twelve system nodes (ERP, CRM, warehouse...) sit on an outer ring.
 * - Packets leave them and spiral inward through three gate rings, the
 *   architecture, go-live and sign-off checkpoints, to the model core.
 * - Each time a packet crosses a gate, that gate sends a ping: a keyframed
 *   AnimationClip (scale + opacity) played on an AnimationMixer, reset on
 *   every crossing so busy gates pulse more often.
 * - The rig leans toward the pointer with frame-rate-independent damping.
 *
 * Solid colours, additive blending, no colour ramps.
 */
export default function GovernedCoreScene({ running, onReady }: { running: boolean; onReady: () => void }) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      frameloop={running ? "always" : "demand"}
      camera={{ position: [0, 4.2, 12], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ position: "absolute", inset: 0 }}
      onCreated={() => requestAnimationFrame(onReady)}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[0, 0.5, 0]} intensity={18} distance={10} color="#3fe0ff" />
      <directionalLight position={[5, 8, 6]} intensity={1.2} />
      <Rig />
    </Canvas>
  );
}

const CYAN = new THREE.Color("#3fe0ff");
const VIOLET = new THREE.Color("#7354f5");
const LILAC = new THREE.Color("#b9a4ff");
const OUTER = 5.2;
const GATES = [3.7, 2.5, 1.35];
const NODES = 12;
const PACKETS = 46;

function Rig() {
  const group = useRef<THREE.Group>(null);
  const { pointer, size } = useThree();
  // From 1024px the canvas is confined to the hero's hexagonal window (see
  // enterprise.css), so the rig is scaled to fit that narrower frame: the
  // outer ring (r 5.2) needs ~5.8 units of half-width at this camera. Below
  // 1024px the canvas fills the hero as a faint backdrop at full size.
  const windowed = typeof window !== "undefined" && window.innerWidth >= 1024;
  const fit = windowed ? Math.min(1, ((size.width / size.height) * 4.37) / 5.8) : 1;
  const x = 0;

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    const d = Math.min(dt, 0.05);
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, pointer.x * 0.22, 3, d);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0.42 + pointer.y * -0.08, 3, d);
  });

  return (
    <group ref={group} position={[x, -0.4, 0]} rotation={[0.42, 0, 0]} scale={fit}>
      <Nodes />
      <Gates />
      <Core />
    </group>
  );
}

function Nodes() {
  const mesh = useRef<THREE.InstancedMesh>(null);
  useEffect(() => {
    const m = mesh.current;
    if (!m) return;
    const o = new THREE.Object3D();
    for (let i = 0; i < NODES; i++) {
      const a = (i / NODES) * Math.PI * 2;
      o.position.set(Math.cos(a) * OUTER, 0, Math.sin(a) * OUTER);
      o.rotation.set(0, a, 0);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
      m.setColorAt(i, i % 3 === 0 ? VIOLET : CYAN);
    }
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, []);

  return (
    <>
      <instancedMesh ref={mesh} args={[undefined, undefined, NODES]}>
        <octahedronGeometry args={[0.22, 0]} />
        <meshStandardMaterial emissive="#3fe0ff" emissiveIntensity={0.35} roughness={0.3} metalness={0.4} />
      </instancedMesh>
      {/* the faint outer track the systems sit on */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[OUTER, 0.008, 6, 128]} />
        <meshBasicMaterial color="#1b2854" transparent opacity={0.9} />
      </mesh>
    </>
  );
}

/** A ring that pings: one mixer, one clip, reset on each crossing. */
function usePing(color: THREE.Color, radius: number) {
  const mesh = useMemo(() => {
    const m = new THREE.Mesh(
      new THREE.RingGeometry(radius - 0.035, radius, 128),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    m.rotation.x = -Math.PI / 2;
    return m;
  }, [color, radius]);

  const { mixer, action } = useMemo(() => {
    const clip = new THREE.AnimationClip("ping", 1.1, [
      new THREE.VectorKeyframeTrack(".scale", [0, 1.1], [1, 1, 1, 1.22, 1.22, 1.22]),
      new THREE.NumberKeyframeTrack(".material.opacity", [0, 0.12, 1.1], [0, 0.85, 0]),
    ]);
    const mx = new THREE.AnimationMixer(mesh);
    const ac = mx.clipAction(clip);
    ac.setLoop(THREE.LoopOnce, 1);
    ac.clampWhenFinished = true;
    return { mixer: mx, action: ac };
  }, [mesh]);

  useEffect(
    () => () => {
      mixer.stopAllAction();
      mixer.uncacheRoot(mesh);
      mesh.geometry.dispose();
      (mesh.material as THREE.Material).dispose();
    },
    [mixer, mesh]
  );

  return { mesh, mixer, fire: () => action.reset().play() };
}

type Packet = { a: number; r: number; v: number; twist: number };

/** Each packet: source angle, radius along its path, speed, spiral twist. */
function seedPackets(): Packet[] {
  return Array.from({ length: PACKETS }, (_, i) => ({
    a: Math.random() * Math.PI * 2,
    r: OUTER - (i / PACKETS) * (OUTER - 0.4),
    v: 0.9 + Math.random() * 0.9,
    twist: 0.35 + Math.random() * 0.4,
  }));
}

function Gates() {
  const rings = useRef<THREE.Group>(null);
  const pingA = usePing(CYAN, GATES[0]);
  const pingB = usePing(LILAC, GATES[1]);
  const pingC = usePing(CYAN, GATES[2]);
  const pings = [pingA, pingB, pingC];
  const packetMesh = useRef<THREE.InstancedMesh>(null);

  // Simulation state lives in a ref, created on the first frame: random
  // seeds are not allowed during render, and useFrame mutates it every frame.
  const sim = useRef<{ packets: Packet[]; o: THREE.Object3D; lastFire: number[] } | null>(null);

  useFrame(({ clock }, dt) => {
    const d = Math.min(dt, 0.05);
    const t = clock.elapsedTime;
    pings.forEach((p) => p.mixer.update(d));

    const g = rings.current;
    if (g) {
      g.children.forEach((c, i) => {
        c.rotation.z += d * (i % 2 ? -0.12 : 0.18);
      });
    }

    sim.current ??= { packets: seedPackets(), o: new THREE.Object3D(), lastFire: [0, 0, 0] };
    const { packets: state, o, lastFire } = sim.current;
    const m = packetMesh.current;
    if (!m) return;
    for (let i = 0; i < state.length; i++) {
      const p = state[i];
      const prev = p.r;
      p.r -= p.v * d;
      // Crossing a gate radius sends that gate's ping (throttled per gate).
      for (let k = 0; k < GATES.length; k++) {
        if (prev > GATES[k] && p.r <= GATES[k] && t - lastFire[k] > 0.28) {
          lastFire[k] = t;
          pings[k].fire();
        }
      }
      if (p.r < 0.35) {
        p.r = OUTER;
        p.a = (Math.floor(Math.random() * NODES) / NODES) * Math.PI * 2;
      }
      const ang = p.a + (OUTER - p.r) * p.twist;
      o.position.set(Math.cos(ang) * p.r, Math.sin(t * 2 + i) * 0.04, Math.sin(ang) * p.r);
      const s = 0.05 + (1 - p.r / OUTER) * 0.05;
      o.scale.setScalar(s / 0.06);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <>
      <group ref={rings}>
        {GATES.map((r, i) => (
          <mesh key={r} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[r, i === 2 ? 0.022 : 0.014, 8, 160, Math.PI * (i === 1 ? 1.72 : 1.86)]} />
            <meshBasicMaterial color={i === 1 ? LILAC : CYAN} transparent opacity={0.75} />
          </mesh>
        ))}
      </group>
      {pings.map((p, i) => (
        <primitive key={i} object={p.mesh} />
      ))}
      <instancedMesh ref={packetMesh} args={[undefined, undefined, PACKETS]}>
        <sphereGeometry args={[0.035, 10, 10]} />
        <meshBasicMaterial color="#e9fbff" transparent opacity={0.95} blending={THREE.AdditiveBlending} depthWrite={false} />
      </instancedMesh>
    </>
  );
}

function Core() {
  const shell = useRef<THREE.Mesh>(null);
  const inner = useRef<THREE.Mesh>(null);
  useFrame(({ clock }, dt) => {
    const d = Math.min(dt, 0.05);
    if (shell.current) {
      shell.current.rotation.y += d * 0.35;
      shell.current.rotation.x += d * 0.12;
    }
    if (inner.current) inner.current.scale.setScalar(0.92 + Math.sin(clock.elapsedTime * 1.6) * 0.06);
  });
  return (
    <group position={[0, 0.15, 0]}>
      <mesh ref={shell}>
        <icosahedronGeometry args={[0.85, 1]} />
        <meshBasicMaterial color="#3fe0ff" wireframe transparent opacity={0.55} />
      </mesh>
      <mesh ref={inner}>
        <icosahedronGeometry args={[0.48, 2]} />
        <meshStandardMaterial color="#7354f5" emissive="#7354f5" emissiveIntensity={0.9} roughness={0.25} />
      </mesh>
    </group>
  );
}
