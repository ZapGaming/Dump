"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";
import { scrollState } from "@/hooks/useScrollStore";

type Quality = "high" | "medium" | "low";

const TRANSMISSION_BY_QUALITY: Record<
  Quality,
  { samples: number; resolution: number; anisotropicBlur: number }
> = {
  high: { samples: 8, resolution: 512, anisotropicBlur: 0.2 },
  medium: { samples: 5, resolution: 256, anisotropicBlur: 0.14 },
  low: { samples: 2, resolution: 128, anisotropicBlur: 0.08 },
};

/** The hero centrepiece: a slowly tumbling dispersive glass knot. */
export function GlassKnot({ quality }: { quality: Quality }) {
  const mesh = useRef<THREE.Mesh>(null);
  const q = TRANSMISSION_BY_QUALITY[quality];

  useFrame((state, delta) => {
    if (!mesh.current) return;
    const t = state.clock.elapsedTime;
    const p = scrollState.progress;

    mesh.current.rotation.y += delta * 0.22 + scrollState.velocity * 0.00035;
    mesh.current.rotation.x = Math.sin(t * 0.28) * 0.32 + p * 1.6;

    // The knot drifts back and shrinks as you scroll away from the hero
    const s = THREE.MathUtils.lerp(1, 0.42, Math.min(1, p * 2.6));
    mesh.current.scale.setScalar(s);
    mesh.current.position.y = Math.sin(t * 0.5) * 0.12 - p * 1.1;

    // Gentle lean toward the cursor
    mesh.current.rotation.z = THREE.MathUtils.lerp(
      mesh.current.rotation.z,
      -state.pointer.x * 0.28,
      0.03,
    );
  });

  return (
    <mesh ref={mesh} castShadow={false}>
      <torusKnotGeometry args={[1.15, 0.38, 220, 40]} />
      <MeshTransmissionMaterial
        samples={q.samples}
        resolution={q.resolution}
        thickness={1.1}
        roughness={0.04}
        anisotropicBlur={q.anisotropicBlur}
        chromaticAberration={0.42}
        distortion={0.42}
        distortionScale={0.35}
        temporalDistortion={0.18}
        ior={1.42}
        transmission={1}
        clearcoat={1}
        clearcoatRoughness={0.06}
        attenuationDistance={3}
        attenuationColor="#ffffff"
        color="#ffffff"
        background={new THREE.Color("#05040a")}
      />
    </mesh>
  );
}

type Shard = {
  position: [number, number, number];
  scale: number;
  speed: number;
  kind: "ico" | "box" | "sphere" | "capsule";
  tint: string;
};

const SHARDS: Shard[] = [
  { position: [-3.1, 1.35, -1.2], scale: 0.52, speed: 0.9, kind: "ico", tint: "#7dd3fc" },
  { position: [3.25, -0.85, -0.6], scale: 0.46, speed: 1.25, kind: "box", tint: "#f472b6" },
  { position: [2.5, 1.75, -2.1], scale: 0.36, speed: 1.5, kind: "sphere", tint: "#a78bfa" },
  { position: [-2.55, -1.6, -1.8], scale: 0.4, speed: 1.1, kind: "capsule", tint: "#86efac" },
  { position: [-4.1, -0.4, -3.0], scale: 0.3, speed: 1.7, kind: "ico", tint: "#fbbf24" },
  { position: [4.0, 0.9, -2.8], scale: 0.34, speed: 0.8, kind: "sphere", tint: "#22d3ee" },
];

/** Coloured satellites orbiting the knot — cheap physical material, not transmission. */
export function GlassShards({ quality }: { quality: Quality }) {
  const group = useRef<THREE.Group>(null);
  const shards = useMemo(
    () => (quality === "low" ? SHARDS.slice(0, 3) : SHARDS),
    [quality],
  );

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.05;
    group.current.position.y = -scrollState.progress * 1.6;
    group.current.rotation.z = scrollState.progress * 0.5;
  });

  return (
    <group ref={group}>
      {shards.map((s, i) => (
        <Float
          key={i}
          speed={s.speed}
          rotationIntensity={1.4}
          floatIntensity={1.6}
          floatingRange={[-0.25, 0.25]}
        >
          <mesh position={s.position} scale={s.scale}>
            {s.kind === "ico" && <icosahedronGeometry args={[1, 0]} />}
            {s.kind === "box" && <boxGeometry args={[1.3, 1.3, 1.3]} />}
            {s.kind === "sphere" && <sphereGeometry args={[1, 48, 48]} />}
            {s.kind === "capsule" && <capsuleGeometry args={[0.6, 1.1, 8, 24]} />}
            <meshPhysicalMaterial
              color={s.tint}
              transparent
              opacity={0.55}
              roughness={0.08}
              metalness={0}
              transmission={0.85}
              thickness={0.8}
              ior={1.5}
              iridescence={1}
              iridescenceIOR={1.6}
              iridescenceThicknessRange={[100, 780]}
              clearcoat={1}
              clearcoatRoughness={0.08}
              envMapIntensity={2.2}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}
