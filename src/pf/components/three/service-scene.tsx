"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Hero WebGL scene shared by every /services/[slug] page.
 *
 * One canvas, six variants. Each service picks a variant so the six pages read
 * as one system without looking identical. Geometry counts are deliberately
 * small: the scene sits behind copy, it is not the subject.
 */
export type SceneVariant =
  | "swarm" // custom agents & automation — nodes wired into a mesh
  | "lattice" // Next.js SaaS — a structured, growing grid
  | "flow" // API development — packets travelling a knot
  | "orbit" // generative AI — a core with orbital shells
  | "stack" // CMS & e-commerce — stacked content layers
  | "compass"; // consulting & MVP — scanning rings

type Props = {
  variant: SceneVariant;
  /** Base accent hex; the scene derives its palette from it. */
  accent: string;
  className?: string;
};

const SECOND = "#4a90ff";
const THIRD = "#ffb454";

/* ── swarm ─────────────────────────────────────────────────── */

function Swarm({ accent }: { accent: string }) {
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  const { nodes, lines } = useMemo(() => {
    const count = 34;
    const nodes: THREE.Vector3[] = [];
    // Fibonacci sphere so the nodes never clump.
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      nodes.push(
        new THREE.Vector3(Math.cos(theta) * r, y, Math.sin(theta) * r).multiplyScalar(
          2.3
        )
      );
    }
    // Connect each node to its two nearest neighbours only, so the mesh stays
    // readable instead of turning into a solid ball of lines.
    const pts: number[] = [];
    nodes.forEach((a, i) => {
      const near = nodes
        .map((b, j) => ({ j, d: a.distanceTo(b) }))
        .filter((n) => n.j !== i)
        .sort((x, y) => x.d - y.d)
        .slice(0, 2);
      near.forEach((n) => {
        const b = nodes[n.j];
        pts.push(a.x, a.y, a.z, b.x, b.y, b.z);
      });
    });
    return { nodes, lines: new Float32Array(pts) };
  }, []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    g.rotation.y += delta * 0.16;
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, pointer.y * 0.18, 0.04);
    const pulse = 1 + Math.sin(state.clock.elapsedTime * 0.9) * 0.02;
    g.scale.setScalar(pulse);
  });

  return (
    <group ref={group}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[lines, 3]}
            count={lines.length / 3}
          />
        </bufferGeometry>
        <lineBasicMaterial color={accent} transparent opacity={0.28} />
      </lineSegments>
      {nodes.map((n, i) => (
        <mesh key={i} position={n}>
          <sphereGeometry args={[0.045, 10, 10]} />
          <meshBasicMaterial color={i % 5 === 0 ? THIRD : accent} />
        </mesh>
      ))}
    </group>
  );
}

/* ── lattice ───────────────────────────────────────────────── */

function Lattice({ accent }: { accent: string }) {
  const group = useRef<THREE.Group>(null);
  const cells = useMemo(() => {
    const out: { pos: [number, number, number]; seed: number }[] = [];
    const n = 6;
    for (let x = 0; x < n; x++) {
      for (let z = 0; z < n; z++) {
        out.push({
          pos: [(x - (n - 1) / 2) * 0.66, 0, (z - (n - 1) / 2) * 0.66],
          seed: x * 0.7 + z * 1.3,
        });
      }
    }
    return out;
  }, []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    g.rotation.y += delta * 0.12;
    const t = state.clock.elapsedTime;
    g.children.forEach((child, i) => {
      const seed = cells[i]?.seed ?? 0;
      child.scale.y = 0.5 + (Math.sin(t * 0.8 + seed) * 0.5 + 0.5) * 2.2;
      child.position.y = child.scale.y * 0.16;
    });
  });

  return (
    <group ref={group} rotation={[0.62, 0.5, 0]} position={[0, -0.4, 0]}>
      {cells.map((c, i) => (
        <mesh key={i} position={c.pos}>
          <boxGeometry args={[0.3, 0.32, 0.3]} />
          <meshBasicMaterial
            color={i % 7 === 0 ? THIRD : i % 3 === 0 ? SECOND : accent}
            wireframe
            transparent
            opacity={0.55}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ── flow ──────────────────────────────────────────────────── */

function Flow({ accent }: { accent: string }) {
  const group = useRef<THREE.Group>(null);
  const packets = useRef<THREE.Points>(null);

  const curve = useMemo(
    () => new THREE.TorusKnotGeometry(1.85, 0.012, 240, 12, 2, 3),
    []
  );

  const { positions, offsets } = useMemo(() => {
    const count = 90;
    const positions = new Float32Array(count * 3);
    const offsets = new Float32Array(count);
    // Golden-ratio spacing instead of Math.random: deterministic (so a re-render
    // never re-shuffles the packets) but still visually irregular.
    for (let i = 0; i < count; i++) offsets[i] = (i * 0.6180339887) % 1;
    return { positions, offsets };
  }, []);

  // Sample the knot once so packets can be walked along it every frame.
  const path = useMemo(() => {
    const p = curve.attributes.position;
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < p.count; i += 12) {
      pts.push(new THREE.Vector3(p.getX(i), p.getY(i), p.getZ(i)));
    }
    return pts;
  }, [curve]);

  useFrame((state, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.13;
    const geo = packets.current?.geometry;
    if (!geo || path.length === 0) return;
    const t = state.clock.elapsedTime;
    const arr = geo.attributes.position.array as Float32Array;
    for (let i = 0; i < offsets.length; i++) {
      const idx = Math.floor(((offsets[i] + t * 0.06) % 1) * path.length);
      const p = path[idx];
      arr[i * 3] = p.x;
      arr[i * 3 + 1] = p.y;
      arr[i * 3 + 2] = p.z;
    }
    geo.attributes.position.needsUpdate = true;
  });

  return (
    <group ref={group} rotation={[0.5, 0, 0.2]}>
      <mesh geometry={curve}>
        <meshBasicMaterial color={accent} transparent opacity={0.35} />
      </mesh>
      <points ref={packets}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
            count={positions.length / 3}
          />
        </bufferGeometry>
        <pointsMaterial
          color={THIRD}
          size={0.075}
          sizeAttenuation
          transparent
          opacity={0.95}
        />
      </points>
    </group>
  );
}

/* ── orbit ─────────────────────────────────────────────────── */

function Orbit({ accent }: { accent: string }) {
  const rings = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (rings.current) {
      rings.current.rotation.y += delta * 0.15;
      rings.current.rotation.x += delta * 0.05;
    }
    if (core.current) {
      const t = state.clock.elapsedTime;
      core.current.rotation.y += delta * 0.2;
      core.current.scale.setScalar(1 + Math.sin(t * 0.9) * 0.03);
    }
  });

  const ringSpecs = useMemo(
    () => [
      { r: 1.95, c: accent, rot: [1.2, 0, 0.4] },
      { r: 2.4, c: SECOND, rot: [0.5, 0.8, 0] },
      { r: 2.85, c: THIRD, rot: [1.9, 0.3, 1.1] },
    ],
    [accent]
  );

  return (
    <group>
      <group ref={rings}>
        {ringSpecs.map((r) => (
          <mesh key={r.r} rotation={r.rot as [number, number, number]}>
            <torusGeometry args={[r.r, 0.006, 8, 150]} />
            <meshBasicMaterial color={r.c} transparent opacity={0.5} />
          </mesh>
        ))}
      </group>
      <mesh ref={core}>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshBasicMaterial color={accent} wireframe transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

/* ── stack ─────────────────────────────────────────────────── */

function Stack({ accent }: { accent: string }) {
  const group = useRef<THREE.Group>(null);
  const layers = useMemo(() => [0, 1, 2, 3, 4], []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    g.rotation.y += delta * 0.14;
    const t = state.clock.elapsedTime;
    g.children.forEach((child, i) => {
      child.position.y = (i - 2) * 0.52 + Math.sin(t * 0.7 + i * 0.6) * 0.07;
      child.rotation.z = Math.sin(t * 0.3 + i) * 0.05;
    });
  });

  return (
    <group ref={group} rotation={[0.85, 0, 0]}>
      {layers.map((i) => (
        <mesh key={i}>
          <planeGeometry args={[2.6 - i * 0.22, 2.6 - i * 0.22, 6, 6]} />
          <meshBasicMaterial
            color={i === 0 ? THIRD : i % 2 ? SECOND : accent}
            wireframe
            transparent
            opacity={0.45}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ── compass ───────────────────────────────────────────────── */

function Compass({ accent }: { accent: string }) {
  const group = useRef<THREE.Group>(null);
  const sweep = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (group.current) group.current.rotation.z += delta * 0.04;
    if (sweep.current) sweep.current.rotation.z -= delta * 0.55;
    const t = state.clock.elapsedTime;
    group.current?.children.forEach((child, i) => {
      const m = (child as THREE.Mesh).material as THREE.Material | undefined;
      if (m && "opacity" in m) {
        (m as THREE.MeshBasicMaterial).opacity =
          0.25 + (Math.sin(t * 0.8 - i * 0.5) * 0.5 + 0.5) * 0.35;
      }
    });
  });

  return (
    <group rotation={[1.15, 0, 0]}>
      <group ref={group}>
        {[0.9, 1.45, 2.0, 2.55].map((r, i) => (
          <mesh key={r}>
            <torusGeometry args={[r, 0.005, 6, 128]} />
            <meshBasicMaterial
              color={i === 3 ? THIRD : i % 2 ? SECOND : accent}
              transparent
              opacity={0.4}
            />
          </mesh>
        ))}
      </group>
      <mesh ref={sweep}>
        <circleGeometry args={[2.55, 48, 0, Math.PI / 5]} />
        <meshBasicMaterial
          color={accent}
          transparent
          opacity={0.09}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

const VARIANTS: Record<
  SceneVariant,
  (props: { accent: string }) => React.ReactElement
> = {
  swarm: Swarm,
  lattice: Lattice,
  flow: Flow,
  orbit: Orbit,
  stack: Stack,
  compass: Compass,
};

export default function ServiceScene({ variant, accent, className }: Props) {
  const Shape = VARIANTS[variant] ?? Orbit;

  return (
    <div className={className}>
      <Canvas
        camera={{ position: [0, 0, 6.4], fov: 45 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Shape accent={accent} />
      </Canvas>
    </div>
  );
}
