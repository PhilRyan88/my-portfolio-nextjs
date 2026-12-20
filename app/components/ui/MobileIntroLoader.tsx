'use client';

import { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface MobileIntroLoaderProps {
  visible: boolean;
  onComplete: () => void;
}

const TOTAL_TICKS = 48;

function getStageLabel(progress: number): { code: string; label: string } {
  if (progress >= 100) return { code: 'AF-LOCK', label: 'READY · ED. 2026' };
  if (progress >= 68) return { code: '03', label: 'PHOTOGRAPHY ARCHIVE' };
  if (progress >= 34) return { code: '02', label: 'CINEMA & MOTION' };
  return { code: '01', label: 'SYSTEMS & CODE' };
}

export function MobileIntroLoader({ visible, onComplete }: MobileIntroLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [locked, setLocked] = useState(false);

  const ticks = useMemo(
    () =>
      Array.from({ length: TOTAL_TICKS }, (_, i) => ({
        index: i,
        angle: (i / TOTAL_TICKS) * 360,
        isMajor: i % 4 === 0,
      })),
    []
  );

  useEffect(() => {
    if (!visible) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      const id = requestAnimationFrame(() => {
        setProgress(100);
        setLocked(true);
        onComplete();
      });
      return () => cancelAnimationFrame(id);
    }

    const duration = 1850;
    const start = performance.now();
    let rafId = 0;
    let lastProgress = -1;
    let finishTimer: ReturnType<typeof setTimeout> | null = null;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Weighted mechanical ease: brisk initial wind, velvety settle into AF-lock
      const eased = 1 - Math.pow(1 - t, 3.2);
      const next = Math.round(eased * 100);

      if (next !== lastProgress) {
        lastProgress = next;
        setProgress(next);
      }

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setLocked(true);
        try {
          if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
            navigator.vibrate(10);
          }
        } catch {
          // Silently ignore unsupported haptic APIs
        }
        finishTimer = setTimeout(() => {
          onComplete();
        }, 380);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (finishTimer) clearTimeout(finishTimer);
    };
  }, [visible, onComplete]);

  const stage = getStageLabel(progress);
  const litTicks = Math.round((progress / 100) * TOTAL_TICKS);
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress / 100);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="mobile-iris-shutter"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 1, transition: { duration: 0.78 } }}
          onClick={onComplete}
          className="md:hidden fixed inset-0 z-[300] select-none overflow-hidden cursor-pointer"
        >
          {/* TOP SHUTTER DOOR */}
          <motion.div
            initial={{ y: '0%' }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.76, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-x-0 top-0 h-1/2 bg-[var(--bg)] border-b border-[var(--accent)]/40 overflow-hidden"
          >
            <div className="absolute inset-0 atelier-grid-bg opacity-65 pointer-events-none" />
            <div className="absolute inset-0 atelier-grain pointer-events-none" />
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-[88vw] h-[88vw] max-w-[420px] max-h-[420px] rounded-full blur-[95px] pointer-events-none"
              style={{ background: 'radial-gradient(circle, var(--accent-soft) 0%, transparent 68%)' }}
            />
            {/* Top-left viewfinder corner bracket */}
            <div className="absolute top-6 left-5 w-4 h-4 border-t border-l border-[var(--hairline-strong)]" />
            {/* Top-right viewfinder corner bracket */}
            <div className="absolute top-6 right-5 w-4 h-4 border-t border-r border-[var(--hairline-strong)]" />
          </motion.div>

          {/* BOTTOM SHUTTER DOOR */}
          <motion.div
            initial={{ y: '0%' }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.76, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[var(--bg)] border-t border-[var(--accent)]/40 overflow-hidden"
          >
            <div className="absolute inset-0 atelier-grid-bg opacity-65 pointer-events-none" />
            <div className="absolute inset-0 atelier-grain pointer-events-none" />
            <div
              aria-hidden="true"
              className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[88vw] h-[88vw] max-w-[420px] max-h-[420px] rounded-full blur-[95px] pointer-events-none"
              style={{ background: 'radial-gradient(circle, var(--accent-soft) 0%, transparent 68%)' }}
            />
            {/* Bottom-left viewfinder corner bracket */}
            <div className="absolute bottom-6 left-5 w-4 h-4 border-b border-l border-[var(--hairline-strong)]" />
            {/* Bottom-right viewfinder corner bracket */}
            <div className="absolute bottom-6 right-5 w-4 h-4 border-b border-r border-[var(--hairline-strong)]" />
          </motion.div>

          {/* CENTER SEAM FLASH — Razor-thin burnished gold parting line */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={
              locked
                ? { scaleX: 1, opacity: [0, 1, 0.85] }
                : { scaleX: progress / 100, opacity: 0.35 }
            }
            exit={{ opacity: 0, scaleY: 0 }}
            transition={{ duration: locked ? 0.28 : 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] origin-center z-20"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, var(--accent) 18%, var(--accent) 82%, transparent 100%)',
              boxShadow: locked ? '0 0 18px var(--accent)' : 'none',
            }}
          />

          {/* HUD CHROME (Fades & scales gently right as doors part) */}
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.06 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-30 w-full h-full flex flex-col justify-between px-7 py-9 text-[var(--ink)]"
          >
            {/* TOP VIEWFINDER TELEMETRY */}
            <div className="flex items-start justify-between font-mono text-[9.5px] tracking-[0.2em] uppercase text-[var(--ink-muted)]">
              <div className="flex flex-col gap-1">
                <span className="inline-flex items-center gap-2 text-[var(--ink)] font-medium">
                  <span
                    className={`w-1.5 h-1.5 rounded-full transition-colors duration-200 ${
                      locked ? 'bg-[var(--accent)]' : 'bg-[var(--status-live)]'
                    }`}
                  />
                  A.SOORAJ
                </span>
                <span className="tabular-nums opacity-65">09.1271° N</span>
              </div>

              <div className="flex flex-col items-end gap-1 tabular-nums">
                <span className="text-[var(--ink)] font-medium">ISO 100 · f/1.4</span>
                <span className="opacity-65">1/125s · ED. 26</span>
              </div>
            </div>

            {/* CENTER PRECISION APERTURE & TICK DIAL */}
            <div className="flex flex-col items-center justify-center">
              <div className="relative w-52 h-52 flex items-center justify-center">
                {/* Autofocus inner brackets locking inward */}
                <motion.div
                  aria-hidden="true"
                  animate={{
                    scale: locked ? 0.92 : 1.12 - (progress / 100) * 0.16,
                    opacity: locked ? 1 : 0.45,
                  }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-8 pointer-events-none"
                >
                  <span className="absolute top-0 left-0 w-3 h-3 border-t-[1.5px] border-l-[1.5px] border-[var(--accent)]" />
                  <span className="absolute top-0 right-0 w-3 h-3 border-t-[1.5px] border-r-[1.5px] border-[var(--accent)]" />
                  <span className="absolute bottom-0 left-0 w-3 h-3 border-b-[1.5px] border-l-[1.5px] border-[var(--accent)]" />
                  <span className="absolute bottom-0 right-0 w-3 h-3 border-b-[1.5px] border-r-[1.5px] border-[var(--accent)]" />
                </motion.div>

                {/* 48-Tick Machined Degree Bezel */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 200" aria-hidden="true">
                  {ticks.map((tick) => {
                    const isLit = tick.index < litTicks;
                    const innerR = tick.isMajor ? 82 : 88;
                    const outerR = 95;
                    const rad = ((tick.angle - 90) * Math.PI) / 180;
                    const x1 = 100 + Math.cos(rad) * innerR;
                    const y1 = 100 + Math.sin(rad) * innerR;
                    const x2 = 100 + Math.cos(rad) * outerR;
                    const y2 = 100 + Math.sin(rad) * outerR;
                    return (
                      <line
                        key={tick.index}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke={isLit ? 'var(--accent)' : 'var(--hairline-strong)'}
                        strokeWidth={tick.isMajor ? 1.8 : 1}
                        strokeLinecap="round"
                        opacity={isLit ? 1 : 0.45}
                      />
                    );
                  })}
                </svg>

                {/* Counter-rotating optical hairline arc */}
                <motion.svg
                  aria-hidden="true"
                  className="absolute w-36 h-36 -rotate-90"
                  viewBox="0 0 144 144"
                  animate={{ rotate: locked ? 90 : -90 + progress * 0.6 }}
                  transition={{ duration: 0.2, ease: 'linear' }}
                >
                  <circle
                    cx="72"
                    cy="72"
                    r={radius}
                    fill="none"
                    stroke="var(--hairline)"
                    strokeWidth="1"
                    strokeDasharray="3 5"
                  />
                  <circle
                    cx="72"
                    cy="72"
                    r={radius}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                  />
                </motion.svg>

                {/* Optical vertical scan sweep inside dial */}
                <motion.div
                  aria-hidden="true"
                  initial={{ y: -42, opacity: 0 }}
                  animate={{ y: 42, opacity: [0, 0.75, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute w-24 h-[1px] pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent 0%, var(--accent) 50%, transparent 100%)',
                  }}
                />

                {/* Center Monogram & Numerical Shutter Counter */}
                <div className="relative flex flex-col items-center justify-center">
                  <div className="overflow-hidden">
                    <motion.span
                      initial={{ y: '100%' }}
                      animate={{ y: '0%' }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      className="block font-display text-4xl font-extrabold tracking-[-0.07em] leading-none text-[var(--ink)]"
                    >
                      A<span className="text-[var(--accent)]">.</span>S
                    </motion.span>
                  </div>

                  <motion.span
                    animate={{ color: locked ? 'var(--accent)' : 'var(--ink-muted)' }}
                    className="mt-2 font-mono text-[11px] font-semibold tracking-[0.26em] tabular-nums"
                  >
                    {String(progress).padStart(3, '0')}%
                  </motion.span>
                </div>
              </div>

              {/* Wordmark & Cycling Shutter Stage Readout */}
              <div className="mt-7 flex flex-col items-center text-center">
                <div className="overflow-hidden">
                  <motion.p
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                    className="font-display text-base font-bold tracking-[0.18em] uppercase text-[var(--ink)]"
                  >
                    Aditya S Sooraj
                  </motion.p>
                </div>

                {/* Flipping Stage Label */}
                <div className="h-5 mt-2 overflow-hidden flex items-center justify-center">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={stage.code}
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -10, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-flex items-center gap-2 font-mono text-[9.5px] tracking-[0.22em] uppercase"
                    >
                      <span
                        className={`px-1.5 py-0.5 rounded-[3px] border tabular-nums ${
                          locked
                            ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)] font-bold'
                            : 'border-[var(--hairline-strong)] text-[var(--accent)]'
                        }`}
                      >
                        {stage.code}
                      </span>
                      <span className="text-[var(--ink-muted)]">{stage.label}</span>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* BOTTOM FILM PROGRESS & SKIP */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.2em] uppercase text-[var(--ink-muted)]">
                <span>Oachira · Kerala</span>
                <span className={locked ? 'text-[var(--accent)]' : ''}>
                  {locked ? 'Opening...' : 'Tap to skip'}
                </span>
              </div>
              <div className="relative w-full h-[2px] rounded-full bg-[var(--hairline)] overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 w-full origin-left bg-[var(--accent)]"
                  style={{ transform: `scaleX(${progress / 100})` }}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
