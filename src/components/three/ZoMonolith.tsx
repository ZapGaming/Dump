"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, MeshTransmissionMaterial, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

/** Glass slab with a living core — the section's stand-in for "a computer that thinks". */
function Monolith() {
  const group = useRef<THREE.Group>(null);
  const backdropUniforms = useRef({ uTime: { value: 0 } }).current;
  const core = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    backdropUniforms.uTime.value = t;

    if (group.current) {
      // Follow the pointer with a spring-ish lerp instead of snapping
      group.current.rotation.y = THREE.MathUtils.lerp(
        group.current.rotation.y,
        state.pointer.x * 0.75 + t * 0.12,
        0.05,
      );
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        -state.pointer.y * 0.32,
        0.05,
      );
      group.current.position.y = Math.sin(t * 0.7) * 0.09;
    }

    if (core.current) {
      const pulse = 1 + Math.sin(t * 2.1) * 0.09;
      core.current.scale.setScalar(pulse);
      core.current.rotation.x += delta * 0.5;
      core.current.rotation.y += delta * 0.72;
    }

    if (ringA.current) ringA.current.rotation.z += delta * 0.6;
    if (ringB.current) {
      ringB.current.rotation.x += delta * 0.45;
      ringB.current.rotation.y -= delta * 0.3;
    }
  });

  return (
    <>
      {/* Colour field behind the slab — without it the glass refracts
          empty space and reads as a dull grey block. Deliberately outside the
          rotating group so it stays put while the slab turns. */}
      <mesh position={[0, 0, -2.6]} scale={[7, 7, 1]}>
        <planeGeometry args={[1, 1]} />
        <shaderMaterial
          transparent
          depthWrite={false}
          uniforms={backdropUniforms}
          vertexShader={`
            varying vec2 vUv;
            void main() {
              vUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `}
          fragmentShader={`
            precision mediump float;
            varying vec2 vUv;
            uniform float uTime;
            void main() {
              vec2 p = vUv - 0.5;
              float a = atan(p.y, p.x);
              float r = length(p);
              float bands = sin(a * 3.0 + uTime * 0.6) * 0.5 + 0.5;
              vec3 cyan = vec3(0.13, 0.83, 0.93);
              vec3 pink = vec3(0.96, 0.45, 0.71);
              vec3 violet = vec3(0.65, 0.55, 0.98);
              vec3 col = mix(cyan, pink, bands);
              col = mix(col, violet, smoothstep(0.0, 0.45, r));
              float alpha = smoothstep(0.5, 0.06, r);
              gl_FragColor = vec4(col, alpha * 0.85);
            }
          `}
        />
      </mesh>

      <group ref={group}>
      {/* Inner core — this is what the glass refracts */}
      <mesh ref={core}>
        <icosahedronGeometry args={[0.52, 1]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={2.6}
          roughness={0.25}
          metalness={0.1}
        />
      </mesh>

      <mesh ref={ringA} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[1.05, 0.012, 12, 96]} />
        <meshStandardMaterial
          color="#f472b6"
          emissive="#f472b6"
          emissiveIntensity={2.2}
          toneMapped={false}
        />
      </mesh>
      <mesh ref={ringB} rotation={[0, Math.PI / 3, Math.PI / 5]}>
        <torusGeometry args={[1.3, 0.01, 12, 96]} />
        <meshStandardMaterial
          color="#a78bfa"
          emissive="#a78bfa"
          emissiveIntensity={1.8}
          toneMapped={false}
        />
      </mesh>

      {/* The slab */}
      <RoundedBox args={[1.75, 2.5, 1.75]} radius={0.28} smoothness={6} steps={2}>
        <MeshTransmissionMaterial
          samples={4}
          resolution={256}
          thickness={0.85}
          roughness={0.06}
          anisotropicBlur={0.12}
          chromaticAberration={0.5}
          distortion={0.2}
          distortionScale={0.3}
          temporalDistortion={0.1}
          ior={1.45}
          transmission={1}
          clearcoat={1}
          clearcoatRoughness={0.05}
          attenuationDistance={2.4}
          attenuationColor="#e9d5ff"
          color="#ffffff"
        />
      </RoundedBox>
      </group>
    </>
  );
}

export function ZoMonolith() {
  const wrap = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  // Only burn GPU while the slab is actually on screen
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      rootMargin: "150px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="relative aspect-square w-full">
      {/* Glow bed so the slab reads even before WebGL boots */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-[12%] rounded-full opacity-50 blur-[70px]"
        style={{
          background:
            "radial-gradient(circle at 40% 35%, #22d3ee, transparent 60%), radial-gradient(circle at 65% 70%, #a78bfa, transparent 60%)",
        }}
      />
      <Canvas
        frameloop={inView ? "always" : "never"}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 0, 5.4], fov: 40 }}
        className="!absolute inset-0"
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[3, 4, 5]} intensity={1.4} />
        <pointLight position={[-3, -2, 2]} intensity={16} color="#f472b6" distance={12} />
        <Monolith />
        <Environment resolution={128}>
          <Lightformer intensity={3} position={[0, 4, -6]} scale={[10, 10, 1]} color="#ffffff" />
          <Lightformer
            intensity={2.4}
            rotation-y={Math.PI / 2}
            position={[-5, 0, 0]}
            scale={[10, 4, 1]}
            color="#22d3ee"
          />
          <Lightformer
            intensity={2.4}
            rotation-y={-Math.PI / 2}
            position={[5, 0, 0]}
            scale={[10, 4, 1]}
            color="#f472b6"
          />
        </Environment>
      </Canvas>
    </div>
  );
}
