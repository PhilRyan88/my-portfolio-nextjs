'use client';

import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing';
import { useTheme } from '../ui/ThemeProvider';

export const Effects = () => {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  return (
    <EffectComposer multisampling={0}>
      <Bloom
        luminanceThreshold={isLight ? 1.05 : 0.9}
        luminanceSmoothing={0.85}
        intensity={isLight ? 0.35 : 0.7}
      />
      <Noise opacity={isLight ? 0.008 : 0.014} />
      <Vignette eskil={false} offset={0.2} darkness={isLight ? 0.12 : 0.55} />
    </EffectComposer>
  );
};
