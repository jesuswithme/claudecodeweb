'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { WaveData } from '@/types/stock';
import { generateNebulaParticles, generateParticleColors } from '@/lib/waveGenerator';

interface NebulaParticlesProps {
  waveDataArray: WaveData[];
  particlesPerWave?: number;
}

export function NebulaParticles({
  waveDataArray,
  particlesPerWave = 50
}: NebulaParticlesProps) {
  const particlesRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    return {
      positions: generateNebulaParticles(waveDataArray, particlesPerWave),
      colors: generateParticleColors(waveDataArray, particlesPerWave),
    };
  }, [waveDataArray, particlesPerWave]);

  const particleMaterial = useMemo(() => {
    return new THREE.PointsMaterial({
      size: 0.15,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
  }, []);

  useFrame((state) => {
    if (particlesRef.current) {
      const positions = particlesRef.current.geometry.attributes.position;
      const time = state.clock.getElapsedTime();

      for (let i = 0; i < positions.count; i++) {
        const i3 = i * 3;
        const x = positions.array[i3];
        const z = positions.array[i3 + 2];

        // Create flowing nebula effect
        const distance = Math.sqrt(x * x + z * z);
        const wave = Math.sin(distance * 0.5 - time * 2) * 0.5;
        const wave2 = Math.cos(distance * 0.3 - time * 1.5) * 0.3;

        positions.array[i3 + 1] += (wave + wave2) * 0.02;

        // Reset particles that drift too far
        if (positions.array[i3 + 1] > 20) {
          positions.array[i3 + 1] = 0;
        }
      }

      positions.needsUpdate = true;

      // Rotate particle system slowly
      particlesRef.current.rotation.y += 0.0005;
    }
  });

  return (
    <points ref={particlesRef} material={particleMaterial}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
    </points>
  );
}
