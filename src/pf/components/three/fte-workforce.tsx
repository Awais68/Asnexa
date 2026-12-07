"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const VIOLET = "#7c6cff";
const BLUE = "#4a90ff";
const AMBER = "#ffb454";
const TEAL = "#3ddc97";

/** How many agent nodes sit on the ring, one per "role" on the page. */
const NODES = 7;
const RING_RADIUS = 2.75;

/** Fixed positions on a tilted ring; the whole group rotates, so these stay put. */
function useRingPoints() {
  return useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < NODES; i++) {
      const a = (i / NODES) * Math.PI * 2;
      pts.push(
        new THREE.Vector3(
          Math.cos(a) * RING_RADIUS,
          Math.sin(a * 2) * 0.28,
          Math.sin(a) * RING_RADIUS
        )
      );
    }
    return pts;
  }, []);
}

/** The supervisor core, a wireframe shell breathing around a solid centre. */
function Core() {
  const shell = useRef<THREE.Mesh>(null);
  const inner = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (shell.current) {
      shell.current.rotation.y += delta * 0.12;
      shell.current.rotation.x = Math.sin(t * 0.22) * 0.16;
      shell.current.scale.setScalar(1 + Math.sin(t * 0.9) * 0.03);
    }
    if (inner.current) {
      inner.current.rotation.y -= delta * 0.3;
      inner.current.rotation.z += delta * 0.1;
    }
  });

  return (
    <group>
      <mesh ref={shell}>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshBasicMaterial color={VIOLET} wireframe transparent opacity={0.32} />
      </mesh>
      <mesh ref={inner}>
        <octahedronGeometry args={[0.52, 0]} />
        <meshBasicMaterial color={BLUE} wireframe transparent opacity={0.62} />
      </mesh>
    </group>
  );
}

/** Spokes from the core out to each agent node. */
function Spokes({ points }: { points: THREE.Vector3[] }) {
  const geometry = useMemo(() => {
    const verts: number[] = [];
    for (const p of points) {
      verts.push(0, 0, 0, p.x, p.y, p.z);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
    return g;
  }, [points]);

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial color={VIOLET} transparent opacity={0.16} />
    </lineSegments>
  );
}

/** The ring the agent nodes sit on, one thin torus, tilted with the group. */
function Ring() {
  return (
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[RING_RADIUS, 0.004, 8, 180]} />
      <meshBasicMaterial color={BLUE} transparent opacity={0.34} />
    </mesh>
  );
}

/** One agent node: a small octahedron that pulses on its own phase. */
function AgentNode({
  position,
  index,
}: {
  position: THREE.Vector3;
  index: number;
}) {
  const mesh = useRef<THREE.Mesh>(null);
  // Amber is the rare highlight, one node in seven carries it.
  const color = index === 2 ? AMBER : index % 3 === 0 ? TEAL : BLUE;

  useFrame((state, delta) => {
    const m = mesh.current;
    if (!m) return;
    const t = state.clock.elapsedTime + index * 0.9;
    m.rotation.y += delta * 0.5;
    m.rotation.x += delta * 0.2;
    m.scale.setScalar(1 + Math.sin(t * 1.6) * 0.14);
  });

  return (
    <mesh ref={mesh} position={position}>
      <octahedronGeometry args={[0.19, 0]} />
      <meshBasicMaterial color={color} wireframe transparent opacity={0.85} />
    </mesh>
  );
}

/**
 * Task pulses travelling core → node → core, so the ring reads as work being
 * dispatched and reported back rather than as static decoration.
 */
function Pulses({ points }: { points: THREE.Vector3[] }) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    g.children.forEach((child, i) => {
      const p = points[i];
      // Triangle wave: 0 → 1 → 0, each spoke on its own phase and speed.
      const raw = (t * (0.22 + (i % 3) * 0.05) + i / points.length) % 1;
      const k = raw < 0.5 ? raw * 2 : (1 - raw) * 2;
      child.position.set(p.x * k, p.y * k, p.z * k);
      const s = 0.5 + Math.sin(k * Math.PI) * 0.9;
      child.scale.setScalar(s);
    });
  });

  return (
    <group ref={group}>
      {points.map((_, i) => (
        <mesh key={i}>
          <sphereGeometry args={[0.045, 8, 8]} />
          <meshBasicMaterial
            color={i === 2 ? AMBER : VIOLET}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}
    </group>
  );
}

/** Ambient dust so the space around the ring is not empty. */
function Dust({ count = 700 }: { count?: number }) {
  const points = useRef<THREE.Points>(null);
  const { pointer } = useThree();

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      new THREE.Color(VIOLET),
      new THREE.Color(BLUE),
      new THREE.Color(TEAL),
    ];

    for (let i = 0; i < count; i++) {
      // eslint-disable-next-line react-hooks/purity -- one-time random scatter inside useMemo; stable across renders
      const r = 2.2 + Math.random() * 3.6;
      // eslint-disable-next-line react-hooks/purity -- one-time random scatter inside useMemo; stable across renders
      const theta = Math.random() * Math.PI * 2;
      // eslint-disable-next-line react-hooks/purity -- one-time random scatter inside useMemo; stable across renders
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.55;
      positions[i * 3 + 2] = r * Math.cos(phi);

      const c = palette[i % 3];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    return { positions, colors };
  }, [count]);

  useFrame((state, delta) => {
    const p = points.current;
    if (!p) return;
    p.rotation.y -= delta * 0.028;
    p.rotation.x += (pointer.y * 0.16 - p.rotation.x) * 0.02;
    p.position.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.1;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.024}
        vertexColors
        transparent
        opacity={0.75}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/** The whole workforce, slowly turning like a shift rota. */
function Workforce() {
  const group = useRef<THREE.Group>(null);
  const points = useRingPoints();

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    g.rotation.y += delta * 0.11;
  });

  return (
    <group ref={group} rotation={[0.42, 0, 0.12]}>
      <Ring />
      <Spokes points={points} />
      <Pulses points={points} />
      {points.map((p, i) => (
        <AgentNode key={i} position={p} index={i} />
      ))}
    </group>
  );
}

function CameraDrift() {
  const { camera, pointer } = useThree();
  useFrame(() => {
    // eslint-disable-next-line react-hooks/immutability -- r3f camera is meant to be mutated inside useFrame
    camera.position.x += (pointer.x * 0.7 - camera.position.x) * 0.02;
    camera.position.y += (pointer.y * 0.45 - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

/**
 * Hero visual for the Digital FTE page: a supervisor core dispatching work to a
 * ring of agent nodes and receiving it back. Decorative only, never
 * interactive, never focusable.
 */
export default function FteWorkforce() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7.2], fov: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
      aria-hidden="true"
    >
      <CameraDrift />
      <Core />
      <Workforce />
      <Dust />
    </Canvas>
  );
}
