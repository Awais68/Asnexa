"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface Props {
  running: boolean;
  onReady: () => void;
}

/** Faceted glass core with two orbit rings and drifting data points. */
export default function GlassScene({ running, onReady }: Props) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      frameloop={running ? "always" : "demand"}
      camera={{ position: [0, 0, 6.2], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ position: "absolute", inset: 0 }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 5, 3]} intensity={2.2} color="#ffffff" />
      <pointLight position={[-3, -1, 2]} intensity={14} color="#b9a4ff" />
      <pointLight position={[3, -3, -2]} intensity={10} color="#6aa8ff" />
      <Core onReady={onReady} />
    </Canvas>
  );
}

function Core({ onReady }: { onReady: () => void }) {
  const group = useRef<THREE.Group>(null);
  const crystal = useRef<THREE.Mesh>(null);
  const shell = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const dots = useRef<THREE.Points>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    onReady();
    const move = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [onReady]);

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

  return (
    <group ref={group}>
      <mesh ref={crystal}>
        <icosahedronGeometry args={[1.05, 0]} />
        <meshPhysicalMaterial
          color="#cfc2ff"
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
          opacity={0.92}
          flatShading
        />
      </mesh>
      <mesh ref={shell}>
        <icosahedronGeometry args={[1.42, 1]} />
        <meshBasicMaterial color="#b9a4ff" wireframe transparent opacity={0.16} />
      </mesh>
      <mesh ref={ringA} rotation={[Math.PI / 2.3, 0.2, 0]}>
        <torusGeometry args={[2.0, 0.012, 12, 160]} />
        <meshBasicMaterial color="#d8ccff" transparent opacity={0.55} />
      </mesh>
      <mesh ref={ringB} rotation={[Math.PI / 1.7, -0.5, 0.3]}>
        <torusGeometry args={[2.45, 0.008, 12, 160]} />
        <meshBasicMaterial color="#8fb8ff" transparent opacity={0.35} />
      </mesh>
      <points ref={dots}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.03} color="#e9e1ff" transparent opacity={0.75} sizeAttenuation />
      </points>
    </group>
  );
}
