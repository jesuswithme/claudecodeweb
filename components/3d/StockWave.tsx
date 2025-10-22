'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { WaveData } from '@/types/stock';
import { createWaveGeometry, defaultWaveConfig } from '@/lib/waveGenerator';

interface StockWaveProps {
  waveData: WaveData;
  onClick?: (stock: any) => void;
}

export function StockWave({ waveData, onClick }: StockWaveProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const timeRef = useRef(0);

  const material = useMemo(() => {
    return new THREE.MeshPhongMaterial({
      color: waveData.color,
      wireframe: false,
      transparent: true,
      opacity: 0.8,
      side: THREE.DoubleSide,
      shininess: 100,
      emissive: waveData.color,
      emissiveIntensity: 0.3,
    });
  }, [waveData.color]);

  useFrame((state, delta) => {
    if (meshRef.current) {
      timeRef.current += delta;

      const geometry = createWaveGeometry(waveData, timeRef.current, defaultWaveConfig);
      meshRef.current.geometry.dispose();
      meshRef.current.geometry = geometry;

      // Gentle floating animation
      meshRef.current.position.y = Math.sin(timeRef.current * 0.5) * 0.2;
    }
  });

  return (
    <mesh
      ref={meshRef}
      position={waveData.position}
      rotation={[-Math.PI / 2, 0, 0]}
      material={material}
      onClick={() => onClick && onClick(waveData.stock)}
    >
      <planeGeometry args={[2, 2, 32, 32]} />
    </mesh>
  );
}
