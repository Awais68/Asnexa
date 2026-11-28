"use client";

import { useSyncExternalStore } from "react";

/**
 * Client-side environment + preference store shared by every animated
 * component. Decides whether continuous decorative motion and WebGL may run.
 */
export interface Prefs {
  ready: boolean;
  /** User toggle. Defaults to off when the OS asks for reduced motion. */
  motion: boolean;
  reducedMotion: boolean;
  saveData: boolean;
  webgl: boolean;
  /** Which WebGL scene currently owns the render loop. */
  activeScene: "hero" | "footer" | null;
}

const STORAGE_KEY = "asnexa:motion";

let state: Prefs = {
  ready: false,
  motion: false,
  reducedMotion: false,
  saveData: false,
  webgl: false,
  activeScene: null,
};

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function set(partial: Partial<Prefs>) {
  state = { ...state, ...partial };
  if (typeof document !== "undefined") {
    document.documentElement.dataset.motion = state.motion ? "on" : "off";
  }
  emit();
}

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    if (!gl) return false;
    (gl as WebGLRenderingContext).getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

let initialised = false;
function init() {
  if (initialised || typeof window === "undefined") return;
  initialised = true;
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  const saveData = Boolean(conn?.saveData);
  const stored = localStorage.getItem(STORAGE_KEY);
  const reducedMotion = mq.matches;
  const motion = stored ? stored === "on" : !reducedMotion && !saveData;
  set({ ready: true, reducedMotion, saveData, webgl: detectWebGL(), motion });
  mq.addEventListener("change", (e) => {
    const storedNow = localStorage.getItem(STORAGE_KEY);
    set({ reducedMotion: e.matches, motion: storedNow ? storedNow === "on" : !e.matches });
  });
}

function subscribe(listener: () => void) {
  init();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const serverSnapshot = state;

export function usePrefs(): Prefs {
  return useSyncExternalStore(subscribe, () => state, () => serverSnapshot);
}

export function setMotion(on: boolean) {
  localStorage.setItem(STORAGE_KEY, on ? "on" : "off");
  set({ motion: on });
}

export function claimScene(scene: "hero" | "footer" | null) {
  if (state.activeScene !== scene) set({ activeScene: scene });
}

/** 3D scenes only mount when WebGL is available and data saver is off. */
export const canUse3D = (p: Prefs) => p.ready && p.webgl && !p.saveData;
