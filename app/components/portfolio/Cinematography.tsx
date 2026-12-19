'use client';

import { useEffect, useRef, useState } from 'react';
import { Film, Volume2, VolumeX } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const videos = [
  {
    index: '01',
    src: '/assets/cinematography/20260627_180543.mp4',
    title: 'Just an Outing',
    desc: 'Handheld motion study & documented moments',
    tag: 'Documentary',
  },
  {
    index: '02',
    src: '/assets/cinematography/20260627_175256.mp4',
    title: 'Color Grade Study',
    desc: 'Graded and shaped inside Adobe Premiere Pro',
    tag: 'Color Grading',
  },
  {
    index: '03',
    src: '/assets/cinematography/20260523_184908.mp4',
    title: 'Vibrance',
    desc: 'Short-form rhythm, contrast, and light reel',
    tag: 'Short Reel',
  },
];

const VideoReelCard = ({
  video,
  className = '',
}: {
  video: (typeof videos)[number];
  className?: string;
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    videoRef.current.muted = !muted;
    setMuted(!muted);
  };

  return (
    <div
      data-cursor-text="REEL"
      className={`group relative rounded-2xl overflow-hidden border border-[var(--hairline)] bg-[#0b0b0f] shadow-[var(--shadow-card)] ${className}`}
    >
      <video
        ref={videoRef}
        src={video.src}
        muted={muted}
        loop
        playsInline
        preload="metadata"
        className="w-full h-full object-cover md:grayscale-[35%] md:group-hover:grayscale-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:scale-[1.03]"
      />

      {/* Always-readable cinematic scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/25 pointer-events-none" />

      {/* Top Meta */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 font-mono text-[10px] tracking-[0.18em] uppercase text-white/90 tabular-nums">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
          Reel {video.index} · {video.tag}
        </span>

        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? 'Unmute video' : 'Mute video'}
          className="w-9 h-9 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-white flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#0B0A07] transition-colors cursor-pointer"
        >
          {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>

      {/* Bottom Title Overlay */}
      <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 pointer-events-none">
        <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
          {video.title}
        </h3>
        <p className="mt-1 text-xs sm:text-sm text-white/75 font-sans">
          {video.desc}
        </p>
      </div>
    </div>
  );
};

export const Cinematography = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !trackRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', () => {
      const getScrollAmount = () => {
        const trackWidth = trackRef.current?.scrollWidth || 0;
        return Math.max(0, trackWidth - window.innerWidth + 64);
      };

      gsap.to(trackRef.current, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${Math.max(400, getScrollAmount())}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="cinematography"
      className="relative w-full border-t border-[var(--hairline)]"
    >
      {/* Desktop: Pinned Horizontal Screening Room */}
      <div
        ref={sectionRef}
        className="hidden md:flex w-full h-screen overflow-hidden flex-col justify-between py-24 relative"
      >
        <div className="px-14 lg:px-16 max-w-[1440px] w-full mx-auto flex items-end justify-between z-10 pointer-events-none">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.24em] uppercase text-[var(--accent)] mb-3">
              <Film className="w-3.5 h-3.5" />
              03 · Motion Reels
            </p>
            <h2 className="font-display text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-[var(--ink)]">
              Cinematography
            </h2>
          </div>
          <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[var(--ink-muted)]">
            Scroll to pan →
          </span>
        </div>

        <div
          ref={trackRef}
          className="flex gap-8 lg:gap-12 px-14 lg:px-16 w-max items-center my-auto"
        >
          {videos.map((video) => (
            <VideoReelCard
              key={video.index}
              video={video}
              className="w-[52vw] lg:w-[44vw] max-w-[720px] aspect-video shrink-0"
            />
          ))}
        </div>
      </div>

      {/* Mobile: Clean Vertical Screening Stack (Zero Scroll-Trapping) */}
      <div className="md:hidden px-5 sm:px-8 py-24">
        <div className="mb-10">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.24em] uppercase text-[var(--accent)] mb-3">
            <Film className="w-3.5 h-3.5" />
            03 · Motion Reels
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[var(--ink)]">
            Cinematography
          </h2>
        </div>

        <div className="flex flex-col gap-5">
          {videos.map((video) => (
            <VideoReelCard
              key={video.index}
              video={video}
              className="w-full aspect-video"
            />
          ))}
        </div>
      </div>
    </section>
  );
};
