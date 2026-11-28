"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { CAMERA, CORE_RADIUS, NODE_RADIUS, ORBIT_SPEED, capabilityNodes, orbitPoint } from "./hero-geometry";

interface Props {
  running: boolean;
  labels: RefObject<Record<string, HTMLElement | null>>;
  onReady: () => void;
}

/**
 * Signature hero scene: a translucent lilac core turning on its vertical axis,
 * with matte clay capability nodes orbiting on a shallow ellipse. Labels are
 * HTML elements outside the canvas, positioned from projected coordinates.
 */
export default function HeroScene({ running, labels, onReady }: Props) {
  return (
    <Canvas
      aria-hidden="true"
      flat
      dpr={[1, 1.75]}
      frameloop={running ? "always" : "demand"}
      camera={{ position: CAMERA.position, fov: CAMERA.fov, near: 0.1, far: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ position: "absolute", inset: 0 }}
      onCreated={({ camera }) => camera.lookAt(0, 0, 0)}
    >
      <ambientLight intensity={0.7} color="#f3eeff" />
      <hemisphereLight args={["#ffffff", "#b9a4ff", 0.7]} />
      <directionalLight position={[3, 5, 4]} intensity={1.5} />
      <directionalLight position={[-4, -2, -3]} intensity={0.5} color="#9fc6ff" />
      <Scene running={running} labels={labels} onReady={onReady} />
    </Canvas>
  );
}

function Scene({ running, labels, onReady }: Props) {
  const rig = useRef<THREE.Group>(null);
  const core = useRef<THREE.Group>(null);
  const nodeRefs = useRef<(THREE.Mesh | null)[]>([]);
  const spokes = useRef<THREE.BufferGeometry>(null);
  const time = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const readyFired = useRef(false);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  const { camera, invalidate } = useThree();

  const orbitLine = useMemo(() => {
    const pts = Array.from({ length: 97 }, (_, i) => new THREE.Vector3(...orbitPoint((i / 96) * Math.PI * 2)));
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, []);

  const dust = useMemo(() => {
    const count = 70;
    const arr = new Float32Array(count * 3);
    // Deterministic pseudo-random so renders stay pure and repeatable.
    let seed = 7;
    const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    for (let i = 0; i < count; i++) {
      const r = 1.6 + rand() * 1.6;
      const th = rand() * Math.PI * 2;
      arr[i * 3] = Math.cos(th) * r;
      arr[i * 3 + 1] = (rand() - 0.5) * 1.6;
      arr[i * 3 + 2] = Math.sin(th) * r * 0.6;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return g;
  }, []);

  const spokePositions = useMemo(() => new Float32Array(capabilityNodes.length * 6), []);

  // Subtle pointer response on fine pointers only. Never blocks scrolling.
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // Re-render a still frame when paused or resized.
  useEffect(() => {
    if (!running) invalidate();
  }, [running, invalidate]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (running) time.current += dt;
    const t = time.current;

    if (core.current) core.current.rotation.y = t * 0.3;
    if (rig.current && running) {
      rig.current.rotation.x += (pointer.current.y * 0.08 - rig.current.rotation.x) * 0.04;
      rig.current.rotation.z += (-pointer.current.x * 0.06 - rig.current.rotation.z) * 0.04;
    }

    const { height } = state.size;
    capabilityNodes.forEach((n, i) => {
      const [x, y, z] = orbitPoint(n.angle + t * ORBIT_SPEED);
      const mesh = nodeRefs.current[i];
      if (mesh) {
        mesh.position.set(x, y + Math.sin(t * 1.2 + i) * 0.04, z);
        mesh.rotation.y = t * 0.5 + i;
      }
      spokePositions.set([0, 0, 0, x, y, z], i * 6);

      const el = labels.current?.[n.id];
      if (el && mesh) {
        mesh.getWorldPosition(tmp);
        const depthNode = tmp.distanceTo(camera.position);
        tmp.y -= NODE_RADIUS * 1.15;
        tmp.project(camera);
        const px = (tmp.x * 0.5 + 0.5) * 100;
        const py = (1 - (tmp.y * 0.5 + 0.5)) * 100;
        el.style.left = `${px}%`;
        el.style.top = `${py + (8 / Math.max(height, 1)) * 100}%`;
        el.dataset.front = depthNode < camera.position.length() ? "true" : "false";
      }
    });
    if (spokes.current) {
      (spokes.current.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    }

    if (!readyFired.current) {
      readyFired.current = true;
      requestAnimationFrame(onReady);
    }
  });

  return (
    <group ref={rig}>
      {/* Core: translucent shell, faceted gem, equatorial ring */}
      <group ref={core}>
        <mesh renderOrder={2}>
          <sphereGeometry args={[CORE_RADIUS, 48, 48]} />
          <meshPhysicalMaterial
            color="#d6c9ff"
            transparent
            opacity={0.38}
            roughness={0.12}
            clearcoat={1}
            depthWrite={false}
          />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[CORE_RADIUS * 0.55, 0]} />
          <meshStandardMaterial color="#7d5cff" roughness={0.45} flatShading emissive="#3a1c9e" emissiveIntensity={0.35} />
        </mesh>
        <mesh rotation={[Math.PI / 2 - 0.25, 0, 0]}>
          <torusGeometry args={[CORE_RADIUS * 1.4, 0.012, 8, 96]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.75} />
        </mesh>
      </group>

      {/* Orbit path */}
      <lineLoop geometry={orbitLine}>
        <lineBasicMaterial color="#7c62e6" transparent opacity={0.35} />
      </lineLoop>

      {/* Hub-and-spoke connections */}
      <lineSegments>
        <bufferGeometry ref={spokes}>
          <bufferAttribute attach="attributes-position" args={[spokePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#7c62e6" transparent opacity={0.25} />
      </lineSegments>

      {/* Clay capability nodes */}
      {capabilityNodes.map((n, i) => (
        <mesh
          key={n.id}
          ref={(m) => {
            nodeRefs.current[i] = m;
          }}
        >
          <sphereGeometry args={[NODE_RADIUS, 32, 32]} />
          <meshStandardMaterial color={n.color} roughness={0.9} metalness={0} />
        </mesh>
      ))}

      <points geometry={dust}>
        <pointsMaterial color="#8f78ff" size={0.035} transparent opacity={0.55} sizeAttenuation />
      </points>
    </group>
  );
}
