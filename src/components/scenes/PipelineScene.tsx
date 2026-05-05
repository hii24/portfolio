"use client";

import { useRef, useMemo, useState, forwardRef, useImperativeHandle } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { pipelinePhases } from "@/lib/data";

interface SceneState {
  phase: number; // 0..pipelinePhases.length-1, fractional
}

const sceneState: SceneState = { phase: 0 };

export interface PipelineSceneHandle {
  setPhase: (phase: number) => void;
}

function Nodes() {
  const groupRef = useRef<THREE.Group>(null);
  const nodes = pipelinePhases;
  const positions = useMemo(
    () =>
      nodes.map(
        (_, i) =>
          new THREE.Vector3((i - (nodes.length - 1) / 2) * 2.6, 0, 0)
      ),
    [nodes]
  );

  // Smoothed phase — eases the externally-driven scroll value to remove micro-jitter
  const smoothPhase = useRef(0);
  // Reusable temp vec to avoid allocs in useFrame
  const tmpScale = useRef(new THREE.Vector3());

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;

    // Damp the externally set phase toward target — kills snap on integer crossings
    const target = sceneState.phase;
    const damping = 1 - Math.exp(-delta * 12); // responsive but smooth
    smoothPhase.current += (target - smoothPhase.current) * damping;
    const phase = smoothPhase.current;

    groupRef.current.children.forEach((child, i) => {
      const distance = Math.abs(i - phase);
      // Sharper falloff — only the closest node shines, others recede
      const focused = Math.max(0, 1 - distance);
      const focusedSharp = focused * focused; // ease-in for stronger contrast

      // Active node scales up, others shrink toward 0.4
      const targetScale = 0.4 + focusedSharp * 0.9;
      tmpScale.current.set(targetScale, targetScale, targetScale);
      child.scale.lerp(tmpScale.current, 0.12);

      // Float bob — different per node
      child.position.y = Math.sin(t * 0.7 + i * 0.9) * 0.18;

      // Slight rotation
      (child as THREE.Group).rotation.y = t * 0.3 + i * 0.4;

      // Wireframe (outer) opacity — distance-based
      const outer = (child as THREE.Group).children[0] as THREE.Mesh;
      const outerMat = outer?.material as THREE.MeshBasicMaterial | undefined;
      if (outerMat) {
        outerMat.opacity = 0.05 + focused * 0.35;
      }

      // Inner solid core opacity & color
      const inner = (child as THREE.Group).children[1] as THREE.Mesh;
      const innerMat = inner?.material as THREE.MeshBasicMaterial | undefined;
      if (innerMat) {
        innerMat.opacity = 0.1 + focusedSharp * 0.7;
      }
    });

    // Smooth camera interpolation between adjacent node positions (no snap)
    const phaseClamped = Math.max(0, Math.min(phase, positions.length - 1));
    const lower = Math.floor(phaseClamped);
    const upper = Math.min(lower + 1, positions.length - 1);
    const frac = phaseClamped - lower;
    const targetX =
      positions[lower].x + (positions[upper].x - positions[lower].x) * frac;

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      targetX,
      0.1
    );
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      6 - Math.sin((phase / nodes.length) * Math.PI) * 1.2,
      0.1
    );
    state.camera.lookAt(targetX, 0, 0);
  });

  return (
    <group ref={groupRef}>
      {nodes.map((node, i) => (
        <group key={node.id} position={positions[i].toArray()}>
          {/* Outer glow icosahedron */}
          <mesh>
            <icosahedronGeometry args={[0.9, 1]} />
            <meshBasicMaterial
              color={node.color}
              transparent
              opacity={0.3}
              wireframe
            />
          </mesh>
          {/* Inner solid core */}
          <mesh scale={0.55}>
            <sphereGeometry args={[0.6, 24, 24]} />
            <meshBasicMaterial color={node.color} transparent opacity={0.6} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function generateFlowingPositions(count: number) {
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    arr[i * 3] = (Math.random() - 0.5) * 14;
    arr[i * 3 + 1] = (Math.random() - 0.5) * 4;
    arr[i * 3 + 2] = (Math.random() - 0.5) * 4;
  }
  return arr;
}

function FlowingParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 250;

  // Lazy-init via useState — runs once
  const [positions] = useState(() => generateFlowingPositions(count));

  useFrame((state) => {
    if (!pointsRef.current) return;
    const positions = pointsRef.current.geometry.attributes.position
      .array as Float32Array;
    const t = state.clock.elapsedTime;

    for (let i = 0; i < count; i++) {
      // Flow particles left to right
      positions[i * 3] += 0.02;
      if (positions[i * 3] > 7) positions[i * 3] = -7;

      // Gentle wave on Y
      positions[i * 3 + 1] += Math.sin(t + i) * 0.001;
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#00f7ff"
        size={0.025}
        transparent
        opacity={0.5}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

export const PipelineScene = forwardRef<PipelineSceneHandle>((_, ref) => {
  useImperativeHandle(ref, () => ({
    setPhase: (phase: number) => {
      sceneState.phase = phase;
    },
  }));

  return (
    <Canvas
      gl={{
        antialias: false,
        powerPreference: "high-performance",
        alpha: true,
      }}
      dpr={[1, 2]}
      camera={{ position: [0, 0, 6], fov: 55 }}
      style={{ background: "transparent" }}
    >
      <Nodes />
      <FlowingParticles />
      <ambientLight intensity={0.5} />
    </Canvas>
  );
});

PipelineScene.displayName = "PipelineScene";
