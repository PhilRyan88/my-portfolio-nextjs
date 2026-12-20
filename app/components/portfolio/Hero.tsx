'use client';

import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Sparkles } from 'lucide-react';
import { SplitText } from '../ui/SplitText';
import { MobileProfileCard } from '../ui/MobileProfileCard';
import { useAnimationStore } from '@/store/animationStore';
import gsap from 'gsap';

const roles = [
  'Software Engineer',
  'Full-Stack Architect',
  'Blockchain Developer',
  'Cinematographer',
  'Visual Storyteller',
];

export const Hero = () => {
  const { phase, setIsCardExpanded } = useAnimationStore();
  const [displayedText, setDisplayedText] = useState('');
  const badgeText = 'JR. SOFTWARE ENGINEER';
  const marqueeRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    if (phase !== 'docked') return;
    let i = 0;
    const interval = setInterval(() => {
      if (i <= badgeText.length) {
        setDisplayedText(badgeText.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 65);
    return () => clearInterval(interval);
  }, [phase]);

  useEffect(() => {
    if (!marqueeRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      tweenRef.current = gsap.to(marqueeRef.current, {
        xPercent: -50,
        repeat: -1,
        duration: 36,
        ease: 'none',
      });
    });
    return () => ctx.revert();
  }, []);

  const handleMouseEnter = () => tweenRef.current?.pause();
  const handleMouseLeave = () => tweenRef.current?.play();

  return (
    <section
      id="hero"
      className="relative w-full min-h-[100lvh] flex flex-col justify-between px-5 sm:px-8 md:px-14 lg:px-16 pt-24 sm:pt-28 md:pt-32 pb-8 md:pb-12 overflow-hidden"
    >
      {/* Subtle architectural accent radial behind headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[18%] left-[12%] w-[52vw] h-[52vw] max-w-[700px] max-h-[700px] rounded-full blur-[120px]"
        style={{ background: 'radial-gradient(circle, var(--accent-soft) 0%, transparent 65%)' }}
      />

      <div className="relative z-10 w-full max-w-[1440px] mx-auto flex flex-col justify-between flex-1 gap-8">
        {/* Top Metadata Strip */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--hairline)] pb-4"
        >
          <div className="flex items-center gap-4 sm:gap-6 font-mono text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-[var(--ink-muted)]">
            <span className="flex items-center gap-2 text-[var(--ink)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--status-live)]" />
              Oachira, Kerala
            </span>
            <span className="hidden sm:inline tabular-nums opacity-70">09.1271° N · 76.5015° E</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--hairline)] bg-[var(--surface)] backdrop-blur-md">
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] uppercase text-[var(--accent)] font-medium tabular-nums">
              &gt; {displayedText || 'JR. SOFTWARE ENGINEER'}
              <span className="animate-terminal-blink font-bold">_</span>
            </span>
          </div>
        </motion.div>

        {/* Center Monumental Typography (left-anchored on desktop to protect 3D card sightline) */}
        <div className="flex flex-col justify-center my-auto py-4 md:py-0 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-2.5 mb-5 md:mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span className="font-mono text-[11px] tracking-[0.24em] uppercase text-[var(--ink-muted)]">
              Portfolio · Edition 2026
            </span>
          </motion.div>

          <div className="font-display font-extrabold tracking-[-0.04em] leading-[0.88] select-none">
            <div className="flex flex-wrap items-baseline">
              <SplitText
                text="ADITYA"
                className="text-[clamp(3.6rem,13vw,9.5rem)] text-[var(--ink)]"
                delay={0.08}
              />
              <span className="text-[clamp(3.6rem,13vw,9.5rem)] text-[var(--accent)] ml-1 sm:ml-2">.</span>
            </div>
            <SplitText
              text="SOORAJ"
              className="text-[clamp(3.6rem,13vw,9.5rem)] text-[var(--ink-secondary)] opacity-85"
              delay={0.28}
            />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 md:mt-8 max-w-md text-sm sm:text-base md:text-lg text-[var(--ink-muted)] font-sans leading-relaxed"
          >
            Engineering resilient, logically accurate web systems &amp; decentralized apps—paired with a cinematographer&apos;s eye for light, pacing, and visual craft.
          </motion.p>

          {/* Action Row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 md:mt-9 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <a
              href="#developer"
              data-cursor-text="WORK"
              className="group inline-flex items-center gap-2.5 h-11 sm:h-12 px-5 sm:px-6 rounded-full bg-[var(--ink)] text-[var(--bg)] font-mono text-[11px] font-semibold tracking-[0.18em] uppercase hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors duration-250"
            >
              <span>Selected Work</span>
              <ArrowDownRight className="w-4 h-4 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setIsCardExpanded(true)}
              data-cursor-text="CARD"
              className="inline-flex items-center gap-2.5 h-11 sm:h-12 px-5 sm:px-6 rounded-full border border-[var(--hairline-strong)] bg-[var(--surface)] backdrop-blur-md text-[var(--ink)] font-mono text-[11px] tracking-[0.18em] uppercase hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-250 cursor-pointer"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
              <span className="hidden md:inline">Inspect 3D Card</span>
              <span className="md:hidden">Inspect Card</span>
            </button>
          </motion.div>

          {/* Mobile: Crisp zero-flicker titanium identity card (replaces flickering WebGL card) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 md:hidden w-full"
          >
            <MobileProfileCard />
          </motion.div>
        </div>

        {/* Bottom Architectural Marquee & Scroll Cue */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[var(--hairline)] pt-4 md:pt-5">
          <div
            className="flex-1 overflow-hidden mask-image-linear-edges"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <div
              ref={marqueeRef}
              className="flex w-max items-center font-display text-base sm:text-lg md:text-xl font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]"
            >
              {[0, 1].map((blockIdx) => (
                <div key={blockIdx} className="flex items-center">
                  {[...Array(2)].map((_, repeatIdx) => (
                    <div key={`${blockIdx}-${repeatIdx}`} className="flex items-center">
                      {roles.map((role, roleIdx) => (
                        <span
                          key={`${blockIdx}-${repeatIdx}-${roleIdx}`}
                          className="mx-5 flex items-center gap-5 hover:text-[var(--accent)] transition-colors duration-200 whitespace-nowrap"
                        >
                          {role}
                          <span className="text-[var(--accent)] text-xs opacity-60">◆</span>
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <a
            href="#developer"
            className="hidden sm:inline-flex items-center gap-2 shrink-0 font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors"
          >
            <span>Scroll</span>
            <span className="w-6 h-[1px] bg-current" />
          </a>
        </div>
      </div>
    </section>
  );
};
