"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Custom agents hero: "the planner graph".
 *
 * One planner node fans a job out to four tool agents (CRM, inbox, ERP,
 * documents). Their results converge on a human approval node, then on "done".
 * A run is a pulse that walks the graph in order: planner, one tool edge at a
 * time, approval. When the pulse reaches the approval node it pops: a keyframed
 * AnimationClip (scale overshoot) on an AnimationMixer, reset on every run, and
 * the node's colour steps from cyan to lilac for "signed".
 *
 * The graph sits low and wide so it reads as a stage under the hero copy, and
 * leans toward the pointer with damped rotation.
 */
export default function PlannerGraphScene({ running, onReady }: { running: boolean; onReady: () => void }) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      frameloop={running ? "always" : "demand"}
      camera={{ position: [0, 2.2, 8.6], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ position: "absolute", inset: 0 }}
      onCreated={() => requestAnimationFrame(onReady)}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 6, 5]} intensity={1.3} />
      <pointLight position={[0, 1, 2]} intensity={10} distance={12} color="#3fe0ff" />
      <Graph />
    </Canvas>
  );
}

const CYAN = new THREE.Color("#3fe0ff");
const LILAC = new THREE.Color("#b9a4ff");
const VIOLET = new THREE.Color("#7354f5");
const DIM = new THREE.Color("#33478f");

/** Node positions: planner, four tools, approval, done. */
const P = {
  planner: new THREE.Vector3(-4.6, 0, 0),
  tools: [
    new THREE.Vector3(-1.4, 1.6, -0.6),
    new THREE.Vector3(-1.0, 0.45, 0.6),
    new THREE.Vector3(-1.0, -0.65, -0.4),
    new THREE.Vector3(-1.4, -1.75, 0.4),
  ],
  approval: new THREE.Vector3(2.2, 0, 0),
  done: new THREE.Vector3(4.8, 0, 0),
};

function curve(a: THREE.Vector3, b: THREE.Vector3) {
  const mid = a.clone().lerp(b, 0.5);
  mid.z += 0.6;
  return new THREE.QuadraticBezierCurve3(a, mid, b);
}

function Graph() {
  const group = useRef<THREE.Group>(null);
  const { pointer, size } = useThree();
  const scale = size.width < 640 ? 0.62 : size.width < 1024 ? 0.8 : 1;

  // Edges: planner→tool (4), tool→approval (4), approval→done (1).
  const edges = useMemo(() => {
    const list: THREE.QuadraticBezierCurve3[] = [];
    P.tools.forEach((t) => list.push(curve(P.planner, t)));
    P.tools.forEach((t) => list.push(curve(t, P.approval)));
    list.push(curve(P.approval, P.done));
    return list;
  }, []);

  const tubes = useMemo(() => edges.map((c) => new THREE.TubeGeometry(c, 48, 0.028, 8, false)), [edges]);
  useEffect(() => () => tubes.forEach((t) => t.dispose()), [tubes]);

  const pulse = useRef<THREE.Mesh>(null);
  const edgeMats = useRef<(THREE.MeshBasicMaterial | null)[]>([]);
  const approval = useRef<THREE.Mesh>(null);
  const approvalMat = useRef<THREE.MeshStandardMaterial>(null);

  // The approval "pop": one clip, one mixer, reset each time a run is signed.
  const pop = useRef<{ mixer: THREE.AnimationMixer; action: THREE.AnimationAction } | null>(null);
  useEffect(() => {
    const node = approval.current;
    if (!node) return;
    const clip = new THREE.AnimationClip("pop", 0.7, [
      new THREE.VectorKeyframeTrack(".scale", [0, 0.18, 0.7], [1, 1, 1, 1.45, 1.45, 1.45, 1, 1, 1]),
    ]);
    const mixer = new THREE.AnimationMixer(node);
    const action = mixer.clipAction(clip);
    action.setLoop(THREE.LoopOnce, 1);
    pop.current = { mixer, action };
    return () => {
      mixer.stopAllAction();
      mixer.uncacheRoot(node);
    };
  }, []);

  // A run: the pulse walks planner→tool k→approval→done, one tool per run.
  const run = useRef({ t: 0, tool: 0, signed: 0 });

  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05);
    const g = group.current;
    if (g) {
      g.rotation.y = THREE.MathUtils.damp(g.rotation.y, pointer.x * 0.25, 3, d);
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0.1 + pointer.y * -0.08, 3, d);
    }
    pop.current?.mixer.update(d);

    const r = run.current;
    r.t += d * 0.55;
    // Phase 0..1 planner→tool, 1..2 tool→approval, 2..3 approval→done.
    if (r.t >= 3) {
      r.t = 0;
      r.tool = (r.tool + 1) % P.tools.length;
    }
    const phase = Math.floor(r.t);
    const local = r.t - phase;
    const edgeIndex = phase === 0 ? r.tool : phase === 1 ? 4 + r.tool : 8;
    const c = edges[edgeIndex];
    if (pulse.current) c.getPoint(local, pulse.current.position);

    // Sign-off pop as the pulse arrives at the approval node.
    if (phase === 2 && r.signed !== r.tool + 1) {
      r.signed = r.tool + 1;
      pop.current?.action.reset().play();
    }
    if (phase === 0) r.signed = 0;

    // Light the active edge, let the rest fall back to the dim track.
    edgeMats.current.forEach((m, i) => {
      if (!m) return;
      const target = i === edgeIndex ? CYAN : i < 4 && i === r.tool && phase > 0 ? VIOLET : DIM;
      m.color.lerp(target, 1 - Math.exp(-8 * d));
    });
    if (approvalMat.current) {
      const signed = phase === 2;
      approvalMat.current.emissive.lerp(signed ? LILAC : CYAN, 1 - Math.exp(-6 * d));
    }
  });

  return (
    <group ref={group} scale={scale}>
      {tubes.map((geo, i) => (
        <mesh key={i} geometry={geo}>
          <meshBasicMaterial
            ref={(m) => {
              edgeMats.current[i] = m;
            }}
            color={DIM}
          />
        </mesh>
      ))}

      {/* planner */}
      <mesh position={P.planner}>
        <octahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial color="#7354f5" emissive="#7354f5" emissiveIntensity={0.7} roughness={0.3} />
      </mesh>
      {/* tool agents */}
      {P.tools.map((p, i) => (
        <mesh key={i} position={p}>
          <boxGeometry args={[0.44, 0.44, 0.44]} />
          <meshStandardMaterial color="#121c3c" emissive="#3fe0ff" emissiveIntensity={0.28} roughness={0.4} metalness={0.3} />
        </mesh>
      ))}
      {/* human approval */}
      <mesh ref={approval} position={P.approval}>
        <sphereGeometry args={[0.36, 32, 32]} />
        <meshStandardMaterial ref={approvalMat} color="#0a1226" emissive="#3fe0ff" emissiveIntensity={0.9} roughness={0.25} />
      </mesh>
      <mesh position={P.approval} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.62, 0.012, 8, 96]} />
        <meshBasicMaterial color="#b9a4ff" transparent opacity={0.7} />
      </mesh>
      {/* done */}
      <mesh position={P.done}>
        <torusGeometry args={[0.3, 0.07, 12, 48]} />
        <meshStandardMaterial color="#3fe0ff" emissive="#3fe0ff" emissiveIntensity={0.5} />
      </mesh>

      <mesh ref={pulse}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshBasicMaterial color="#e9fbff" />
      </mesh>
    </group>
  );
}
