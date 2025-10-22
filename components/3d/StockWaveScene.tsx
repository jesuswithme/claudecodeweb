'use client';

import { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Stars } from '@react-three/drei';
import { StockWave } from './StockWave';
import { NebulaParticles } from './NebulaParticles';
import { WaveData, Stock } from '@/types/stock';

interface StockWaveSceneProps {
  waveDataArray: WaveData[];
  onStockClick?: (stock: Stock) => void;
}

function Scene({ waveDataArray, onStockClick }: StockWaveSceneProps) {
  return (
    <>
      {/* Camera */}
      <PerspectiveCamera makeDefault position={[30, 25, 30]} fov={60} />

      {/* Lights */}
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#4ade80" />
      <pointLight position={[0, 20, 0]} intensity={0.8} color="#60a5fa" />

      {/* Background */}
      <Stars
        radius={100}
        depth={50}
        count={5000}
        factor={4}
        saturation={0}
        fade
        speed={1}
      />

      {/* Stock Waves */}
      {waveDataArray.map((waveData, index) => (
        <StockWave
          key={`${waveData.stock.symbol}-${index}`}
          waveData={waveData}
          onClick={onStockClick}
        />
      ))}

      {/* Nebula Particles */}
      <NebulaParticles waveDataArray={waveDataArray} particlesPerWave={50} />

      {/* Controls */}
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        rotateSpeed={0.5}
        zoomSpeed={0.8}
        minDistance={20}
        maxDistance={100}
      />
    </>
  );
}

export function StockWaveScene({ waveDataArray, onStockClick }: StockWaveSceneProps) {
  return (
    <div className="w-full h-full">
      <Canvas className="bg-gradient-to-b from-slate-950 to-slate-900">
        <Suspense fallback={null}>
          <Scene waveDataArray={waveDataArray} onStockClick={onStockClick} />
        </Suspense>
      </Canvas>
    </div>
  );
}
