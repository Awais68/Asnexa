"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const VIOLET = "#7c6cff";
const BLUE = "#4a90ff";
const AMBER = "#ffb454";

/** Slowly counter-rotating orbital rings around the core. */
function Rings() {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    g.rotation.y += delta * 0.14;
    g.rotation.x += delta * 0.05;
  });

  const rings = useMemo(
    () => [
      { radius: 2.05, tube: 0.006, color: VIOLET, rot: [1.2, 0, 0.4] },
      { radius: 2.45, tube: 0.005, color: BLUE, rot: [0.5, 0.8, 0] },
      { radius: 2.9, tube: 0.004, color: AMBER, rot: [1.9, 0.3, 1.1] },
    ],
    []
  );

  return (
    <group ref={group}>
      {rings.map((r) => (
        <mesh
          key={r.radius}
          rotation={r.rot as unknown as [number, number, number]}
        >
          <torusGeometry args={[r.radius, r.tube, 8, 160]} />
          <meshBasicMaterial color={r.color} transparent opacity={0.55} />
        </mesh>
      ))}
    </group>
  );
}

/** Wireframe "model core" that breathes with the clock. */
function Core() {
  const mesh = useRef<THREE.Mesh>(null);
  const inner = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (mesh.current) {
      mesh.current.rotation.y += delta * 0.1;
      mesh.current.rotation.x = Math.sin(t * 0.25) * 0.18;
      mesh.current.scale.setScalar(1 + Math.sin(t * 0.8) * 0.025);
    }
    if (inner.current) {
      inner.current.rotation.y -= delta * 0.22;
      inner.current.rotation.z += delta * 0.08;
    }
  });

  return (
    <group>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.5, 2]} />
        <meshBasicMaterial color={VIOLET} wireframe transparent opacity={0.28} />
      </mesh>
      <mesh ref={inner}>
        <octahedronGeometry args={[0.75, 0]} />
        <meshBasicMaterial color={BLUE} wireframe transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

/** Token halo: particles drifting outward from the core, like generated tokens. */
function Halo({ count = 1200 }: { count?: number }) {
  const points = useRef<THREE.Points>(null);
  const { pointer } = useThree();

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [new THREE.Color(VIOLET), new THREE.Color(BLUE), new THREE.Color(AMBER)];

    for (let i = 0; i < count; i++) {
      // eslint-disable-next-line react-hooks/purity -- one-time random scatter inside useMemo; stable across renders
      const r = 1.9 + Math.random() * 3.4;
      // eslint-disable-next-line react-hooks/purity -- one-time random scatter inside useMemo; stable across renders
      const theta = Math.random() * Math.PI * 2;
      // eslint-disable-next-line react-hooks/purity -- one-time random scatter inside useMemo; stable across renders
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      positions[i * 3 + 2] = r * Math.cos(phi);

      // Amber stays rare so the violet/blue signal keeps the lead.
      const c = palette[i % 11 === 0 ? 2 : i % 2];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    return { positions, colors };
  }, [count]);

  useFrame((state, delta) => {
    const p = points.current;
    if (!p) return;
    p.rotation.y -= delta * 0.03;
    p.rotation.x += (pointer.y * 0.2 - p.rotation.x) * 0.025;
    p.rotation.z += (pointer.x * 0.12 - p.rotation.z) * 0.025;
    p.position.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.1;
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
        size={0.026}
        vertexColors
        transparent
        opacity={0.9}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/** Camera drift so the composition never sits perfectly still. */
function CameraDrift() {
  const { camera, pointer } = useThree();
  useFrame(() => {
    // eslint-disable-next-line react-hooks/immutability -- r3f camera is meant to be mutated inside useFrame
    camera.position.x += (pointer.x * 0.6 - camera.position.x) * 0.02;
    camera.position.y += (pointer.y * 0.4 - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

/**
 * Hero visual for the Generative AI page: a wireframe model core inside a token
 * halo. Decorative only, never interactive, never focusable.
 */
export default function GenaiCore() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7], fov: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
      aria-hidden="true"
    >
      <CameraDrift />
      <Core />
      <Rings />
      <Halo />
    </Canvas>
  );
}
