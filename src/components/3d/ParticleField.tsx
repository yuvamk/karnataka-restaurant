"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ParticlePointsProps {
  count: number;
}

const ParticlePoints: React.FC<ParticlePointsProps> = ({ count }) => {
  const pointsRef = useRef<THREE.Points>(null);

  // Generate stable random positions and drift speeds
  const [positions, speeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sp = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      // x, y, z positions distributed in space
      pos[i * 3] = (Math.random() - 0.5) * 8; // width
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6; // height
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4; // depth
      sp[i] = 0.05 + Math.random() * 0.15; // slow float velocity
    }
    return [pos, sp];
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const geo = pointsRef.current.geometry;
    const posArr = geo.attributes.position.array as Float32Array;

    for (let i = 0; i < count; i++) {
      // Drift upwards
      posArr[i * 3 + 1] += speeds[i] * delta;
      
      // Horizontal drift (subtle sine wave wobble)
      posArr[i * 3] += Math.sin(state.clock.elapsedTime + i) * 0.001;

      // Wrap around bounds
      if (posArr[i * 3 + 1] > 3) {
        posArr[i * 3 + 1] = -3;
        posArr[i * 3] = (Math.random() - 0.5) * 8; // re-randomize x slightly
      }
    }
    geo.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#E0BD62" // Warm Gold
        transparent
        opacity={0.45}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

export const ParticleField: React.FC<{ isMobile?: boolean }> = ({ isMobile = false }) => {
  return (
    <div className="absolute inset-0 pointer-events-none z-10 w-full h-full overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        gl={{ alpha: true, antialias: false }} // Optimize WebGL footprint
        style={{ background: "transparent" }}
      >
        <ParticlePoints count={isMobile ? 60 : 180} />
      </Canvas>
    </div>
  );
};
