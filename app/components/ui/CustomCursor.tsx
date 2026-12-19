"use client";

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';

export const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [cursorText, setCursorText] = useState<string | null>(null);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.4 });

  useEffect(() => {
    // Only enable on devices with a real fine pointer (mouse/trackpad)
    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      setEnabled(media.matches && !reducedMotion.matches);
    };
    sync();

    media.addEventListener('change', sync);
    reducedMotion.addEventListener('change', sync);
    return () => {
      media.removeEventListener('change', sync);
      reducedMotion.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMouseMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const textElement = target.closest('[data-cursor-text]') as HTMLElement | null;
      if (textElement) {
        setCursorText(textElement.getAttribute('data-cursor-text'));
        setIsHovered(true);
        return;
      }

      setCursorText(null);
      const interactive = target.closest('a, button, [role="button"], input, textarea, select');
      setIsHovered(Boolean(interactive));
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    window.addEventListener('pointermove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('pointermove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const hasText = Boolean(cursorText);

  return (
    <motion.div
      aria-hidden="true"
      className="custom-cursor-layer fixed top-0 left-0 pointer-events-none z-[999] flex items-center justify-center rounded-full -translate-x-1/2 -translate-y-1/2 will-change-transform"
      style={{
        x: springX,
        y: springY,
      }}
      animate={{
        opacity: visible ? 1 : 0,
        width: hasText ? 76 : isHovered ? 42 : 24,
        height: hasText ? 76 : isHovered ? 42 : 24,
        backgroundColor: hasText
          ? 'var(--accent)'
          : isHovered
          ? 'color-mix(in srgb, var(--accent) 18%, transparent)'
          : 'rgba(0,0,0,0)',
        borderColor: hasText ? 'var(--accent)' : 'var(--ink)',
        borderWidth: hasText ? 0 : 1.25,
      }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <AnimatePresence mode="wait">
        {hasText ? (
          <motion.span
            key={cursorText}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.14 }}
            className="font-mono text-[9px] font-bold tracking-[0.2em] uppercase select-none"
            style={{ color: 'var(--accent-ink)' }}
          >
            {cursorText}
          </motion.span>
        ) : (
          !isHovered && (
            <motion.span
              key="dot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-1 h-1 rounded-full"
              style={{ backgroundColor: 'var(--accent)' }}
            />
          )
        )}
      </AnimatePresence>
    </motion.div>
  );
};
