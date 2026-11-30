"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

function Orb({ accent, secondary }: { accent: string; secondary: string }) {
  const group = useRef<THREE.Group>(null);
  const mesh = useRef<THREE.Mesh>(null);
  const wire = useRef<THREE.Mesh>(null);
  const particles = useRef<THREE.Points>(null);

  const particlePos = useMemo(() => {
    const count = 120;
    const arr = new Float32Array(count * 3);
    let seed = 42;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < count; i++) {
      const r = 1.8 + rand() * 1.6;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y = t * 0.12;
      group.current.rotation.x = Math.sin(t * 0.08) * 0.08;
      group.current.position.y = Math.sin(t * 0.4) * 0.08;
    }
    if (mesh.current) mesh.current.rotation.y = t * 0.18;
    if (wire.current) {
      wire.current.rotation.y = -t * 0.1;
      wire.current.rotation.z = t * 0.06;
    }
    if (particles.current) particles.current.rotation.y = t * 0.03;
  });

  const accentColor = useMemo(() => new THREE.Color(accent), [accent]);
  const secColor = useMemo(() => new THREE.Color(secondary), [secondary]);

  return (
    <group ref={group} position={[1.8, 0, 0]}>
      <ambientLight intensity={0.5} />
      <pointLight position={[3, 3, 3]} intensity={18} color={accent} />
      <pointLight position={[-3, -2, 2]} intensity={8} color={secondary} />

      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshPhysicalMaterial
          color={accentColor}
          transparent
          opacity={0.18}
          roughness={0.05}
          metalness={0.1}
          transmission={0.6}
          thickness={0.8}
          clearcoat={1}
        />
      </mesh>

      <mesh ref={wire}>
        <icosahedronGeometry args={[1.35, 1]} />
        <meshBasicMaterial color={secColor} wireframe transparent opacity={0.22} />
      </mesh>

      <mesh>
        <torusGeometry args={[1.75, 0.008, 16, 120]} />
        <meshBasicMaterial color={accentColor} transparent opacity={0.35} />
      </mesh>
      <mesh rotation={[Math.PI / 2.5, 0.4, 0]}>
        <torusGeometry args={[2.05, 0.006, 16, 120]} />
        <meshBasicMaterial color={secColor} transparent opacity={0.2} />
      </mesh>

      <points ref={particles}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePos, 3]} />
        </bufferGeometry>
        <pointsMaterial color={accentColor} size={0.025} transparent opacity={0.7} sizeAttenuation />
      </points>
    </group>
  );
}

export function IndustryScene({ accent, secondary }: { accent: string; secondary: string }) {
  const [ok, setOk] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOk(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0">
      {ok && (
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 7], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
          style={{ pointerEvents: "none" }}
        >
          <Orb accent={accent} secondary={secondary} />
        </Canvas>
      )}
    </div>
  );
}
