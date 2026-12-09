"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const COLS = 140;
const ROWS = 70;

const vertex = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  attribute float aSeed;
  varying float vHeight;
  varying float vFade;

  void main() {
    vec3 p = position;
    float t = uTime * 0.6;
    // Layered travelling waves: the "signal" rolling across the deck.
    float h = sin(p.x * 0.55 + t) * 0.35
            + sin(p.z * 0.8 - t * 1.3) * 0.25
            + sin((p.x + p.z) * 0.35 + t * 0.7) * 0.3;
    // Pointer ripple: a soft bump that follows the cursor.
    float d = distance(p.xz, uPointer);
    h += exp(-d * d * 0.18) * 0.9 * (0.6 + 0.4 * sin(t * 3.0 - d * 2.0));
    p.y += h;
    vHeight = h;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (2.2 + aSeed * 1.6) * (9.0 / -mv.z);
    // Fade the far edge into the canvas so the plane has no hard horizon.
    vFade = smoothstep(-26.0, -6.0, mv.z);
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uLow;
  uniform vec3 uHigh;
  varying float vHeight;
  varying float vFade;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float r = length(c);
    if (r > 0.5) discard;
    float glow = smoothstep(0.5, 0.0, r);
    // Violet in the troughs, amber only on the highest crests.
    vec3 col = mix(uLow, uHigh, smoothstep(0.55, 1.25, vHeight));
    gl_FragColor = vec4(col, glow * vFade * 0.9);
  }
`;

function WaveField() {
  const material = useRef<THREE.ShaderMaterial>(null);
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  const target = useMemo(() => new THREE.Vector2(), []);

  const { positions, seeds } = useMemo(() => {
    const positions = new Float32Array(COLS * ROWS * 3);
    const seeds = new Float32Array(COLS * ROWS);
    let i = 0;
    for (let z = 0; z < ROWS; z++) {
      for (let x = 0; x < COLS; x++) {
        positions[i * 3] = (x / (COLS - 1) - 0.5) * 28;
        positions[i * 3 + 1] = 0;
        positions[i * 3 + 2] = (z / (ROWS - 1) - 0.5) * 18;
        // Deterministic jitter keeps renders pure.
        seeds[i] = (Math.sin(i * 12.9898) * 43758.5453) % 1;
        if (seeds[i] < 0) seeds[i] += 1;
        i++;
      }
    }
    return { positions, seeds };
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uLow: { value: new THREE.Color("#7c6cff") },
      uHigh: { value: new THREE.Color("#ffb454") },
    }),
    [],
  );

  useFrame((state, delta) => {
    const mat = material.current;
    if (!mat) return;
    mat.uniforms.uTime.value = state.clock.elapsedTime;
    // Map the pointer onto the plane and ease toward it.
    target.set(pointer.x * 12, -pointer.y * 6 + 2);
    (mat.uniforms.uPointer.value as THREE.Vector2).lerp(target, 0.06);
    const g = group.current;
    if (g) g.rotation.y += (pointer.x * 0.08 - g.rotation.y) * Math.min(1, delta * 2);
  });

  return (
    <group ref={group} rotation={[0.08, 0, 0]} position={[0, -2.2, 0]}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} />
        </bufferGeometry>
        <shaderMaterial
          ref={material}
          vertexShader={vertex}
          fragmentShader={fragment}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

function OrbitRings() {
  const group = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    g.rotation.z += delta * 0.05;
    g.position.y = 1.4 + Math.sin(state.clock.elapsedTime * 0.5) * 0.15;
  });
  return (
    <group ref={group} position={[5.5, 1.4, -3]} rotation={[1.1, 0.3, 0]}>
      {[2.4, 3.1, 3.8].map((r, i) => (
        <mesh key={r} rotation={[0, 0, i * 0.6]}>
          <torusGeometry args={[r, 0.006, 6, 160]} />
          <meshBasicMaterial
            color={i === 1 ? "#ffb454" : "#7c6cff"}
            transparent
            opacity={i === 1 ? 0.35 : 0.22}
          />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Hero backdrop for /projects: a field of points rolling like a signal
 * across a control deck, rippling under the cursor, with slow orbit rings.
 */
export default function SignalWave() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 2.4, 9], fov: 55 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
      aria-hidden="true"
    >
      <WaveField />
      <OrbitRings />
    </Canvas>
  );
}
