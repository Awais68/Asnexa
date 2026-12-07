"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

type FieldProps = {
  /** Hex colors cycled across the particles. */
  colors?: [string, string, string];
  count?: number;
  /** Radius of the sphere the particles are scattered through. */
  radius?: number;
  /** Adds a slowly rotating wireframe shell behind the particles. */
  shell?: boolean;
};

function Particles({
  colors = ["#7c6cff", "#4a90ff", "#3ddc97"],
  count = 900,
  radius = 4.2,
}: FieldProps) {
  const points = useRef<THREE.Points>(null);
  const { pointer } = useThree();

  const { positions, pointColors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const pointColors = new Float32Array(count * 3);
    const palette = colors.map((c) => new THREE.Color(c));

    for (let i = 0; i < count; i++) {
      // Even-ish spherical scatter, denser toward the shell.
      // eslint-disable-next-line react-hooks/purity -- one-time random scatter inside useMemo; stable across renders
      const r = radius * Math.cbrt(0.25 + Math.random() * 0.75);
      // eslint-disable-next-line react-hooks/purity -- one-time random scatter inside useMemo; stable across renders
      const theta = Math.random() * Math.PI * 2;
      // eslint-disable-next-line react-hooks/purity -- one-time random scatter inside useMemo; stable across renders
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.6;
      positions[i * 3 + 2] = r * Math.cos(phi);

      const c = palette[i % palette.length];
      pointColors[i * 3] = c.r;
      pointColors[i * 3 + 1] = c.g;
      pointColors[i * 3 + 2] = c.b;
    }
    return { positions, pointColors };
  }, [colors, count, radius]);

  useFrame((state, delta) => {
    const p = points.current;
    if (!p) return;
    p.rotation.y += delta * 0.045;
    // Gentle pointer parallax.
    p.rotation.x += (pointer.y * 0.18 - p.rotation.x) * 0.03;
    p.position.x += (pointer.x * 0.35 - p.position.x) * 0.03;
    const t = state.clock.elapsedTime;
    p.position.y = Math.sin(t * 0.35) * 0.12;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={positions.length / 3}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[pointColors, 3]}
          count={pointColors.length / 3}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.028}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Shell({ color = "#7c6cff" }: { color?: string }) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const m = mesh.current;
    if (!m) return;
    m.rotation.y += delta * 0.08;
    m.rotation.z += delta * 0.02;
    const s = 1 + Math.sin(state.clock.elapsedTime * 0.6) * 0.02;
    m.scale.setScalar(s);
  });

  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[2.6, 1]} />
      <meshBasicMaterial color={color} wireframe transparent opacity={0.12} />
    </mesh>
  );
}

/**
 * Ambient WebGL backdrop: a drifting particle cloud with an optional wireframe
 * shell. Rendered behind content, never interactive, never focusable.
 */
export default function ParticleField({
  colors,
  count = 900,
  radius = 4.2,
  shell = true,
}: FieldProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6], fov: 55 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
      aria-hidden="true"
    >
      <Particles colors={colors} count={count} radius={radius} />
      {shell && <Shell color={colors?.[0]} />}
    </Canvas>
  );
}
