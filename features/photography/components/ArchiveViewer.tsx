'use client';

import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Photo } from '../data/photography';

interface ArchiveViewerProps {
  photos: Photo[];
  selectedIndex: number | null;
  onSelect: (index: number) => void;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export const ArchiveViewer = ({
  photos,
  selectedIndex,
  onSelect,
  onClose,
  onNext,
  onPrev,
}: ArchiveViewerProps) => {
  const thumbStripRef = useRef<HTMLDivElement>(null);
  const photo = selectedIndex !== null ? photos[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, onClose, onNext, onPrev]);

  // Keep active thumbnail scrolled into center view
  useEffect(() => {
    if (selectedIndex === null || !thumbStripRef.current) return;
    const active = thumbStripRef.current.children[selectedIndex] as HTMLElement | undefined;
    active?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }, [selectedIndex]);

  return (
    <AnimatePresence>
      {photo && selectedIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Viewing ${photo.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[220] bg-[#060608]/96 backdrop-blur-2xl flex flex-col justify-between text-[#F4F2EC]"
        >
          {/* Top Bar */}
          <div className="relative z-20 flex items-center justify-between px-4 sm:px-8 py-4 sm:py-5 border-b border-white/10">
            <div className="flex items-center gap-3 sm:gap-4 min-w-0">
              <span className="font-mono text-xs tracking-[0.22em] text-[#D4AF37] tabular-nums shrink-0">
                {String(selectedIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
              </span>
              <span className="hidden sm:inline w-[1px] h-4 bg-white/15" />
              <div className="hidden sm:flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] uppercase text-white/70 truncate">
                <span>{photo.dateLabel}</span>
                <span className="opacity-40">·</span>
                <span>{photo.mood}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              data-cursor-text="CLOSE"
              className="inline-flex items-center gap-2 h-9 px-3.5 rounded-full border border-white/15 bg-white/5 hover:bg-[#D4AF37] hover:text-[#0B0A07] hover:border-[#D4AF37] font-mono text-[10px] tracking-[0.18em] uppercase transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Close</span>
            </button>
          </div>

          {/* Main Image Stage with Swipe */}
          <div className="relative flex-1 flex items-center justify-center overflow-hidden px-4 sm:px-16 py-4">
            {/* Prev Button */}
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous photo"
              data-cursor-text="PREV"
              className="absolute left-3 sm:left-6 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/15 bg-black/50 backdrop-blur-md text-white flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#0B0A07] hover:border-[#D4AF37] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <AnimatePresence mode="wait">
              <motion.img
                key={photo.id}
                src={photo.src}
                alt={photo.alt}
                draggable={false}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.22}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -70) onNext();
                  else if (info.offset.x > 70) onPrev();
                }}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-full max-h-[66vh] sm:max-h-[70vh] object-contain rounded-lg shadow-2xl select-none cursor-grab active:cursor-grabbing"
              />
            </AnimatePresence>

            {/* Next Button */}
            <button
              type="button"
              onClick={onNext}
              aria-label="Next photo"
              data-cursor-text="NEXT"
              className="absolute right-3 sm:right-6 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/15 bg-black/50 backdrop-blur-md text-white flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#0B0A07] hover:border-[#D4AF37] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Bottom Meta + Thumbnail Filmstrip */}
          <div className="relative z-20 border-t border-white/10 bg-black/40 px-4 sm:px-8 pt-3 pb-4 flex flex-col gap-3">
            <div className="flex sm:hidden items-center justify-between font-mono text-[10px] tracking-[0.16em] uppercase text-white/75">
              <span>{photo.dateLabel}</span>
              <span className="text-[#D4AF37]">{photo.mood}</span>
            </div>

            <div
              ref={thumbStripRef}
              className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5"
            >
              {photos.map((item, i) => {
                const isActive = i === selectedIndex;
                return (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => onSelect(i)}
                    aria-label={`View frame ${i + 1}`}
                    className={`relative shrink-0 w-11 h-14 sm:w-12 sm:h-16 rounded-md overflow-hidden border transition-all cursor-pointer ${
                      isActive
                        ? 'border-[#D4AF37] opacity-100 scale-105'
                        : 'border-white/10 opacity-45 hover:opacity-80'
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.src}
                      alt=""
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
