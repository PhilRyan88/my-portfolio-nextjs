'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const timelineData = [
  {
    year: '2019 — 2023',
    title: 'B.Tech in Computer Science',
    role: 'Sree Buddha College of Engineering',
    description:
      'Built a strong foundation in computer science, software engineering principles, and data structures. Developed early programming discipline and architectural understanding.',
  },
  {
    year: '2023 — Mar 2025',
    title: 'Independent Freelancer',
    role: 'Creative Web & Design',
    description:
      'Operated independently in parallel with studies and training. Designed and engineered custom digital solutions, mastering visual storytelling and client-driven web delivery.',
  },
  {
    year: 'Apr 2024 — Jun 2024',
    title: 'Blockchain Developer Intern',
    role: 'Kerala Blockchain Academy',
    description:
      'Single-handedly built a Decentralized Crowdfunding Application from scratch during an intensive 3-month sprint focused on Web3 architecture and smart contract ecosystems.',
  },
  {
    year: 'Jul 2024 — Mar 2025',
    title: 'MERN Stack Engineering',
    role: 'Jspiders Bangalore',
    description:
      'Completed rigorous professional training in MongoDB, Express, React, and Node.js—bridging core computer science theory with production-ready full-stack engineering.',
  },
  {
    year: 'Apr 2025 — Jun 2025',
    title: 'Software Engineer Intern',
    role: 'Lean Transition Solutions · Technopark',
    description:
      'Joined the core engineering team for a 3-month internship in Trivandrum, contributing to enterprise software solutions and sharpening agile delivery habits.',
  },
  {
    year: 'Jul 2025 — Present',
    title: 'Junior Software Engineer',
    role: 'Lean Transition Solutions',
    description:
      'Transitioned full-time to build scalable software solutions, refine frontend architectures, and ship thoughtful engineering inside a fast-moving enterprise team.',
    current: true,
  },
];

export const Experience = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 70%', 'end 65%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative w-full py-24 md:py-36 px-5 sm:px-8 md:px-14 lg:px-16 overflow-hidden border-t border-[var(--hairline)]"
    >
      <div className="relative z-10 max-w-[1160px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-16 md:mb-24">
          <div>
            <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[var(--accent)] mb-3">
              04 · Career Chronology
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] text-[var(--ink)]">
              Journey
            </h2>
          </div>
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--ink-muted)] tabular-nums">
            2019 — Present
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Background track */}
          <div className="absolute left-[11px] md:left-1/2 top-2 bottom-2 w-[1px] bg-[var(--hairline-strong)] md:-translate-x-1/2" />

          {/* Scroll-linked accent line (compositor scaleY) */}
          <motion.div
            aria-hidden="true"
            className="absolute left-[11px] md:left-1/2 top-2 bottom-2 w-[2px] md:-translate-x-1/2 origin-top rounded-full"
            style={{
              scaleY: lineScaleY,
              background: 'linear-gradient(to bottom, var(--accent), var(--accent-muted))',
            }}
          />

          <div className="flex flex-col gap-10 sm:gap-14 md:gap-20 relative">
            {timelineData.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={item.title}
                  className={`relative flex flex-col md:flex-row items-start w-full ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Node Marker */}
                  <div
                    className={`absolute left-[11px] md:left-1/2 -translate-x-1/2 top-7 w-3 h-3 rounded-full z-20 transition-colors ${
                      item.current
                        ? 'bg-[var(--accent)] ring-4 ring-[var(--accent-soft)]'
                        : 'bg-[var(--bg)] border-2 border-[var(--accent)]'
                    }`}
                  />

                  {/* Card */}
                  <div
                    className={`w-full md:w-1/2 pl-9 sm:pl-11 md:pl-0 ${
                      isEven ? 'md:pr-12 lg:pr-16' : 'md:pl-12 lg:pl-16'
                    }`}
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-70px' }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      className="group p-6 sm:p-8 rounded-2xl atelier-card hover:border-[var(--accent)]/45 transition-colors duration-300"
                    >
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[var(--accent)] tabular-nums">
                          {item.year}
                        </span>
                        {item.current && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] font-mono text-[9px] tracking-[0.18em] uppercase text-[var(--accent)]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--status-live)]" />
                            Current
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--ink)] tracking-tight">
                        {item.title}
                      </h3>
                      <div className="mt-1 font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                        {item.role}
                      </div>
                      <p className="mt-4 text-sm sm:text-[15px] text-[var(--ink-secondary)] leading-relaxed font-sans">
                        {item.description}
                      </p>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
