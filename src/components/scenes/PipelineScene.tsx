"use client";

import { useRef, useMemo, useEffect, forwardRef, useImperativeHandle } from "react";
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
  const positions = useMemo(() => {
    return nodes.map((_, i) => new THREE.Vector3((i - (nodes.length - 1) / 2) * 2.6, 0, 0));
  }, [nodes.length, nodes]);

  const colors = useMemo(
    () => nodes.map((n) => new THREE.Color(n.color)),
    [nodes]
  );

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const phase = sceneState.phase;

    groupRef.current.children.forEach((child, i) => {
      const distance = Math.abs(i - phase);
      const focused = 1 - Math.min(distance, 1);

      // Active node scales up, others fade
      const targetScale = 0.7 + focused * 0.6;
      child.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.08
      );

      // Float bob — different per node
      child.position.y = Math.sin(t * 0.7 + i * 0.9) * 0.18;

      // Slight rotation
      (child as THREE.Group).rotation.y = t * 0.3 + i * 0.4;

      // Inner mesh opacity
      const inner = child.children[0] as THREE.Mesh;
      const mat = inner?.material as THREE.MeshBasicMaterial | undefined;
      if (mat) {
        mat.opacity = 0.25 + focused * 0.55;
        mat.color.lerp(colors[i], 0.1);
      }
    });

    // Camera follow phase
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      positions[Math.round(phase)]?.x ?? 0,
      0.06
    );
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      6 - Math.sin(phase * Math.PI / nodes.length) * 1.2,
      0.06
    );
    state.camera.lookAt(positions[Math.round(phase)]?.x ?? 0, 0, 0);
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

      {/* Connecting lines between nodes */}
      <ConnectingLines positions={positions} />
    </group>
  );
}

function ConnectingLines({ positions }: { positions: THREE.Vector3[] }) {
  const lineRef = useRef<THREE.LineSegments>(null);

  const geometry = useMemo(() => {
    const points: number[] = [];
    for (let i = 0; i < positions.length - 1; i++) {
      const a = positions[i];
      const b = positions[i + 1];
      // Subdivide for shimmer effect
      const segments = 20;
      for (let s = 0; s < segments; s++) {
        const t1 = s / segments;
        const t2 = (s + 1) / segments;
        points.push(
          a.x + (b.x - a.x) * t1,
          0,
          0,
          a.x + (b.x - a.x) * t2,
          0,
          0
        );
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(points, 3)
    );
    return geo;
  }, [positions]);

  useFrame((state) => {
    if (!lineRef.current) return;
    const mat = lineRef.current.material as THREE.LineBasicMaterial;
    mat.opacity =
      0.15 + Math.sin(state.clock.elapsedTime * 2) * 0.05;
  });

  return (
    <lineSegments ref={lineRef} geometry={geometry}>
      <lineBasicMaterial color="#00f7ff" transparent opacity={0.2} />
    </lineSegments>
  );
}

function FlowingParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 800;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 4;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    return arr;
  }, []);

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
