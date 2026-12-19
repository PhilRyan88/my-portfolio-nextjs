'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, ArrowRight, ChevronLeft, ChevronRight, Layers } from 'lucide-react';

interface Project {
  index: string;
  name: string;
  category: string;
  year: string;
  tech: string[];
  desc: string;
  images?: string[];
  monogram: string;
}

const projects: Project[] = [
  {
    index: '01',
    name: 'MATRIX',
    category: 'Web3 Social',
    year: '2023',
    tech: ['React', 'Solidity', 'Web3'],
    monogram: 'MX',
    desc: 'Final year project: a Web3-based social media platform built from scratch in 2022–2023. Each uploaded post can be minted as an NFT for timed bidding, complete with full bidding history and wallet-linked collector profiles.',
    images: [
      '/assets/projects/matrix/Screenshot 2026-07-19 122137.png',
      '/assets/projects/matrix/Screenshot 2026-07-19 122013.png',
      '/assets/projects/matrix/Screenshot 2026-07-19 122059.png',
      '/assets/projects/matrix/Screenshot 2026-07-19 122115.png',
      '/assets/projects/matrix/Screenshot 2026-07-19 122127.png',
    ],
  },
  {
    index: '02',
    name: 'BOOK VERSE',
    category: 'Decentralized Commerce',
    year: '2024',
    tech: ['React', 'Solidity', 'Node.js', 'MongoDB'],
    monogram: 'BV',
    desc: 'A Web3 book-selling marketplace for thrifting and transferring ownership using cryptocurrency. Sellers set a base price, buyers submit offers, and active listings carry a renewable on-chain validity window.',
  },
  {
    index: '03',
    name: 'LAWYER HUB',
    category: 'Enterprise SaaS',
    year: '2024',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    monogram: 'LH',
    desc: 'Comprehensive case management suite for law offices: tracks case registrations, upcoming hearings, client records, chain of custody for submitted IDs, court calendar schedules, and billing ledgers.',
  },
  {
    index: '04',
    name: 'LEGAL CARE AI',
    category: 'Applied AI / NLP',
    year: '2025',
    tech: ['React', 'Node.js', 'Express', 'NLP'],
    monogram: 'LC',
    desc: 'AI-powered legal assistant that drafts wills, leases, divorce, and land transfer forms. Pairs a legal query chatbot with a document analyzer trained on over 5,000 datasets to summarize drafts and surface next steps.',
  },
  {
    index: '05',
    name: 'BALLOT BLOCX',
    category: 'Governance dApp',
    year: '2024',
    tech: ['React', 'Solidity', 'Web3'],
    monogram: 'BB',
    desc: 'Decentralized blockchain voting system engineered for college chairman elections, enforcing one-wallet-one-vote integrity to eliminate duplicate ballots and verify tallies transparently.',
  },
  {
    index: '06',
    name: 'CLOUD SAFE',
    category: 'Security Platform',
    year: '2025',
    tech: ['React', 'Supabase', 'Node.js', 'Speakeasy'],
    monogram: 'CS',
    desc: 'Zero-trust encrypted cloud file vault fortified with TOTP Two-Factor Authentication (2FA) via Speakeasy, ensuring strict access control and protected user storage.',
  },
  {
    index: '07',
    name: 'NEXENTRY',
    category: 'Corporate Web',
    year: '2025',
    tech: ['Next.js', 'Tailwind CSS'],
    monogram: 'NX',
    desc: 'Modern, high-performance corporate website engineered for a data entry enterprise with sharp visual clarity, fast load characteristics, and responsive layout precision.',
  },
];

function ProjectVisual({ project }: { project: Project }) {
  const [imgIdx, setImgIdx] = useState(0);
  const images = project.images;

  if (!images || images.length === 0) {
    return (
      <div className="relative w-full aspect-[16/10] rounded-2xl border border-[var(--hairline)] bg-[var(--bg-subtle)] overflow-hidden flex flex-col justify-between p-5 sm:p-6">
        <div className="absolute inset-0 atelier-grid-bg opacity-70 pointer-events-none" />
        <div
          className="absolute -right-8 -bottom-8 w-44 h-44 rounded-full blur-[60px] pointer-events-none"
          style={{ background: 'var(--accent-soft)' }}
        />

        <div className="relative z-10 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--ink-muted)]">
          <span>Blueprint // {project.index}</span>
          <span className="text-[var(--accent)]">{project.year}</span>
        </div>

        <div className="relative z-10 flex items-end justify-between gap-4">
          <div>
            <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--ink-muted)] block mb-1">
              {project.category}
            </span>
            <div className="font-display text-4xl sm:text-5xl font-extrabold tracking-tighter text-[var(--ink)] opacity-90">
              {project.monogram}
              <span className="text-[var(--accent)]">.</span>
            </div>
          </div>

          <div className="flex flex-col items-end gap-1">
            <Layers className="w-5 h-5 text-[var(--accent)] opacity-80" strokeWidth={1.5} />
            <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--ink-muted)]">
              {project.tech.length} Layers
            </span>
          </div>
        </div>
      </div>
    );
  }

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIdx((i) => (i - 1 + images.length) % images.length);
  };
  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIdx((i) => (i + 1) % images.length);
  };

  return (
    <div className="relative w-full aspect-[16/10] rounded-2xl border border-[var(--hairline)] bg-[#0b0b0e] overflow-hidden group/img">
      {images.map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          src={src}
          alt={`${project.name} screenshot ${i + 1}`}
          loading="lazy"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            i === imgIdx ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        />
      ))}

      {images.length > 1 && (
        <>
          <div className="absolute inset-0 flex items-center justify-between px-3 z-20 pointer-events-none">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous screenshot"
              className="pointer-events-auto w-9 h-9 rounded-full bg-black/60 text-white border border-white/15 backdrop-blur-md flex items-center justify-center hover:bg-[var(--accent)] hover:text-[#0B0A07] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next screenshot"
              className="pointer-events-auto w-9 h-9 rounded-full bg-black/60 text-white border border-white/15 backdrop-blur-md flex items-center justify-center hover:bg-[var(--accent)] hover:text-[#0B0A07] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between z-20 pointer-events-none">
            <span className="font-mono text-[10px] tracking-[0.18em] text-white/90 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full tabular-nums border border-white/10">
              {String(imgIdx + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-1.5 bg-black/50 backdrop-blur-md px-2.5 py-1.5 rounded-full border border-white/10">
              {images.map((_, i) => (
                <span
                  key={i}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    i === imgIdx ? 'w-4 bg-[#D4AF37]' : 'w-1.5 bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export const Developer = () => {
  const [expandedIndex, setExpandedIndex] = useState<number>(0);

  const toggle = (index: number) => {
    setExpandedIndex((curr) => (curr === index ? -1 : index));
  };

  return (
    <section
      id="developer"
      className="relative w-full px-5 sm:px-8 md:px-14 lg:px-16 py-24 md:py-36 border-t border-[var(--hairline)]"
    >
      <div className="max-w-[1320px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-20">
          <div>
            <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[var(--accent)] mb-3">
              01 · Selected Engineering
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] text-[var(--ink)]">
              Development
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[var(--ink-muted)] font-sans leading-relaxed">
            Tap or click any build to expand its architecture overview, technology stack, and visual preview.
          </p>
        </div>

        {/* Hairline Accordion Index */}
        <div className="border-t border-[var(--hairline)] divide-y divide-[var(--hairline)]">
          {projects.map((project, i) => {
            const isOpen = expandedIndex === i;

            return (
              <motion.article
                key={project.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: Math.min(i * 0.04, 0.25), ease: [0.22, 1, 0.36, 1] }}
                className="group"
              >
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  data-cursor-text={isOpen ? 'LESS' : 'OPEN'}
                  className="w-full py-6 sm:py-8 md:py-9 flex items-center justify-between gap-4 text-left cursor-pointer transition-colors"
                >
                  <div className="flex items-baseline gap-4 sm:gap-8 min-w-0">
                    <span className="font-mono text-xs tabular-nums text-[var(--accent)] shrink-0">
                      {project.index}
                    </span>
                    <div className="min-w-0">
                      <h3
                        className={`font-display text-2xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] transition-colors duration-250 truncate ${
                          isOpen
                            ? 'text-[var(--ink)]'
                            : 'text-[var(--ink-muted)] group-hover:text-[var(--ink)]'
                        }`}
                      >
                        {project.name}
                      </h3>
                      <div className="mt-1.5 flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--ink-muted)]">
                        <span>{project.category}</span>
                        <span className="opacity-40">·</span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <div className="hidden lg:flex items-center gap-2">
                      {project.tech.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-full border border-[var(--hairline)] font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--ink-secondary)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <span
                      className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors duration-250 ${
                        isOpen
                          ? 'bg-[var(--accent)] border-[var(--accent)] text-[var(--accent-ink)]'
                          : 'border-[var(--hairline-strong)] text-[var(--ink)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]'
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 sm:pb-10 pt-1 pl-0 sm:pl-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                        <div className="lg:col-span-6">
                          <ProjectVisual project={project} />
                        </div>

                        <div className="lg:col-span-6 flex flex-col justify-between gap-6">
                          <p className="text-base sm:text-lg text-[var(--ink-secondary)] font-sans leading-relaxed">
                            {project.desc}
                          </p>

                          <div className="flex flex-wrap gap-2">
                            {project.tech.map((t) => (
                              <span
                                key={t}
                                className="px-3 py-1.5 rounded-full bg-[var(--accent-soft)] border border-[var(--accent)]/25 font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--accent)]"
                              >
                                {t}
                              </span>
                            ))}
                          </div>

                          <div className="pt-4 border-t border-[var(--hairline)] flex items-center justify-between font-mono text-[11px] tracking-[0.18em] uppercase text-[var(--ink-muted)]">
                            <span>Case Index № {project.index}</span>
                            <span className="inline-flex items-center gap-1.5 text-[var(--ink)]">
                              Built {project.year}
                              <ArrowRight className="w-3.5 h-3.5 text-[var(--accent)]" />
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
