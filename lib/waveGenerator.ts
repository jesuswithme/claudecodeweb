import { Stock, WaveData } from '@/types/stock';
import * as THREE from 'three';

export interface WaveConfig {
  gridSize: number;
  spacing: number;
  waveHeight: number;
  frequency: number;
}

export const defaultWaveConfig: WaveConfig = {
  gridSize: 50,
  spacing: 2,
  waveHeight: 5,
  frequency: 0.5,
};

/**
 * Generate wave data from stock information
 * Amplitude is based on price change percentage
 * Color is based on positive/negative performance
 */
export function generateWaveDataFromStocks(
  stocks: Stock[],
  startX: number = 0,
  startZ: number = 0,
  spacing: number = 10
): WaveData[] {
  return stocks.map((stock, index) => {
    const col = index % 5;
    const row = Math.floor(index / 5);

    const amplitude = Math.abs(stock.changePercent) * 2;
    const frequency = Math.min(stock.volume / 10000000, 3);

    // Color based on performance
    let color: string;
    if (stock.changePercent > 2) {
      color = '#00ff88'; // Bright green for strong gains
    } else if (stock.changePercent > 0) {
      color = '#4ade80'; // Green for gains
    } else if (stock.changePercent > -2) {
      color = '#f87171'; // Red for losses
    } else {
      color = '#dc2626'; // Dark red for strong losses
    }

    return {
      position: [
        startX + col * spacing,
        0,
        startZ + row * spacing,
      ] as [number, number, number],
      amplitude,
      frequency,
      color,
      stock,
    };
  });
}

/**
 * Create wave geometry based on stock data
 */
export function createWaveGeometry(
  waveData: WaveData,
  time: number,
  config: WaveConfig = defaultWaveConfig
): THREE.BufferGeometry {
  const geometry = new THREE.PlaneGeometry(
    config.spacing * 0.8,
    config.spacing * 0.8,
    32,
    32
  );

  const positions = geometry.attributes.position;
  const [baseX, baseY, baseZ] = waveData.position;

  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i);
    const z = positions.getY(i);

    // Create wave effect based on stock performance
    const distance = Math.sqrt(x * x + z * z);
    const wave = Math.sin(distance * waveData.frequency - time * 2) * waveData.amplitude;
    const wave2 = Math.cos(distance * waveData.frequency * 0.5 - time * 1.5) * waveData.amplitude * 0.5;

    positions.setZ(i, wave + wave2);
  }

  positions.needsUpdate = true;
  geometry.computeVertexNormals();

  return geometry;
}

/**
 * Generate particle positions for nebula effect
 */
export function generateNebulaParticles(
  waveDataArray: WaveData[],
  particlesPerWave: number = 100
): Float32Array {
  const totalParticles = waveDataArray.length * particlesPerWave;
  const positions = new Float32Array(totalParticles * 3);

  waveDataArray.forEach((waveData, waveIndex) => {
    const [baseX, baseY, baseZ] = waveData.position;
    const spread = 5;

    for (let i = 0; i < particlesPerWave; i++) {
      const index = (waveIndex * particlesPerWave + i) * 3;

      // Random position around wave center
      positions[index] = baseX + (Math.random() - 0.5) * spread;
      positions[index + 1] = baseY + Math.random() * waveData.amplitude;
      positions[index + 2] = baseZ + (Math.random() - 0.5) * spread;
    }
  });

  return positions;
}

/**
 * Generate colors for particles based on stock performance
 */
export function generateParticleColors(
  waveDataArray: WaveData[],
  particlesPerWave: number = 100
): Float32Array {
  const totalParticles = waveDataArray.length * particlesPerWave;
  const colors = new Float32Array(totalParticles * 3);

  waveDataArray.forEach((waveData, waveIndex) => {
    const color = new THREE.Color(waveData.color);

    for (let i = 0; i < particlesPerWave; i++) {
      const index = (waveIndex * particlesPerWave + i) * 3;
      colors[index] = color.r;
      colors[index + 1] = color.g;
      colors[index + 2] = color.b;
    }
  });

  return colors;
}
