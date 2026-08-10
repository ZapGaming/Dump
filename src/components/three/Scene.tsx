"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  AdaptiveDpr,
  Environment,
  Lightformer,
  PerformanceMonitor,
  Preload,
} from "@react-three/drei";
import {
  Bloom,
  ChromaticAberration,
  EffectComposer,
  Noise,
  Vignette,
} from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";
import { AuroraBackdrop } from "./AuroraBackdrop";
import { GlassKnot, GlassShards } from "./GlassObjects";

type Quality = "high" | "medium" | "low";

/**
 * A studio built entirely out of Lightformers. Deliberately not an HDRI
 * preset — those fetch from a CDN at runtime, and this scene should work
 * offline and behind a strict CSP.
 */
function StudioEnvironment() {
  return (
    <Environment resolution={256}>
      <Lightformer
        intensity={3.2}
        rotation-x={Math.PI / 2}
        position={[0, 5, -9]}
        scale={[12, 12, 1]}
        color="#ffffff"
      />
      <Lightformer
        intensity={2.4}
        rotation-y={Math.PI / 2}
        position={[-6, 1, 0]}
        scale={[16, 5, 1]}
        color="#7dd3fc"
      />
      <Lightformer
        intensity={2.6}
        rotation-y={-Math.PI / 2}
        position={[6, 1.5, 0]}
        scale={[16, 5, 1]}
        color="#f472b6"
      />
      <Lightformer
        intensity={2.0}
        rotation-y={-Math.PI / 2}
        position={[3, -3, 2]}
        scale={[10, 4, 1]}
        color="#a78bfa"
      />
      <Lightformer
        intensity={1.4}
        rotation-x={-Math.PI / 2}
        position={[0, -5, 0]}
        scale={[14, 14, 1]}
        color="#86efac"
      />
    </Environment>
  );
}

function Effects({ quality }: { quality: Quality }) {
  const caOffset = useMemo(() => new THREE.Vector2(0.0011, 0.0016), []);

  if (quality === "low") {
    return (
      <EffectComposer enableNormalPass={false}>
        <Bloom intensity={0.55} luminanceThreshold={0.35} mipmapBlur radius={0.6} />
        <Vignette eskil={false} offset={0.22} darkness={0.9} />
      </EffectComposer>
    );
  }

  return (
    <EffectComposer enableNormalPass={false} multisampling={quality === "high" ? 4 : 0}>
      <Bloom
        intensity={0.85}
        luminanceThreshold={0.22}
        luminanceSmoothing={0.32}
        mipmapBlur
        radius={0.72}
      />
      <ChromaticAberration offset={caOffset} />
      <Noise premultiply blendFunction={BlendFunction.SOFT_LIGHT} opacity={0.32} />
      <Vignette eskil={false} offset={0.2} darkness={0.92} />
    </EffectComposer>
  );
}

export function Scene() {
  const [quality, setQuality] = useState<Quality>("medium");
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(rm.matches);

    // Seed the quality tier from device hints; PerformanceMonitor tunes from there.
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const cores = navigator.hardwareConcurrency ?? 4;
    const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
    if (mobile || cores <= 4 || mem <= 4) setQuality("low");
    else if (cores >= 8 && mem >= 8) setQuality("high");

    const onChange = () => setReduced(rm.matches);
    rm.addEventListener("change", onChange);
    return () => rm.removeEventListener("change", onChange);
  }, []);

  return (
    <Canvas
      dpr={[1, quality === "high" ? 2 : 1.5]}
      gl={{
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
      }}
      camera={{ position: [0, 0, 6.2], fov: 42 }}
      frameloop={reduced ? "demand" : "always"}
      style={{ pointerEvents: "none" }}
    >
      <PerformanceMonitor
        onDecline={() => setQuality((q) => (q === "high" ? "medium" : "low"))}
        onIncline={() => setQuality((q) => (q === "low" ? "medium" : q))}
      />
      <color attach="background" args={["#05040a"]} />
      <fog attach="fog" args={["#05040a", 9, 22]} />

      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 6, 5]} intensity={1.1} color="#ffffff" />
      <pointLight position={[-5, -2, 3]} intensity={22} color="#a78bfa" distance={16} />
      <pointLight position={[5, 3, 2]} intensity={18} color="#22d3ee" distance={16} />

      <Suspense fallback={null}>
        <AuroraBackdrop z={-6} />
        <GlassKnot quality={quality} />
        <GlassShards quality={quality} />
        <StudioEnvironment />
        <Preload all />
      </Suspense>

      {!reduced && <Effects quality={quality} />}
      <AdaptiveDpr pixelated={false} />
    </Canvas>
  );
}
