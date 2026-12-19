'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useLenis } from 'lenis/react';

export function MobileBackToTop() {
  const [visible, setVisible] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const checkScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;
      const maxScroll = docHeight - winHeight;

      // Appear once user has scrolled near the bottom (last 28% or > 75% progress)
      if (maxScroll > 200) {
        const progress = scrollY / maxScroll;
        setVisible(progress >= 0.72 || maxScroll - scrollY < 520);
      } else {
        setVisible(false);
      }
    };

    checkScroll();
    window.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, []);

  const handleGoTop = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (lenis) {
      lenis.scrollTo(0, { immediate: prefersReduced, duration: prefersReduced ? 0 : 1.1 });
    } else {
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={handleGoTop}
          aria-label="Go to top"
          initial={{ opacity: 0, y: 20, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.92 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="md:hidden fixed bottom-6 right-5 z-[125] inline-flex items-center gap-2 pl-3.5 pr-4 py-3 rounded-full bg-[var(--ink)] text-[var(--bg)] shadow-[0_14px_34px_-10px_rgba(0,0,0,0.55)] border border-[var(--hairline-strong)] active:scale-95 transition-transform cursor-pointer"
        >
          <span className="w-5 h-5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] flex items-center justify-center">
            <ArrowUp className="w-3 h-3" strokeWidth={2.5} />
          </span>
          <span className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase">
            Go to top
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
