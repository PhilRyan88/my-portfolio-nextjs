'use client';

import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { CameraRig } from './CameraRig';
import { Lights } from './Lights';
import { SceneEnvironment } from './Environment';
import { Effects } from './Effects';
import { CardGroup } from '../card/CardGroup';
import { Loader } from '@react-three/drei';
import { Info } from 'lucide-react';
import { useAnimationStore } from '@/store/animationStore';

const DesktopNotice = () => {
  const { phase } = useAnimationStore();
  if (phase !== 'scanning') return null;
  return (
    <div className="md:hidden absolute top-[76vh] left-0 w-full flex justify-center z-[9999] pointer-events-none px-6">
      <div className="flex items-center gap-2 text-[var(--accent)] bg-[var(--surface-strong)] px-4 py-2 rounded-full border border-[var(--hairline-strong)] backdrop-blur-md shadow-[var(--shadow-soft)]">
        <Info size={14} />
        <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--ink)]">
          Best experienced on desktop
        </p>
      </div>
    </div>
  );
};

export const CanvasScene = () => {
  const { phase } = useAnimationStore();

  return (
    <div className="w-full h-full pointer-events-none">
      <Canvas
        style={{ pointerEvents: 'none' }}
        shadows
        dpr={[1, 2]}
        gl={{
          powerPreference: 'high-performance',
          antialias: true,
          alpha: true,
          toneMappingExposure: 1.15,
        }}
      >
        <Suspense fallback={null}>
          <CameraRig />
          <Lights />
          <SceneEnvironment />
          <CardGroup />
          <Effects />
        </Suspense>
      </Canvas>
      {phase !== 'docked' && <Loader />}
      <DesktopNotice />
    </div>
  );
};
