'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { sceneConfig } from '@/config/scene';
import { useTheme } from '../ui/ThemeProvider';

export const Lights = () => {
  const areaLightRef = useRef<THREE.RectAreaLight>(null);
  const { theme } = useTheme();
  const isLight = theme === 'light';

  useFrame((state) => {
    if (areaLightRef.current) {
      const base = isLight ? sceneConfig.lighting.areaLightIntensity * 1.15 : sceneConfig.lighting.areaLightIntensity;
      areaLightRef.current.intensity = base + Math.sin(state.clock.elapsedTime * 0.8) * 0.3;
    }
  });

  return (
    <>
      <ambientLight intensity={isLight ? 0.5 : 0.2} />
      {/* Main Key Light */}
      <directionalLight
        position={[5, 8, 5]}
        intensity={isLight ? 2.1 : 1.6}
        castShadow
        shadow-mapSize={[2048, 2048]}
        color={isLight ? '#fffdf8' : '#ffffff'}
      />
      {/* Cool Rim Light */}
      <directionalLight
        position={[-8, 8, -5]}
        intensity={isLight ? 1.4 : 2.0}
        color={isLight ? '#e8e4da' : '#dbeafe'}
      />
      {/* Warm Gold Bounce Fill */}
      <directionalLight
        position={[0, -5, 5]}
        intensity={isLight ? 0.9 : 0.55}
        color="#f5e1a4"
      />
      {/* Front-corner Specular Highlight */}
      <directionalLight position={[-10, 10, 10]} intensity={1.2} color="#ffffff" />

      <rectAreaLight
        ref={areaLightRef}
        width={15}
        height={15}
        color={isLight ? '#fff8e8' : '#ffffff'}
        intensity={sceneConfig.lighting.areaLightIntensity * 0.7}
        position={[-5, 5, 5]}
        lookAt={[0, 0, 0]}
      />
    </>
  );
};
