'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight, Camera } from 'lucide-react';
import { photographyData } from '@/features/photography/data/photography';

const previewPhotos = [
  photographyData[0],
  photographyData[1],
  photographyData[4],
  photographyData[12],
].filter(Boolean);

export const PhotographyEntry = () => {
  return (
    <section
      id="photography-entry"
      className="relative w-full py-24 md:py-36 px-5 sm:px-8 md:px-14 lg:px-16 overflow-hidden border-t border-[var(--hairline)]"
    >
      {/* Subtle Ambient Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 50%, var(--accent-soft) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Copy */}
        <div className="lg:col-span-5 flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.24em] uppercase text-[var(--accent)] mb-4"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>02 · Photography</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-[-0.04em] leading-[0.92] text-[var(--ink)]"
          >
            THE
            <br />
            ARCHIVE<span className="text-[var(--accent)]">.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-sm sm:text-base text-[var(--ink-muted)] font-sans leading-relaxed max-w-md"
          >
            A curated darkroom contact sheet of stills, street frames, golden-hour studies, and colour-graded edits collected between 2021 and 2026.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex items-center gap-6 py-4 border-y border-[var(--hairline)] w-full max-w-sm"
          >
            <div>
              <div className="font-display text-2xl font-bold tabular-nums text-[var(--ink)]">
                {String(photographyData.length).padStart(2, '0')}
              </div>
              <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--ink-muted)]">
                Frames
              </div>
            </div>
            <div className="h-8 w-[1px] bg-[var(--hairline)]" />
            <div>
              <div className="font-display text-2xl font-bold tabular-nums text-[var(--ink)]">
                21–26
              </div>
              <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--ink-muted)]">
                Span
              </div>
            </div>
            <div className="h-8 w-[1px] bg-[var(--hairline)]" />
            <div>
              <div className="font-display text-2xl font-bold text-[var(--accent)]">
                02
              </div>
              <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--ink-muted)]">
                View Modes
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8"
          >
            <Link
              href="/photography"
              data-cursor-text="OPEN"
              className="group inline-flex items-center gap-3 h-12 px-7 rounded-full bg-[var(--ink)] text-[var(--bg)] font-mono text-[11px] font-semibold tracking-[0.2em] uppercase hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors duration-250 shadow-[var(--shadow-card)]"
            >
              <span>Enter Archive</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>
        </div>

        {/* Right Live Contact Sheet Collage */}
        <div className="lg:col-span-7">
          <Link
            href="/photography"
            data-cursor-text="VIEW"
            className="group block grid grid-cols-2 gap-3 sm:gap-4"
          >
            {previewPhotos.map((photo, idx) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.65,
                  delay: 0.08 * idx,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative rounded-2xl overflow-hidden border border-[var(--hairline)] bg-[var(--bg-subtle)] shadow-[var(--shadow-card)] ${
                  idx === 1 || idx === 2 ? 'aspect-[4/5]' : 'aspect-[4/3]'
                } ${idx === 1 ? 'sm:mt-8' : ''} ${idx === 2 ? 'sm:-mt-8' : ''}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[9px] tracking-[0.2em] uppercase text-white/90">
                  <span className="tabular-nums">№ {String(idx + 1).padStart(3, '0')}</span>
                  <span>{photo.year}</span>
                </div>
              </motion.div>
            ))}
          </Link>
        </div>
      </div>
    </section>
  );
};
