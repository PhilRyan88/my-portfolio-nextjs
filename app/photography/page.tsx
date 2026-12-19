'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUp, LayoutGrid, GalleryHorizontalEnd, Camera } from 'lucide-react';
import { photographyData, archiveFilters, Photo } from '@/features/photography/data/photography';
import { ArchiveGallery } from '@/features/photography/components/ArchiveGallery';
import { ArchiveViewer } from '@/features/photography/components/ArchiveViewer';
import { ThemeToggle } from '@/app/components/ui/ThemeToggle';

export default function PhotographyPage() {
  const [activeFilter, setActiveFilter] = useState<'All' | Photo['filterGroup']>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'strip'>('grid');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [showMobileTop, setShowMobileTop] = useState(false);

  const filteredPhotos = useMemo(() => {
    if (activeFilter === 'All') return photographyData;
    return photographyData.filter((p) => p.filterGroup === activeFilter);
  }, [activeFilter]);

  // Show "Go to top" pill on mobile in Grid mode when scrolled near the bottom
  useEffect(() => {
    const onScroll = () => {
      if (viewMode !== 'grid') {
        setShowMobileTop(false);
        return;
      }
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 200) {
        setShowMobileTop(window.scrollY / maxScroll >= 0.7 || maxScroll - window.scrollY < 480);
      } else {
        setShowMobileTop(false);
      }
    };

    const raf = requestAnimationFrame(onScroll);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, [viewMode, filteredPhotos.length]);

  const handleNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % filteredPhotos.length);
  };

  const handlePrev = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + filteredPhotos.length) % filteredPhotos.length);
  };

  const handleFilterChange = (filter: 'All' | Photo['filterGroup']) => {
    setActiveFilter(filter);
    setSelectedIndex(null);
  };

  const handleGoTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <main className="relative min-h-screen w-full text-[var(--ink)]">
      {/* Sticky Minimal Archive Header */}
      <header className="sticky top-0 z-50 px-4 sm:px-6 md:px-10 pt-3 sm:pt-4 pointer-events-none">
        <div className="pointer-events-auto max-w-[1440px] mx-auto h-14 px-3 sm:px-5 rounded-full border border-[var(--hairline)] bg-[var(--surface-strong)] backdrop-blur-xl shadow-[var(--shadow-soft)] flex items-center justify-between gap-2">
          <Link
            href="/"
            data-cursor-text="BACK"
            className="inline-flex items-center gap-2 h-9 px-3 rounded-full text-[var(--ink)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] font-mono text-[10px] sm:text-[11px] tracking-[0.16em] uppercase transition-colors shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Portfolio</span>
            <span className="sm:hidden">Back</span>
          </Link>

          <div className="font-display font-bold text-xs sm:text-sm tracking-[0.06em] uppercase text-[var(--ink)] flex items-center gap-2 truncate">
            <Camera className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
            <span className="truncate">Archive</span>
            <span className="hidden md:inline font-mono text-[10px] text-[var(--ink-muted)] font-normal tabular-nums">
              · {filteredPhotos.length} Frames
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* View Mode Toggle */}
            <div className="inline-flex items-center p-0.5 rounded-full border border-[var(--hairline)] bg-[var(--bg-subtle)]">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Contact sheet grid view"
                title="Grid view"
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('strip')}
                aria-label="Horizontal filmstrip view"
                title="Filmstrip view"
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                  viewMode === 'strip'
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <GalleryHorizontalEnd className="w-3.5 h-3.5" />
              </button>
            </div>

            <ThemeToggle compact />
          </div>
        </div>
      </header>

      {/* Editorial Archive Title & Filters */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-14 pt-8 sm:pt-12 pb-6 sm:pb-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[var(--hairline)] pb-6 sm:pb-8">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono text-[10px] sm:text-[11px] tracking-[0.24em] uppercase text-[var(--accent)] mb-2"
            >
              Volume 01 · Contact Sheet
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-[-0.04em] leading-[0.9] text-[var(--ink)]"
            >
              THE ARCHIVE<span className="text-[var(--accent)]">.</span>
            </motion.h1>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-3">
            <p className="text-xs sm:text-sm text-[var(--ink-muted)] max-w-sm lg:text-right leading-relaxed">
              Moments captured between 2021 and 2026. Tap any frame to enter the darkroom viewer with swipe &amp; keyboard navigation.
            </p>
            <div className="flex items-center gap-4 font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--ink-muted)] tabular-nums">
              <span>
                Showing <strong className="text-[var(--ink)]">{filteredPhotos.length}</strong> / {photographyData.length}
              </span>
              <span className="opacity-40">·</span>
              <span className="text-[var(--accent)]">{viewMode === 'grid' ? 'Grid' : 'Filmstrip'}</span>
            </div>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="mt-5 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {archiveFilters.map((filter) => {
            const isActive = activeFilter === filter;
            const count =
              filter === 'All'
                ? photographyData.length
                : photographyData.filter((p) => p.filterGroup === filter).length;

            return (
              <button
                key={filter}
                type="button"
                onClick={() => handleFilterChange(filter)}
                className={`relative shrink-0 h-9 px-4 rounded-full border font-mono text-[10px] sm:text-[11px] tracking-[0.16em] uppercase transition-colors cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? 'border-[var(--accent)] text-[var(--accent-ink)]'
                    : 'border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:border-[var(--hairline-strong)] hover:text-[var(--ink)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="archiveFilterPill"
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 rounded-full bg-[var(--accent)]"
                  />
                )}
                <span className="relative z-10">{filter}</span>
                <span
                  className={`relative z-10 text-[9px] tabular-nums ${
                    isActive ? 'opacity-75' : 'text-[var(--ink-muted)]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Gallery */}
      <section
        className={
          viewMode === 'grid'
            ? 'max-w-[1440px] mx-auto px-5 sm:px-8 md:px-14 pb-28 sm:pb-20'
            : 'w-full pb-8'
        }
      >
        <ArchiveGallery
          photos={filteredPhotos}
          viewMode={viewMode}
          onSelect={(index) => setSelectedIndex(index)}
        />
      </section>

      {/* Mobile Go To Top Pill */}
      {showMobileTop && (
        <motion.button
          type="button"
          onClick={handleGoTop}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="md:hidden fixed bottom-6 right-5 z-[90] inline-flex items-center gap-2 pl-3.5 pr-4 py-3 rounded-full bg-[var(--ink)] text-[var(--bg)] border border-[var(--hairline-strong)] shadow-[0_14px_34px_-10px_rgba(0,0,0,0.55)] active:scale-95 transition-transform cursor-pointer"
        >
          <span className="w-5 h-5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] flex items-center justify-center">
            <ArrowUp className="w-3 h-3" strokeWidth={2.5} />
          </span>
          <span className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase">
            Go to top
          </span>
        </motion.button>
      )}

      {/* Lightbox Viewer */}
      <ArchiveViewer
        photos={filteredPhotos}
        selectedIndex={selectedIndex}
        onSelect={(idx) => setSelectedIndex(idx)}
        onClose={() => setSelectedIndex(null)}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </main>
  );
}
