'use client';

import { Environment, Sparkles } from '@react-three/drei';
import { sceneConfig } from '@/config/scene';
import { useAnimationStore } from '@/store/animationStore';
import { useTheme } from '../ui/ThemeProvider';

export const SceneEnvironment = () => {
  const { phase } = useAnimationStore();
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const particleCount =
    phase === 'scanning'
      ? Math.round(sceneConfig.particles.scanCount * 0.65)
      : Math.round(sceneConfig.particles.idleCount * 0.45);

  return (
    <>
      <Environment preset={isLight ? 'studio' : 'city'} />

      <Sparkles
        count={particleCount}
        scale={11}
        size={isLight ? 1.8 : 2}
        speed={0.28}
        opacity={isLight ? 0.28 : 0.22}
        color={isLight ? '#9E7410' : '#D4AF37'}
      />
    </>
  );
};
