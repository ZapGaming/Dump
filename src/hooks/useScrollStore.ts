"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

/**
 * A tiny scroll store. Lenis (or the raw scroll event) writes into `state`,
 * and the 3D layer reads it inside useFrame without triggering React renders.
 */
export const scrollState = {
  /** 0 → 1 across the whole document */
  progress: 0,
  /** raw pixels */
  y: 0,
  /** pixels per frame, signed */
  velocity: 0,
};

const listeners = new Set<() => void>();
let coarse = 0;

/** Called by the smooth-scroll provider on every scroll frame. */
export function publishScroll(y: number, velocity: number) {
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  scrollState.y = y;
  scrollState.velocity = velocity;
  scrollState.progress = Math.min(1, Math.max(0, y / max));

  // Only wake React on coarse buckets so components can react to "which
  // section am I in" without re-rendering 60x a second.
  const bucket = Math.round(scrollState.progress * 20);
  if (bucket !== coarse) {
    coarse = bucket;
    listeners.forEach((l) => l());
  }
}

export function useCoarseScrollProgress() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => coarse / 20,
    () => 0,
  );
}

/** True once the pointer is a real mouse (not touch) — used to gate hover FX. */
export function useHasPointer() {
  const ref = useRef(false);
  useEffect(() => {
    ref.current = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  }, []);
  return ref;
}
