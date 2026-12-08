"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Home hero backdrop: an "agent mesh" drifting behind the copy.
 *
 * - ~90 nodes scattered across a wide, shallow field, each wired to its two
 *   nearest neighbours.
 * - Pulses run along every edge (fragment shader, one clock uniform), so the
 *   network reads as agents handing work to each other.
 * - Seven hub nodes send out a ring "ping" on a loop: a keyframed
 *   AnimationClip (scale + opacity) played through one AnimationMixer, one
 *   action per ring with a staggered start so they never fire together.
 * - The whole field leans toward the pointer with frame-rate-independent
 *   damping.
 *
 * Decorative only: no textures, no post FX, additive blending over the
 * photograph and its scrim.
 */
export default function HeroNetworkScene({ running, onReady }: { running: boolean; onReady: () => void }) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      frameloop={running ? "always" : "demand"}
      camera={{ position: [0, 0, 12], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ position: "absolute", inset: 0 }}
      onCreated={() => requestAnimationFrame(onReady)}
    >
      <Network running={running} />
    </Canvas>
  );
}

const COUNT = 90;
const HUBS = 7;
const FIELD_W = 26;
const FIELD_H = 10;

/** Deterministic PRNG so the server-free first render and every remount match. */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function buildGraph() {
  const r = rng(20261208);
  const nodes: THREE.Vector3[] = [];
  for (let i = 0; i < COUNT; i++) {
    nodes.push(new THREE.Vector3((r() - 0.5) * FIELD_W, (r() - 0.5) * FIELD_H, (r() - 0.5) * 5 - 1));
  }
  const seen = new Set<string>();
  const edges: [number, number][] = [];
  nodes.forEach((a, i) => {
    nodes
      .map((b, j) => ({ j, d: a.distanceTo(b) }))
      .filter((x) => x.j !== i && x.d < 5.5)
      .sort((x, y) => x.d - y.d)
      .slice(0, 2)
      .forEach(({ j }) => {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (!seen.has(key)) {
          seen.add(key);
          edges.push([i, j]);
        }
      });
  });
  return { nodes, edges };
}

const nodeVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPixel;
  attribute float aSeed;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vAlpha = 0.55 + 0.45 * sin(uTime * 1.6 + aSeed * 6.2831);
    gl_PointSize = uPixel * (12.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;
const nodeFragment = /* glsl */ `
  varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = dot(c, c);
    if (d > 0.25) discard;
    float core = 1.0 - smoothstep(0.0, 0.25, d);
    gl_FragColor = vec4(0.82, 0.78, 1.0, vAlpha * core);
  }
`;
const edgeVertex = /* glsl */ `
  attribute float aT;
  attribute float aOffset;
  varying float vT;
  varying float vOffset;
  void main() {
    vT = aT;
    vOffset = aOffset;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const edgeFragment = /* glsl */ `
  uniform float uTime;
  varying float vT;
  varying float vOffset;
  void main() {
    float head = fract(uTime * 0.28 + vOffset);
    float d = head - vT;
    float pulse = d >= 0.0 ? exp(-d * 10.0) : 0.0;
    vec3 base = vec3(0.72, 0.64, 1.0);
    vec3 hot = vec3(0.45, 0.92, 1.0);
    gl_FragColor = vec4(mix(base, hot, pulse), 0.16 + pulse * 0.8);
  }
`;

/** One ping: the ring grows 1x -> 3.2x while fading out, then rests. */
function pingClip() {
  const times = [0, 1.6, 3.2];
  return new THREE.AnimationClip("ping", 3.2, [
    new THREE.VectorKeyframeTrack(".scale", times, [1, 1, 1, 3.2, 3.2, 3.2, 3.2, 3.2, 3.2]),
    new THREE.NumberKeyframeTrack(".material.opacity", times, [0.75, 0, 0]),
  ]);
}

function Network({ running }: { running: boolean }) {
  const group = useRef<THREE.Group>(null);
  const viewport = useThree((s) => s.viewport);
  const { nodes, edges } = useMemo(() => buildGraph(), []);

  const nodeGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(nodes.length * 3);
    const seed = new Float32Array(nodes.length);
    nodes.forEach((n, i) => {
      pos.set([n.x, n.y, n.z], i * 3);
      seed[i] = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    });
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    return g;
  }, [nodes]);

  const edgeGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(edges.length * 6);
    const t = new Float32Array(edges.length * 2);
    const off = new Float32Array(edges.length * 2);
    edges.forEach(([a, b], k) => {
      pos.set([nodes[a].x, nodes[a].y, nodes[a].z, nodes[b].x, nodes[b].y, nodes[b].z], k * 6);
      t.set([0, 1], k * 2);
      const o = (k * 0.6180339) % 1;
      off.set([o, o], k * 2);
    });
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aT", new THREE.BufferAttribute(t, 1));
    g.setAttribute("aOffset", new THREE.BufferAttribute(off, 1));
    return g;
  }, [nodes, edges]);

  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uPixel: { value: 3.2 } }), []);
  const edgeUniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
  const nodeMat = useRef<THREE.ShaderMaterial>(null);
  const edgeMat = useRef<THREE.ShaderMaterial>(null);
  const clock = useRef(0);

  // Hubs: every 13th node gets a solid core and a pinging ring.
  const hubs = useMemo(() => nodes.filter((_, i) => i % 13 === 0).slice(0, HUBS), [nodes]);
  const ringGeo = useMemo(() => new THREE.RingGeometry(0.22, 0.27, 48), []);
  const coreGeo = useMemo(() => new THREE.CircleGeometry(0.11, 24), []);
  const coreMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: 0xd8ccff, transparent: true, opacity: 0.95, depthWrite: false }),
    [],
  );
  // Each ring owns its material: the clip animates `.material.opacity` per ring.
  const rings = useMemo(
    () =>
      hubs.map((h) => {
        const mesh = new THREE.Mesh(
          ringGeo,
          new THREE.MeshBasicMaterial({
            color: 0x7fe8ff,
            transparent: true,
            opacity: 0,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
            side: THREE.DoubleSide,
          }),
        );
        mesh.position.copy(h);
        return mesh;
      }),
    [hubs, ringGeo],
  );

  const mixer = useMemo(() => new THREE.AnimationMixer(new THREE.Object3D()), []);
  useEffect(() => {
    const clip = pingClip();
    const actions = rings.map((ring, i) => {
      const action = mixer.clipAction(clip, ring);
      action.time = (i / rings.length) * clip.duration; // stagger the pings
      action.play();
      return action;
    });
    return () => {
      actions.forEach((a) => a.stop());
      rings.forEach((ring) => {
        mixer.uncacheRoot(ring);
        (ring.material as THREE.Material).dispose();
      });
    };
  }, [mixer, rings]);

  useEffect(
    () => () => {
      nodeGeo.dispose();
      edgeGeo.dispose();
      ringGeo.dispose();
      coreGeo.dispose();
      coreMat.dispose();
    },
    [nodeGeo, edgeGeo, ringGeo, coreGeo, coreMat],
  );

  useFrame((state, delta) => {
    if (!running || !group.current || !nodeMat.current || !edgeMat.current) return;
    const dt = Math.min(delta, 0.05); // keep a returning tab from jumping
    clock.current += dt;
    const t = clock.current;
    nodeMat.current.uniforms.uTime.value = t;
    edgeMat.current.uniforms.uTime.value = t;
    mixer.update(dt);
    // Lean toward the pointer, plus a slow idle sway.
    const g = group.current;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, state.pointer.x * 0.12 + Math.sin(t * 0.15) * 0.05, 2.5, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -state.pointer.y * 0.08, 2.5, dt);
  });

  // Grow the field (uniformly, so the hub rings stay round) until it covers
  // the viewport edge to edge on wide screens.
  const scale = Math.max(1, viewport.width / (FIELD_W * 0.9), viewport.height / (FIELD_H * 0.9));

  return (
    <group ref={group}>
      <group scale={scale}>
        <lineSegments geometry={edgeGeo}>
          <shaderMaterial
            ref={edgeMat}
            vertexShader={edgeVertex}
            fragmentShader={edgeFragment}
            uniforms={edgeUniforms}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </lineSegments>
        <points geometry={nodeGeo}>
          <shaderMaterial
            ref={nodeMat}
            vertexShader={nodeVertex}
            fragmentShader={nodeFragment}
            uniforms={uniforms}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>
        {hubs.map((h, i) => (
          <mesh key={i} geometry={coreGeo} material={coreMat} position={h} />
        ))}
        {rings.map((ring, i) => (
          <primitive key={i} object={ring} />
        ))}
      </group>
    </group>
  );
}
