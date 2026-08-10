"use client";

import dynamic from "next/dynamic";
import { useCoarseScrollProgress } from "@/hooks/useScrollStore";

const Scene = dynamic(() => import("./Scene").then((m) => m.Scene), { ssr: false });

/**
 * Holds the fixed WebGL layer and dials it back once the hero is behind you.
 * At full strength the aurora eats body-copy contrast, so past the hero it
 * settles to a quiet ambient glow instead of competing with the text.
 */
export function SceneLayer() {
  const progress = useCoarseScrollProgress();
  const opacity = Math.max(0.22, 1 - progress * 6);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 h-[100svh] transition-opacity duration-700 ease-out"
      style={{ opacity }}
    >
      <Scene />
    </div>
  );
}
