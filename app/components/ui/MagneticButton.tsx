"use client";

import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const MagneticButton = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 280, damping: 20, mass: 0.3 });
  const y = useSpring(rawY, { stiffness: 280, damping: 20, mass: 0.3 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    rawX.set((e.clientX - (left + width / 2)) * 0.22);
    rawY.set((e.clientY - (top + height / 2)) * 0.22);
  };

  const reset = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      style={{ x, y }}
      className={`cursor-pointer ${className || ''}`}
    >
      {children}
    </motion.div>
  );
};
