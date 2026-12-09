"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Education hero backdrop: a "knowledge constellation".
 *
 * - A faceted core (the curriculum) turns slowly inside a wire shell.
 * - Three tilted orbits are learning paths. Instanced learner nodes travel
 *   them at their own pace; each node's colour moves from lilac to mint as it
 *   completes its lap (mastery), then starts the next unit.
 * - Every few seconds the core sends a pulse down a link to one learner:
 *   feedback reaching the student. Links are one LineSegments buffer.
 * - Lesson cards float around the core, driven by ONE keyframed AnimationClip
 *   (bob + quaternion sway + opacity breathe) shared by a mixer per card, each
 *   action offset in time so they never move in step.
 * - The rig leans toward the pointer with frame-rate-independent damping.
 */
export default function EduConstellationScene({ running, onReady }: { running: boolean; onReady: () => void }) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      frameloop={running ? "always" : "demand"}
      camera={{ position: [0, 1.2, 10], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ position: "absolute", inset: 0 }}
      onCreated={({ camera }) => {
        camera.lookAt(0, 0, 0);
        requestAnimationFrame(onReady);
      }}
    >
      <ambientLight intensity={0.7} />
      <pointLight position={[0, 0, 0]} intensity={18} distance={9} color="#c4a7ff" />
      <directionalLight position={[4, 6, 5]} intensity={1.2} />
      <Rig />
    </Canvas>
  );
}

const LILAC = new THREE.Color("#c4a7ff");
const MINT = new THREE.Color("#7cf5c8");
const WHITE = new THREE.Color("#eef0ff");

/** Learning paths: radius, tilt (x, z), speed in laps per second, learners on it. */
const ORBITS = [
  { r: 2.3, tx: 1.15, tz: 0.2, speed: 0.045, count: 9 },
  { r: 3.2, tx: 1.35, tz: -0.45, speed: 0.032, count: 12 },
  { r: 4.1, tx: 0.95, tz: 0.55, speed: 0.024, count: 14 },
];
const TOTAL = ORBITS.reduce((n, o) => n + o.count, 0);

function Rig() {
  const group = useRef<THREE.Group>(null);
  const { pointer, viewport } = useThree();
  // Sit right of the copy on wide screens, centred behind it on narrow ones.
  const x = viewport.width > 12 ? 3.6 : 1.5;

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    const d = Math.min(dt, 0.05);
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, pointer.x * 0.25, 3, d);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -pointer.y * 0.12, 3, d);
  });

  return (
    <group ref={group} position={[x, 0, 0]}>
      <Core />
      <Orbits />
      <LessonCards />
    </group>
  );
}

function Core() {
  const inner = useRef<THREE.Mesh>(null);
  const shell = useRef<THREE.LineSegments>(null);
  const shellGeo = useMemo(() => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.25, 1)), []);
  useEffect(() => () => shellGeo.dispose(), [shellGeo]);

  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05);
    if (inner.current) {
      inner.current.rotation.y += d * 0.35;
      inner.current.rotation.x += d * 0.12;
    }
    if (shell.current) shell.current.rotation.y -= d * 0.15;
  });

  return (
    <group>
      <mesh ref={inner}>
        <icosahedronGeometry args={[0.72, 0]} />
        <meshStandardMaterial color="#8f6bff" emissive="#3b1f9e" emissiveIntensity={0.9} roughness={0.25} metalness={0.4} flatShading />
      </mesh>
      <lineSegments ref={shell} geometry={shellGeo}>
        <lineBasicMaterial color="#c4a7ff" transparent opacity={0.35} />
      </lineSegments>
    </group>
  );
}

/** Position on orbit `o` at lap fraction `u` (0..1), written into `out`. */
function orbitPoint(o: (typeof ORBITS)[number], u: number, out: THREE.Vector3, euler: THREE.Euler) {
  const a = u * Math.PI * 2;
  out.set(Math.cos(a) * o.r, 0, Math.sin(a) * o.r);
  euler.set(o.tx - Math.PI / 2, 0, o.tz);
  return out.applyEuler(euler);
}

function Orbits() {
  const nodes = useRef<THREE.InstancedMesh>(null);
  const links = useRef<THREE.LineSegments>(null);
  const t = useRef(0);
  const pulse = useRef({ target: 0, start: -10 });

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const p = useMemo(() => new THREE.Vector3(), []);
  const e = useMemo(() => new THREE.Euler(), []);
  const c = useMemo(() => new THREE.Color(), []);

  // Path rings: one closed line per orbit.
  const rings = useMemo(
    () =>
      ORBITS.map((o) => {
        const pts: THREE.Vector3[] = [];
        for (let i = 0; i <= 128; i++) pts.push(orbitPoint(o, i / 128, new THREE.Vector3(), new THREE.Euler()));
        return new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(pts),
          new THREE.LineBasicMaterial({ color: "#6f63c9", transparent: true, opacity: 0.28 }),
        );
      }),
    [],
  );

  // Links: core → every learner. Positions rewritten each frame; colours carry the pulse.
  const linkGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(TOTAL * 6), 3));
    g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(TOTAL * 6), 3));
    return g;
  }, []);

  useEffect(
    () => () => {
      rings.forEach((l) => {
        l.geometry.dispose();
        (l.material as THREE.Material).dispose();
      });
      linkGeo.dispose();
    },
    [rings, linkGeo],
  );

  useFrame((_, dt) => {
    const m = nodes.current;
    if (!m) return;
    t.current += Math.min(dt, 0.05);
    const now = t.current;

    // A new pulse every 2.4 s to a learner picked in turn across the paths.
    if (now - pulse.current.start > 2.4) pulse.current = { target: (pulse.current.target + 7) % TOTAL, start: now };
    const pk = Math.min(1, (now - pulse.current.start) / 0.9); // 0..1 travel

    const pos = linkGeo.attributes.position as THREE.BufferAttribute;
    const col = linkGeo.attributes.color as THREE.BufferAttribute;
    let i = 0;
    ORBITS.forEach((o) => {
      for (let k = 0; k < o.count; k++, i++) {
        // Each learner has its own pace jitter so the path never looks mechanical.
        const pace = 1 + ((k * 37) % 11) / 30;
        const lap = k / o.count + now * o.speed * pace;
        const u = lap % 1;
        orbitPoint(o, u, p, e);
        dummy.position.copy(p);
        const isPulse = i === pulse.current.target;
        const s = isPulse ? 1 + Math.sin(pk * Math.PI) * 0.9 : 1;
        dummy.scale.setScalar(s);
        dummy.updateMatrix();
        m.setMatrixAt(i, dummy.matrix);
        // Mastery: lilac at the start of a lap, mint by the end.
        m.setColorAt(i, c.copy(LILAC).lerp(MINT, u));

        pos.setXYZ(i * 2, 0, 0, 0);
        pos.setXYZ(i * 2 + 1, p.x, p.y, p.z);
        const glow = isPulse ? Math.sin(pk * Math.PI) : 0;
        c.setRGB(0.12, 0.11, 0.3).lerp(WHITE, glow);
        col.setXYZ(i * 2, c.r, c.g, c.b);
        c.setRGB(0.12, 0.11, 0.3).lerp(MINT, glow);
        col.setXYZ(i * 2 + 1, c.r, c.g, c.b);
      }
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    pos.needsUpdate = true;
    col.needsUpdate = true;
  });

  return (
    <group>
      {rings.map((l, i) => (
        <primitive key={i} object={l} />
      ))}
      <lineSegments ref={links} geometry={linkGeo}>
        <lineBasicMaterial vertexColors transparent opacity={0.55} blending={THREE.AdditiveBlending} depthWrite={false} />
      </lineSegments>
      <instancedMesh ref={nodes} args={[undefined, undefined, TOTAL]}>
        <sphereGeometry args={[0.085, 16, 16]} />
        <meshStandardMaterial roughness={0.3} emissive="#2a2266" emissiveIntensity={0.8} />
      </instancedMesh>
    </group>
  );
}

/** Lesson cards: thin glassy panels placed on a loose shell around the core. */
const CARDS: { pos: [number, number, number]; tint: string }[] = [
  { pos: [-2.6, 1.9, 0.6], tint: "#c4a7ff" },
  { pos: [2.4, 2.2, -0.8], tint: "#7cf5c8" },
  { pos: [3.1, -1.6, 0.9], tint: "#c4a7ff" },
  { pos: [-2.9, -1.9, -0.4], tint: "#7cf5c8" },
  { pos: [0.3, 3.0, 1.2], tint: "#eef0ff" },
  { pos: [-0.6, -3.0, 0.8], tint: "#c4a7ff" },
];

function LessonCards() {
  const refs = useRef<(THREE.Group | null)[]>([]);
  const mixers = useRef<THREE.AnimationMixer[]>([]);

  // One clip for every card. Tracks animate the card's own group (".position[y]",
  // ".quaternion") and its panel material (named "panel"), so a single mixer per
  // card drives all three. Quaternion keys are x, y, z, w per keyframe.
  const clip = useMemo(() => {
    const qa = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.08, -0.25, 0.05));
    const qb = new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.06, 0.25, -0.05));
    const bob = new THREE.NumberKeyframeTrack(".position[y]", [0, 3, 6], [0, 0.28, 0]);
    bob.setInterpolation(THREE.InterpolateSmooth);
    return new THREE.AnimationClip("float", 6, [
      bob,
      new THREE.QuaternionKeyframeTrack(".quaternion", [0, 3, 6], [qa.x, qa.y, qa.z, qa.w, qb.x, qb.y, qb.z, qb.w, qa.x, qa.y, qa.z, qa.w]),
      new THREE.NumberKeyframeTrack("panel.material.opacity", [0, 3, 6], [0.16, 0.3, 0.16]),
    ]);
  }, []);

  useEffect(() => {
    const list: THREE.AnimationMixer[] = [];
    refs.current.forEach((g, i) => {
      if (!g) return;
      const mixer = new THREE.AnimationMixer(g);
      const action = mixer.clipAction(clip);
      action.time = (i * 1.1) % clip.duration;
      action.timeScale = 0.85 + (i % 3) * 0.1;
      action.play();
      list.push(mixer);
    });
    mixers.current = list;
    return () =>
      list.forEach((m) => {
        m.stopAllAction();
        m.uncacheRoot(m.getRoot());
      });
  }, [clip]);

  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05);
    mixers.current.forEach((m) => m.update(d));
  });

  return (
    <group>
      {CARDS.map((card, i) => (
        // The outer group holds the resting place; the inner one is the mixer
        // root, so ".position[y]" bobs relative to it instead of snapping to 0.
        <group key={i} position={card.pos}>
          <group
            ref={(el) => {
              refs.current[i] = el;
            }}
          >
            <mesh name="panel">
              <planeGeometry args={[0.95, 0.62]} />
              <meshBasicMaterial color={card.tint} transparent opacity={0.2} side={THREE.DoubleSide} depthWrite={false} />
            </mesh>
            {/* Three "text lines" on each card. */}
            {[0.14, 0, -0.14].map((y, j) => (
              <mesh key={j} position={[-0.08 + j * 0.04, y, 0.002]}>
                <planeGeometry args={[0.62 - j * 0.12, 0.035]} />
                <meshBasicMaterial color={card.tint} transparent opacity={0.65} depthWrite={false} />
              </mesh>
            ))}
          </group>
        </group>
      ))}
    </group>
  );
}
