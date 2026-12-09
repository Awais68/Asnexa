"use client";

import { useEffect, useRef } from "react";
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderer,
} from "three";

/**
 * Hero backdrop: a field of points rolling like cloth, with a ripple that
 * follows the pointer. One solid colour (the page accent) — depth comes from
 * point size and alpha falling off with distance, never from a colour ramp.
 *
 * GSAP drives two uniforms from outside through the `apiRef` ref: `amp` swells
 * the wave on entrance and `fade` takes it down as the hero scrolls away.
 * Rendering pauses when the canvas is off screen or the tab is hidden.
 */
export type WaveApi = { uniforms: { uAmp: { value: number }; uFade: { value: number } } };

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uAmp;
  uniform vec2 uPointer;
  uniform float uPixel;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    float w = sin(p.x * 0.55 + uTime * 0.6) * 0.55
            + sin(p.y * 0.8 + uTime * 0.45) * 0.35
            + sin((p.x + p.y) * 0.35 + uTime * 0.3) * 0.4;
    float d = distance(p.xy, uPointer);
    float ripple = sin(d * 2.2 - uTime * 3.0) * exp(-d * 0.55) * 0.6;
    p.z += (w + ripple) * uAmp;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float depth = clamp(1.0 - (-mv.z - 6.0) / 22.0, 0.0, 1.0);
    gl_PointSize = (1.4 + depth * 2.6) * uPixel;
    vAlpha = depth * 0.85 + 0.08;
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uFade;
  varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    if (dot(c, c) > 0.25) discard;
    gl_FragColor = vec4(uColor, vAlpha * uFade);
  }
`;

export default function IndustryWave({
  color = "#8a6cff",
  apiRef,
}: {
  color?: string;
  apiRef?: React.MutableRefObject<WaveApi | null>;
}) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const renderer = new WebGLRenderer({ antialias: false, alpha: true, powerPreference: "low-power" });
    const dpr = Math.min(window.devicePixelRatio, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);
    renderer.domElement.setAttribute("aria-hidden", "true");

    const scene = new Scene();
    const camera = new PerspectiveCamera(48, 1, 0.1, 80);
    camera.position.set(0, -11, 7.5);
    camera.lookAt(0, 2, 0);

    // A grid laid on the XY plane; density scales down on small screens.
    const narrow = window.innerWidth < 768;
    const cols = narrow ? 90 : 170;
    const rows = narrow ? 50 : 80;
    const positions = new Float32Array(cols * rows * 3);
    let k = 0;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        positions[k++] = (x / (cols - 1) - 0.5) * 36;
        positions[k++] = (y / (rows - 1) - 0.5) * 22 + 4;
        positions[k++] = 0;
      }
    }
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new BufferAttribute(positions, 3));

    const uniforms = {
      uTime: { value: 0 },
      uAmp: { value: 0 },
      uFade: { value: 1 },
      uPointer: { value: new Vector2(4, 6) },
      uPixel: { value: dpr },
      uColor: { value: new Color(color) },
    };
    if (apiRef) apiRef.current = { uniforms };

    const material = new ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
    });
    const points = new Points(geometry, material);
    points.rotation.z = -0.12;
    scene.add(points);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el;
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    // Pointer → a point on the field, eased so the ripple glides.
    const target = new Vector2(4, 6);
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = 1 - (e.clientY - r.top) / r.height;
      target.set(nx * 30, ny * 18 - 2);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) loop();
    });
    io.observe(el);

    let frame = 0;
    let last = performance.now();
    const loop = () => {
      cancelAnimationFrame(frame);
      if (!visible || document.hidden) return;
      frame = requestAnimationFrame((t) => {
        const dt = Math.min(0.05, (t - last) / 1000);
        last = t;
        uniforms.uTime.value += dt;
        uniforms.uPointer.value.lerp(target, 0.04);
        renderer.render(scene, camera);
        loop();
      });
    };
    const onVis = () => {
      last = performance.now();
      loop();
    };
    document.addEventListener("visibilitychange", onVis);
    loop();

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
      if (apiRef) apiRef.current = null;
    };
  }, [color, apiRef]);

  return <div ref={host} className="ind-hero__canvas" />;
}
