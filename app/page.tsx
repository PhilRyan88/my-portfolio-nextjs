'use client';

import { useEffect, useCallback, useSyncExternalStore } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CanvasScene } from './components/scene/CanvasScene';
import { Hero } from './components/portfolio/Hero';
import { PhotographyEntry } from './components/portfolio/PhotographyEntry';
import { Cinematography } from './components/portfolio/Cinematography';
import { Developer } from './components/portfolio/Developer';
import { Experience } from './components/portfolio/Experience';
import { Skills } from './components/portfolio/Skills';
import { Footer } from './components/ui/Footer';
import { Navbar } from './components/ui/Navbar';
import { SmoothScroll } from './components/ui/SmoothScroll';
import { MobileBackToTop } from './components/ui/MobileBackToTop';
import { MobileIntroLoader } from './components/ui/MobileIntroLoader';
import { MobileProfileCard } from './components/ui/MobileProfileCard';
import { useAudio } from '@/hooks/useAudio';
import { useAnimationStore } from '@/store/animationStore';

const DESKTOP_QUERY = '(min-width: 768px)';

function subscribeDesktop(callback: () => void) {
  const mq = window.matchMedia(DESKTOP_QUERY);
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getDesktopSnapshot(): boolean {
  return window.matchMedia(DESKTOP_QUERY).matches;
}

function getServerDesktopSnapshot(): boolean | null {
  return null;
}

export default function Home() {
  const { playAmbientSound } = useAudio();
  const {
    phase,
    setPhase,
    isCardExpanded,
    setIsCardExpanded,
    setIsHovered,
    isFlipped,
    setIsFlipped,
  } = useAnimationStore();

  // Returns null on SSR, true on md+ desktop, false on mobile (<768px).
  // Mobile never mounts WebGL CanvasScene, completely eliminating card flicker.
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    getServerDesktopSnapshot
  );

  const isMobile = isDesktop === false;
  const showMobileLoader = isMobile && phase !== 'docked';

  const handleMobileIntroDone = useCallback(() => {
    setPhase('docked');
  }, [setPhase]);

  useEffect(() => {
    const handleInteraction = () => {
      playAmbientSound();
      window.removeEventListener('click', handleInteraction);
    };
    window.addEventListener('click', handleInteraction);
    return () => window.removeEventListener('click', handleInteraction);
  }, [playAmbientSound]);

  // Allow Escape key to close expanded card viewer
  useEffect(() => {
    if (!isCardExpanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsCardExpanded(false);
        setIsFlipped(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCardExpanded, setIsCardExpanded, setIsFlipped]);

  return (
    <SmoothScroll>
      <main
        className={`relative w-full text-[var(--ink)] ${
          phase !== 'docked' ? 'h-[100lvh] overflow-hidden' : 'min-h-screen'
        }`}
      >
        {/* Mobile-only Aperture Curtain Loader (replaces flickering WebGL card intro) */}
        <MobileIntroLoader visible={showMobileLoader} onComplete={handleMobileIntroDone} />

        {/* DOM Portfolio Layer - Fades in smoothly once intro completes */}
        <div
          className={`relative z-10 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            phase === 'docked' ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <Navbar />
          <div className="w-full block">
            <Hero />
            <Developer />
            <PhotographyEntry />
            <Cinematography />
            <Experience />
            <Skills />
            <Footer />
          </div>
          <MobileBackToTop />
        </div>

        {/* Backdrop & Controls when Card is Expanded */}
        <AnimatePresence>
          {phase === 'docked' && isCardExpanded && (
            <motion.div
              key="card-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 z-[160] md:z-[90] backdrop-blur-lg pointer-events-auto cursor-pointer flex flex-col items-center justify-center md:justify-end gap-8 px-6 pb-12 sm:pb-16"
              style={{ backgroundColor: 'var(--scrim)' }}
              onClick={() => {
                setIsCardExpanded(false);
                setIsFlipped(false);
              }}
            >
              {/* Mobile enlarged zero-flicker titanium card */}
              {isMobile && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 10 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full max-w-[360px]"
                  onClick={(e) => e.stopPropagation()}
                >
                  <MobileProfileCard flipped={isFlipped} onFlipChange={setIsFlipped} />
                </motion.div>
              )}

              <div
                className="flex items-center gap-3 pointer-events-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setIsFlipped(!isFlipped)}
                  className="h-10 px-5 rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-strong)] text-[var(--ink)] font-mono text-[10px] tracking-[0.2em] uppercase hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                >
                  Flip Card
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsCardExpanded(false);
                    setIsFlipped(false);
                  }}
                  aria-label="Close card viewer"
                  className="h-10 px-4 rounded-full bg-[var(--ink)] text-[var(--bg)] font-mono text-[10px] tracking-[0.2em] uppercase inline-flex items-center gap-1.5 hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Close</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Desktop-only 3D WebGL Canvas Layer (Never mounted on mobile) this is a sample comment */}
        
        {isDesktop === true && (
          <>
            <div className="absolute top-0 left-0 w-full h-[100lvh] z-[100] pointer-events-none">
              <CanvasScene />
            </div>

            {phase === 'docked' && !isCardExpanded && (
              <div className="absolute top-0 left-0 w-full h-[100lvh] z-[110] pointer-events-none">
                <button
                  type="button"
                  className="absolute cursor-pointer pointer-events-auto right-[10vw] top-[25vh] w-[15vw] h-[25vh]"
                  onClick={() => setIsCardExpanded(true)}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                  data-cursor-text="INSPECT"
                  aria-label="Inspect 3D Titanium Card"
                />
              </div>
            )}
          </>
        )}
      </main>
    </SmoothScroll>
  );
}
