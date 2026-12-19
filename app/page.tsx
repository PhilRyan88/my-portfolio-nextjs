'use client';

import { useEffect } from 'react';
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
import { useAudio } from '@/hooks/useAudio';
import { useAnimationStore } from '@/store/animationStore';

export default function Home() {
  const { playAmbientSound } = useAudio();
  const { phase, isCardExpanded, setIsCardExpanded, setIsHovered, setIsFlipped } = useAnimationStore();

  useEffect(() => {
    const handleInteraction = () => {
      playAmbientSound();
      window.removeEventListener('click', handleInteraction);
    };
    window.addEventListener('click', handleInteraction);
    return () => window.removeEventListener('click', handleInteraction);
  }, [playAmbientSound]);

  // Allow Escape key to close expanded 3D card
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
        {/* DOM Portfolio Layer - Fades in smoothly once card docks */}
        <div
          className={`relative z-10 transition-opacity duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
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

        {/* Backdrop Dim/Blur when 3D card is expanded */}
        <AnimatePresence>
          {phase === 'docked' && isCardExpanded && (
            <motion.div
              key="card-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 z-[90] backdrop-blur-lg pointer-events-auto cursor-pointer flex flex-col items-center justify-end pb-12 sm:pb-16"
              style={{ backgroundColor: 'var(--scrim)' }}
              onClick={() => {
                setIsCardExpanded(false);
                setIsFlipped(false);
              }}
            >
              <div className="flex items-center gap-3 pointer-events-auto" onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  onClick={() => setIsFlipped(!useAnimationStore.getState().isFlipped)}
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

        {/* 3D Canvas Layer (Scrolls away with Hero) */}
        <div className="absolute top-0 left-0 w-full h-[100lvh] z-[100] pointer-events-none">
          <CanvasScene />
        </div>

        {/* Interactive Overlay Hit-Target over Docked 3D Card */}
        {phase === 'docked' && !isCardExpanded && (
          <div className="absolute top-0 left-0 w-full h-[100lvh] z-[110] pointer-events-none">
            <button
              type="button"
              className="absolute cursor-pointer pointer-events-auto md:right-[10vw] md:top-[25vh] md:w-[15vw] md:h-[25vh] max-md:left-1/2 max-md:-translate-x-1/2 max-md:top-[62vh] max-md:w-[54vw] max-md:h-[19vh]"
              onClick={() => setIsCardExpanded(true)}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              data-cursor-text="INSPECT"
              aria-label="Inspect 3D Titanium Card"
            />
          </div>
        )}
      </main>
    </SmoothScroll>
  );
}
