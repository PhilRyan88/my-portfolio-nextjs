import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { cameraConfig } from '@/config/camera';
import * as THREE from 'three';
import { useAnimationStore } from '@/store/animationStore';

export const useMouseTilt = (
  cameraRef: React.RefObject<THREE.PerspectiveCamera | null>
) => {
  const targetPositionRef = useRef(new THREE.Vector3());
  const reducedMotionRef = useRef(false);
  const checkedRef = useRef(false);
  const { phase } = useAnimationStore();

  useFrame((state, delta) => {
    if (!checkedRef.current && typeof window !== 'undefined') {
      reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      checkedRef.current = true;
    }
    if (!cameraRef.current || phase !== 'unlocked' || reducedMotionRef.current) return;

    const { x, y } = state.pointer;
    const clampedDelta = Math.min(delta, 0.05);
    const factor = 1 - Math.exp(-4.5 * clampedDelta);

    targetPositionRef.current.set(
      -2 + x * cameraConfig.mouseInfluence.x,
      0 + y * cameraConfig.mouseInfluence.y,
      6
    );

    cameraRef.current.position.lerp(targetPositionRef.current, factor);
    cameraRef.current.lookAt(-1, 0, 0);
  });
};
