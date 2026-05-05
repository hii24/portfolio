"use client";

import { useRef, useMemo, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function generateParticles(count: number) {
  const positions = new Float32Array(count * 3);
  const scales = new Float32Array(count);
  const randoms = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    // Hemisphere distribution biased toward sphere surface for nice depth
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 2 - 1);
    const r = 4 + Math.random() * 4;
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
    scales[i] = 0.5 + Math.random() * 1.5;
    randoms[i] = Math.random();
  }
  return { positions, scales, randoms };
}

interface ParticlesProps {
  count?: number;
  color?: string;
  size?: number;
}

function Particles({
  count = 4500,
  color = "#00f7ff",
  size = 0.012,
}: ParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  // Lazy-init via useState — runs exactly once, satisfies React purity rules
  const [{ positions, scales, randoms }] = useState(() =>
    generateParticles(count)
  );

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      materialRef.current.uniforms.uMouse.value.set(
        state.pointer.x,
        state.pointer.y
      );
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.04;
      pointsRef.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
    }
  });

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uColor: { value: new THREE.Color(color) },
      uSize: { value: size },
      uPixelRatio: {
        value: typeof window !== "undefined" ? Math.min(window.devicePixelRatio, 2) : 1,
      },
    }),
    [color, size]
  );

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-aScale"
          args={[scales, 1]}
        />
        <bufferAttribute
          attach="attributes-aRandom"
          args={[randoms, 1]}
        />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uSize;
  uniform float uPixelRatio;

  attribute float aScale;
  attribute float aRandom;

  varying float vAlpha;

  void main() {
    vec3 pos = position;

    // gentle wave distortion based on time + position
    float wave = sin(uTime * 0.5 + aRandom * 6.28) * 0.15;
    pos.y += wave;
    pos.x += cos(uTime * 0.3 + aRandom * 6.28) * 0.1;

    // mouse parallax — particles drift toward cursor a tiny bit
    pos.x += uMouse.x * 0.3 * (1.0 - aRandom);
    pos.y += uMouse.y * 0.3 * (1.0 - aRandom);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // size based on distance for depth
    gl_PointSize = uSize * aScale * uPixelRatio * 300.0 / -mvPosition.z;

    // alpha pulses slightly
    vAlpha = 0.4 + 0.6 * (sin(uTime * 0.8 + aRandom * 10.0) * 0.5 + 0.5) * aScale;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColor;
  varying float vAlpha;

  void main() {
    // soft circular falloff
    vec2 uv = gl_PointCoord - 0.5;
    float dist = length(uv);
    float alpha = smoothstep(0.5, 0.0, dist);
    alpha = pow(alpha, 2.0);

    gl_FragColor = vec4(uColor, alpha * vAlpha);
  }
`;

export function ParticleField() {
  return (
    <Canvas
      gl={{
        antialias: false,
        powerPreference: "high-performance",
        alpha: true,
      }}
      dpr={[1, 2]}
      camera={{ position: [0, 0, 8], fov: 60 }}
      style={{ background: "transparent" }}
    >
      <Particles />
    </Canvas>
  );
}
