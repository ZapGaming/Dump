"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * A large plane sitting behind the glass geometry running a flowing
 * fbm-noise aurora. This is what the glass refracts and disperses —
 * without something colourful back here, transmission looks grey.
 */
export function AuroraBackdrop({ z = -6 }: { z?: number }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const pointer = useRef(new THREE.Vector2(0, 0));

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uColorA: { value: new THREE.Color("#4c1d95") },
      uColorB: { value: new THREE.Color("#06b6d4") },
      uColorC: { value: new THREE.Color("#ec4899") },
      uColorD: { value: new THREE.Color("#f59e0b") },
    }),
    [],
  );

  useFrame((state, delta) => {
    if (!mat.current) return;
    mat.current.uniforms.uTime.value += delta * 0.32;
    pointer.current.lerp(state.pointer, 0.04);
    mat.current.uniforms.uPointer.value.copy(pointer.current);
  });

  return (
    <mesh position={[0, 0, z]} scale={[34, 22, 1]}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <shaderMaterial
        ref={mat}
        uniforms={uniforms}
        depthWrite={false}
        vertexShader={/* glsl */ `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={/* glsl */ `
          precision highp float;
          varying vec2 vUv;
          uniform float uTime;
          uniform vec2 uPointer;
          uniform vec3 uColorA;
          uniform vec3 uColorB;
          uniform vec3 uColorC;
          uniform vec3 uColorD;

          // Classic 2D simplex-ish value noise
          vec2 hash(vec2 p) {
            p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
            return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
          }

          float noise(vec2 p) {
            const float K1 = 0.366025404;
            const float K2 = 0.211324865;
            vec2 i = floor(p + (p.x + p.y) * K1);
            vec2 a = p - i + (i.x + i.y) * K2;
            float m = step(a.y, a.x);
            vec2 o = vec2(m, 1.0 - m);
            vec2 b = a - o + K2;
            vec2 c = a - 1.0 + 2.0 * K2;
            vec3 h = max(0.5 - vec3(dot(a, a), dot(b, b), dot(c, c)), 0.0);
            vec3 n = h * h * h * h * vec3(
              dot(a, hash(i + 0.0)),
              dot(b, hash(i + o)),
              dot(c, hash(i + 1.0))
            );
            return dot(n, vec3(70.0));
          }

          float fbm(vec2 p) {
            float v = 0.0;
            float amp = 0.5;
            mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
            for (int i = 0; i < 5; i++) {
              v += amp * noise(p);
              p = rot * p * 2.02;
              amp *= 0.5;
            }
            return v;
          }

          void main() {
            vec2 uv = vUv;
            vec2 p = (uv - 0.5) * vec2(2.2, 1.4);
            p += uPointer * 0.14;

            float t = uTime * 0.5;

            // Domain-warped fbm: the classic "flowing aurora" trick
            vec2 q = vec2(fbm(p + vec2(0.0, t * 0.2)), fbm(p + vec2(5.2, 1.3 - t * 0.15)));
            vec2 r = vec2(
              fbm(p + 2.4 * q + vec2(1.7, 9.2) + 0.15 * t),
              fbm(p + 2.4 * q + vec2(8.3, 2.8) - 0.13 * t)
            );
            float f = fbm(p + 2.0 * r);

            vec3 col = mix(uColorA, uColorB, clamp((f * f) * 3.4, 0.0, 1.0));
            col = mix(col, uColorC, clamp(length(q) * 0.85, 0.0, 1.0));
            col = mix(col, uColorD, clamp(r.x * 0.55, 0.0, 1.0));
            col *= (f * f * f + 0.75 * f * f + 0.6 * f);

            // Vignette so the edges fall into the page background
            float d = length((uv - 0.5) * vec2(1.35, 1.0));
            col *= smoothstep(0.92, 0.24, d);
            col = pow(col, vec3(0.86));

            gl_FragColor = vec4(col * 1.35, 1.0);
          }
        `}
      />
    </mesh>
  );
}
