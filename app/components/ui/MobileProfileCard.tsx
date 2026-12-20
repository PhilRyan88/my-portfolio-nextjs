'use client';

import { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Mail, Phone, RotateCw, Check, Copy } from 'lucide-react';

interface MobileProfileCardProps {
  flipped?: boolean;
  onFlipChange?: (flipped: boolean) => void;
  className?: string;
}

const EMAIL = 'adithyasrk5@gmail.com';
const PHONE = '+91 9061715827';
const PHONE_HREF = 'tel:+919061715827';

export function MobileProfileCard({
  flipped: controlledFlipped,
  onFlipChange,
  className = '',
}: MobileProfileCardProps) {
  const [internalFlipped, setInternalFlipped] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const isFlipped = controlledFlipped ?? internalFlipped;

  // Tactile pointer tilt & specular metal sheen (GPU-only, zero React re-renders)
  const normX = useMotionValue(0.5);
  const normY = useMotionValue(0.5);
  const smoothX = useSpring(normX, { stiffness: 220, damping: 24, mass: 0.4 });
  const smoothY = useSpring(normY, { stiffness: 220, damping: 24, mass: 0.4 });

  const tiltX = useTransform(smoothY, [0, 1], [7, -7]);
  const tiltY = useTransform(smoothX, [0, 1], [-8, 8]);
  const glareX = useTransform(smoothX, [0, 1], ['-35%', '65%']);
  const glareY = useTransform(smoothY, [0, 1], ['-35%', '65%']);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    normX.set(Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)));
    normY.set(Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)));
  };

  const resetTilt = () => {
    normX.set(0.5);
    normY.set(0.5);
  };

  const toggleFlip = () => {
    const next = !isFlipped;
    if (onFlipChange) onFlipChange(next);
    else setInternalFlipped(next);
  };

  const copyValue = async (value: string, field: 'email' | 'phone', e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1600);
    } catch {
      // Ignore clipboard failures on restricted contexts
    }
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      onPointerUp={resetTilt}
      className={`relative w-full max-w-[348px] aspect-[1.586/1] mx-auto select-none ${className}`}
      style={{ perspective: '1200px' }}
    >
      {/* Subtle outer tilt wrapper separated from flip transform */}
      <motion.div
        style={{
          rotateX: tiltX,
          rotateY: tiltY,
          transformStyle: 'preserve-3d',
        }}
        className="w-full h-full"
      >
        <motion.div
          role="button"
          tabIndex={0}
          aria-label={isFlipped ? 'Flip titanium card to front' : 'Flip titanium card to reveal contact details'}
          onClick={toggleFlip}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              toggleFlip();
            }
          }}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformStyle: 'preserve-3d' }}
          className="relative w-full h-full cursor-pointer active:scale-[0.985] transition-transform"
        >
          {/* FRONT FACE — Machined Black Titanium & Burnished Gold */}
          <div
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              background:
                'linear-gradient(135deg, #1d1e23 0%, #0d0e11 46%, #17161a 78%, #09090b 100%)',
            }}
            className="absolute inset-0 rounded-2xl border border-[#D4AF37]/35 shadow-[0_24px_55px_-18px_rgba(0,0,0,0.78)] overflow-hidden p-5 flex flex-col justify-between text-[#F4F2EC]"
          >
            {/* Brushed Horizontal Titanium Grain */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-25 pointer-events-none"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(90deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 3px)',
              }}
            />

            {/* Subtle Engraved Corner Reticle Accent */}
            <div aria-hidden="true" className="absolute inset-3 pointer-events-none opacity-20">
              <span className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-[#D4AF37]" />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-[#D4AF37]" />
            </div>

            {/* Interactive Specular Gold Glare following finger/pointer */}
            <motion.div
              aria-hidden="true"
              style={{ x: glareX, y: glareY }}
              className="absolute -inset-12 pointer-events-none opacity-45"
            >
              <div
                className="w-full h-full rounded-full blur-[46px]"
                style={{
                  background:
                    'radial-gradient(circle, rgba(245,222,140,0.42) 0%, rgba(212,175,55,0.16) 35%, transparent 65%)',
                }}
              />
            </motion.div>

            {/* Ambient Gold Edge Highlight */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(115deg, rgba(255,255,255,0.12) 0%, transparent 32%, transparent 68%, rgba(212,175,55,0.12) 100%)',
              }}
            />

            {/* Top Row: Gold EMV Chip + Edition Badge */}
            <div className="relative z-10 flex items-start justify-between">
              <div className="flex items-center gap-3">
                <svg
                  width="38"
                  height="28"
                  viewBox="0 0 38 28"
                  fill="none"
                  aria-hidden="true"
                  className="rounded-[5px] shadow-sm"
                >
                  <rect width="38" height="28" rx="5" fill="url(#goldChipGrad)" />
                  <path
                    d="M12 0V28M26 0V28M0 10H12M26 10H38M0 18H12M26 18H38M12 14H26"
                    stroke="#785A0D"
                    strokeWidth="1"
                    strokeOpacity="0.65"
                  />
                  <defs>
                    <linearGradient id="goldChipGrad" x1="0" y1="0" x2="38" y2="28" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#F5DE8C" />
                      <stop offset="0.5" stopColor="#D4AF37" />
                      <stop offset="1" stopColor="#9B7518" />
                    </linearGradient>
                  </defs>
                </svg>

                <span className="font-mono text-[8px] tracking-[0.2em] uppercase text-white/40 tabular-nums">
                  № 001 · TI
                </span>
              </div>

              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 font-mono text-[8px] tracking-[0.18em] uppercase text-[#F4F2EC]/85">
                <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                Identity
              </div>
            </div>

            {/* Bottom Row: Engraved Name & Flip Prompt */}
            <div className="relative z-10 flex items-end justify-between gap-2">
              <div>
                <div className="font-mono text-[8px] tracking-[0.22em] uppercase text-[#D4AF37] mb-1">
                  Jr. Software Engineer
                </div>
                <div className="font-display text-sm sm:text-base font-bold tracking-[0.12em] uppercase text-white">
                  ADITYA S SOORAJ
                </div>
              </div>

              <div className="inline-flex items-center gap-1 font-mono text-[9px] tracking-[0.14em] uppercase text-white/60 shrink-0">
                <RotateCw className="w-3 h-3 text-[#D4AF37]" />
                Flip
              </div>
            </div>
          </div>

          {/* BACK FACE — Contact Details */}
          <div
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              background:
                'linear-gradient(135deg, #16171a 0%, #0b0c0e 55%, #151417 100%)',
            }}
            className="absolute inset-0 rounded-2xl border border-[#D4AF37]/35 shadow-[0_24px_55px_-18px_rgba(0,0,0,0.78)] overflow-hidden flex flex-col justify-between text-[#F4F2EC]"
          >
            {/* Titanium Magnetic Stripe */}
            <div className="w-full h-7 bg-black/80 border-b border-white/5 mt-4 shrink-0" />

            {/* Contact Rows */}
            <div className="px-4 py-2 flex flex-col gap-2.5 my-auto">
              <div className="flex items-center justify-between gap-2 rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2">
                <a
                  href={`mailto:${EMAIL}`}
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-2.5 min-w-0 flex-1 text-left"
                >
                  <Mail className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                  <span className="font-mono text-[10px] tracking-[0.04em] text-white/90 truncate">
                    {EMAIL}
                  </span>
                </a>
                <button
                  type="button"
                  aria-label="Copy email"
                  onClick={(e) => copyValue(EMAIL, 'email', e)}
                  className="p-1 text-white/50 hover:text-[#D4AF37] transition-colors shrink-0 cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-3.5 h-3.5 text-[#34D399]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2">
                <a
                  href={PHONE_HREF}
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-2.5 min-w-0 flex-1 text-left"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                  <span className="font-mono text-[10px] tracking-[0.08em] text-white/90 tabular-nums">
                    {PHONE}
                  </span>
                </a>
                <button
                  type="button"
                  aria-label="Copy phone number"
                  onClick={(e) => copyValue(PHONE, 'phone', e)}
                  className="p-1 text-white/50 hover:text-[#D4AF37] transition-colors shrink-0 cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-3.5 h-3.5 text-[#34D399]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            {/* Back Footer */}
            <div className="px-4 pb-3 flex items-center justify-between font-mono text-[8px] tracking-[0.18em] uppercase text-white/45">
              <span>Oachira · Kerala</span>
              <span className="inline-flex items-center gap-1 text-[#D4AF37]">
                <RotateCw className="w-2.5 h-2.5" />
                Tap to flip
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
