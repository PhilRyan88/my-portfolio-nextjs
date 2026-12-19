'use client';

import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import { Photo } from '../data/photography';

interface ArchiveGalleryProps {
  photos: Photo[];
  viewMode: 'grid' | 'strip';
  onSelect: (index: number) => void;
}

export const ArchiveGallery = ({ photos, viewMode, onSelect }: ArchiveGalleryProps) => {
  const stripRef = useRef<HTMLDivElement>(null);
  const [stripProgress, setStripProgress] = useState(0);

  // Wheel-to-horizontal scrolling & progress readout in strip mode on desktop
  useEffect(() => {
    if (viewMode !== 'strip') return;
    const container = stripRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      if (window.innerWidth < 768) return;
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        container.scrollLeft += e.deltaY * 1.15;
      }
    };

    const handleScroll = () => {
      const max = container.scrollWidth - container.clientWidth;
      setStripProgress(max > 0 ? container.scrollLeft / max : 0);
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    container.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      container.removeEventListener('wheel', handleWheel);
      container.removeEventListener('scroll', handleScroll);
    };
  }, [viewMode, photos.length]);

  if (viewMode === 'strip') {
    return (
      <div className="relative w-full h-[calc(100lvh-160px)] min-h-[480px] flex flex-col justify-center">
        <div
          ref={stripRef}
          className="w-full h-full flex items-center gap-5 sm:gap-8 px-5 sm:px-8 md:px-14 overflow-x-auto overflow-y-hidden snap-x snap-mandatory no-scrollbar"
        >
          {photos.map((photo, i) => (
            <motion.button
              type="button"
              key={photo.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: Math.min(i * 0.025, 0.25), ease: [0.22, 1, 0.36, 1] }}
              onClick={() => onSelect(i)}
              data-cursor-text="VIEW"
              className="group relative shrink-0 h-[62vh] max-h-[560px] w-[78vw] sm:w-[46vw] md:w-auto md:aspect-[4/5] rounded-2xl overflow-hidden border border-[var(--hairline)] bg-[var(--bg-subtle)] shadow-[var(--shadow-card)] snap-center cursor-pointer text-left"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.src}
                alt={photo.alt}
                loading={i < 4 ? 'eager' : 'lazy'}
                className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/10 opacity-80 group-hover:opacity-100 transition-opacity" />

              <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-3.5 h-3.5" />
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2 text-white">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#D4AF37] tabular-nums">
                    № {String(i + 1).padStart(3, '0')} · {photo.mood}
                  </div>
                  <div className="font-display text-base font-bold tracking-tight mt-0.5">
                    {photo.dateLabel}
                  </div>
                </div>
                {photo.isEdit && (
                  <span className="px-2 py-0.5 rounded-full bg-[#D4AF37]/25 border border-[#D4AF37]/50 font-mono text-[9px] tracking-[0.16em] uppercase text-[#F7DC88]">
                    Grade
                  </span>
                )}
              </div>
            </motion.button>
          ))}
          <div className="shrink-0 w-4 md:w-12" />
        </div>

        {/* Strip Scroll Progress Bar */}
        <div className="px-5 sm:px-8 md:px-14 mt-4 flex items-center gap-4">
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--ink-muted)] shrink-0 tabular-nums">
            {String(Math.min(photos.length, Math.max(1, Math.round(stripProgress * (photos.length - 1)) + 1))).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
          </span>
          <div className="relative flex-1 h-[2px] rounded-full bg-[var(--hairline-strong)] overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-[var(--accent)] transition-[width] duration-150"
              style={{ width: `${Math.max(4, stripProgress * 100)}%` }}
            />
          </div>
          <span className="hidden sm:inline font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--ink-muted)] shrink-0">
            Scroll to pan →
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
      {photos.map((photo, i) => (
        <motion.button
          type="button"
          key={photo.id}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '100px' }}
          transition={{ duration: 0.48, delay: (i % 4) * 0.04, ease: [0.22, 1, 0.36, 1] }}
          onClick={() => onSelect(i)}
          data-cursor-text="VIEW"
          className="group flex flex-col rounded-2xl overflow-hidden border border-[var(--hairline)] bg-[var(--surface)] backdrop-blur-sm hover:border-[var(--accent)]/55 transition-colors duration-300 shadow-[var(--shadow-card)] text-left cursor-pointer"
        >
          <div className="relative w-full aspect-[4/5] overflow-hidden bg-[var(--bg-subtle)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo.src}
              alt={photo.alt}
              loading={i < 8 ? 'eager' : 'lazy'}
              className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
            />

            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300 pointer-events-none" />

            <div className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-250">
              <Maximize2 className="w-3 h-3" />
            </div>

            {photo.isEdit && (
              <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md border border-[#D4AF37]/40 font-mono text-[9px] tracking-[0.16em] uppercase text-[#F5D678]">
                Edit
              </span>
            )}
          </div>

          <div className="px-3 py-2.5 sm:px-4 sm:py-3 flex items-center justify-between gap-2 border-t border-[var(--hairline)]">
            <div className="min-w-0">
              <div className="font-display text-xs sm:text-sm font-bold text-[var(--ink)] truncate">
                {photo.dateLabel}
              </div>
              <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)] truncate mt-0.5">
                {photo.mood}
              </div>
            </div>
            <span className="font-mono text-[10px] tabular-nums text-[var(--accent)] shrink-0">
              №{String(i + 1).padStart(2, '0')}
            </span>
          </div>
        </motion.button>
      ))}
    </div>
  );
};
