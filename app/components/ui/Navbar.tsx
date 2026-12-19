'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import { GitHubLogoIcon, LinkedInLogoIcon, InstagramLogoIcon } from '@radix-ui/react-icons';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { useAnimationStore } from '@/store/animationStore';
import { MagneticButton } from './MagneticButton';
import { ThemeToggle } from './ThemeToggle';

type NavItem = {
  index: string;
  name: string;
  href?: string;
  isRoute?: boolean;
  action?: () => void;
};

const socials = [
  { label: 'GitHub', href: 'https://github.com/PhilRyan88', Icon: GitHubLogoIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aditya-sooraj-863a2b2b1', Icon: LinkedInLogoIcon },
  { label: 'Instagram', href: 'https://www.instagram.com/the.adityasooraj/', Icon: InstagramLogoIcon },
];

export const Navbar = () => {
  const { setIsCardExpanded, setIsFlipped } = useAnimationStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll & support Escape close when mobile menu is open
  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const openContactCard = useCallback(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setIsCardExpanded(true);
      setIsFlipped(true);
    }, 150);
  }, [setIsCardExpanded, setIsFlipped]);

  const links: NavItem[] = [
    { index: '01', name: 'Work', href: '#developer' },
    { index: '02', name: 'Archive', href: '/photography', isRoute: true },
    { index: '03', name: 'Cinema', href: '#cinematography' },
    { index: '04', name: 'Journey', href: '#experience' },
    { index: '05', name: 'Stack', href: '#skills' },
    { index: '06', name: 'Contact', action: openContactCard },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[130] pointer-events-none px-4 sm:px-6 md:px-10 pt-3 sm:pt-4 md:pt-5">
        <motion.nav
          initial={{ y: -16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={`pointer-events-auto relative mx-auto flex items-center justify-between transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isScrolled
              ? 'max-w-[1160px] h-14 md:h-[62px] rounded-full bg-[var(--surface-strong)] backdrop-blur-xl border border-[var(--hairline)] shadow-[var(--shadow-soft)] px-4 sm:px-5 md:px-6'
              : 'max-w-[1440px] h-14 md:h-[68px] rounded-full md:rounded-none bg-[var(--surface)] md:bg-transparent backdrop-blur-lg md:backdrop-blur-none border border-[var(--hairline)] md:border-transparent md:border-b md:border-b-[var(--hairline)] px-4 sm:px-5 md:px-2'
          }`}
        >
          {/* Brand Mark */}
          <Link
            href="#hero"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2.5 group shrink-0"
            data-cursor-text="HOME"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--status-live)] opacity-50 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--status-live)]" />
            </span>
            <span className="font-display font-bold text-sm sm:text-base tracking-[-0.03em] text-[var(--ink)]">
              A.SOORAJ
              <span className="text-[var(--accent)] ml-0.5">.</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 font-mono text-[11px] tracking-[0.18em] uppercase">
            {links.map((link) => (
              <MagneticButton key={link.name}>
                {link.isRoute && link.href ? (
                  <Link
                    href={link.href}
                    className="px-3.5 py-2 rounded-full text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--accent-soft)] transition-colors duration-200 flex items-center gap-1"
                  >
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 text-[var(--accent)]" />
                  </Link>
                ) : link.href ? (
                  <a
                    href={link.href}
                    className="px-3.5 py-2 rounded-full text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--accent-soft)] transition-colors duration-200 block"
                  >
                    {link.name}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={link.action}
                    className="px-3.5 py-2 rounded-full text-[var(--ink-secondary)] hover:text-[var(--accent)] hover:bg-[var(--accent-soft)] transition-colors duration-200 block cursor-pointer"
                  >
                    {link.name}
                  </button>
                )}
              </MagneticButton>
            ))}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Desktop Socials */}
            <div className="hidden md:flex items-center gap-1 pr-2 border-r border-[var(--hairline)]">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--accent)] hover:bg-[var(--accent-soft)] transition-colors duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>

            <ThemeToggle compact />

            {/* Mobile/Tablet Menu Trigger */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="lg:hidden inline-flex items-center gap-2 h-9 px-3 rounded-full border border-[var(--hairline)] bg-[var(--ink)] text-[var(--bg)] font-mono text-[10px] font-semibold tracking-[0.18em] uppercase cursor-pointer active:scale-95 transition-transform"
            >
              {menuOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{menuOpen ? 'Close' : 'Menu'}</span>
            </button>
          </div>

          {/* Scroll Progress Hairline */}
          {isScrolled && (
            <motion.div
              aria-hidden="true"
              className="hidden md:block absolute bottom-0 left-8 right-8 h-[1px] origin-left rounded-full pointer-events-none"
              style={{
                scaleX: smoothProgress,
                background: 'linear-gradient(90deg, transparent, var(--accent), transparent)',
              }}
            />
          )}
        </motion.nav>
      </header>

      {/* Editorial Mobile Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[150] lg:hidden flex flex-col justify-between bg-[var(--bg)]/95 backdrop-blur-2xl px-6 pt-24 pb-10 overflow-y-auto"
          >
            {/* Top subtle close header inside drawer */}
            <div className="fixed top-3 left-4 right-4 flex items-center justify-between h-14 px-4 rounded-full border border-[var(--hairline)] bg-[var(--surface-strong)] backdrop-blur-xl">
              <span className="font-display font-bold text-sm tracking-[-0.03em] text-[var(--ink)]">
                A.SOORAJ<span className="text-[var(--accent)]">.</span>
              </span>
              <div className="flex items-center gap-2">
                <ThemeToggle compact />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full bg-[var(--ink)] text-[var(--bg)] font-mono text-[10px] font-semibold tracking-[0.18em] uppercase cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Close</span>
                </button>
              </div>
            </div>

            {/* Subtle Decorative Grid Inside Drawer */}
            <div className="absolute inset-0 atelier-grid-bg pointer-events-none opacity-60" />

            {/* Links List */}
            <nav aria-label="Mobile Navigation" className="relative z-10 flex flex-col mt-2">
              <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-[var(--ink-muted)] mb-5 flex items-center gap-2">
                <Sparkles className="w-3 h-3 text-[var(--accent)]" />
                Navigation
              </p>

              <div className="flex flex-col divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
                {links.map((link, idx) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{
                      duration: 0.3,
                      delay: 0.04 * idx,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {link.isRoute && link.href ? (
                      <Link
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className="group flex items-center justify-between py-4 active:opacity-70"
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono text-[11px] tabular-nums text-[var(--accent)]">
                            {link.index}
                          </span>
                          <span className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                            {link.name}
                          </span>
                        </div>
                        <ArrowUpRight className="w-5 h-5 text-[var(--accent)]" />
                      </Link>
                    ) : link.href ? (
                      <a
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className="group flex items-center justify-between py-4 active:opacity-70"
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono text-[11px] tabular-nums text-[var(--accent)]">
                            {link.index}
                          </span>
                          <span className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                            {link.name}
                          </span>
                        </div>
                        <span className="font-mono text-xs text-[var(--ink-muted)] group-hover:text-[var(--accent)]">
                          ↗
                        </span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={link.action}
                        className="w-full group flex items-center justify-between py-4 text-left active:opacity-70 cursor-pointer"
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono text-[11px] tabular-nums text-[var(--accent)]">
                            {link.index}
                          </span>
                          <span className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                            {link.name}
                          </span>
                        </div>
                        <span className="font-mono text-[10px] tracking-[0.2em] uppercase px-2.5 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                          3D Card
                        </span>
                      </button>
                    )}
                  </motion.div>
                ))}
              </div>
            </nav>

            {/* Drawer Footer */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.2 }}
              className="relative z-10 mt-10 flex flex-col gap-5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {socials.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      className="w-11 h-11 rounded-full border border-[var(--hairline)] bg-[var(--surface)] flex items-center justify-center text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
                <div className="text-right font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--ink-muted)]">
                  <div>Oachira, Kerala</div>
                  <div className="text-[var(--status-live)] mt-0.5">● Open to Collaborate</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
