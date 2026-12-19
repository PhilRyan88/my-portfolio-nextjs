'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutGrid, Sparkles } from 'lucide-react';
import Matter from 'matter-js';
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTailwindcss,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiFastify,
  SiMongodb,
  SiSolidity,
} from 'react-icons/si';

interface SkillItem {
  name: string;
  category: 'Frontend' | 'Backend' | 'Data & Web3';
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  color: string;
}

const skills: SkillItem[] = [
  { name: 'HTML5', category: 'Frontend', icon: SiHtml5, color: '#E34F26' },
  { name: 'CSS3', category: 'Frontend', icon: SiCss, color: '#1572B6' },
  { name: 'JavaScript', category: 'Frontend', icon: SiJavascript, color: '#EAB308' },
  { name: 'Tailwind', category: 'Frontend', icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'React', category: 'Frontend', icon: SiReact, color: '#0EA5E9' },
  { name: 'Next.js', category: 'Frontend', icon: SiNextdotjs, color: 'var(--ink)' },
  { name: 'Node.js', category: 'Backend', icon: SiNodedotjs, color: '#22C55E' },
  { name: 'Express', category: 'Backend', icon: SiExpress, color: 'var(--ink)' },
  { name: 'NestJS', category: 'Backend', icon: SiNestjs, color: '#E0234E' },
  { name: 'Fastify', category: 'Backend', icon: SiFastify, color: 'var(--ink)' },
  { name: 'MongoDB', category: 'Data & Web3', icon: SiMongodb, color: '#16A34A' },
  { name: 'Solidity', category: 'Data & Web3', icon: SiSolidity, color: 'var(--accent)' },
];

function SkillsPhysicsPlayground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const ballRefs = useRef<(HTMLDivElement | null)[]>([]);
  const iconRefs = useRef<(HTMLDivElement | null)[]>([]);
  const isPausedRef = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const { Engine, Runner, MouseConstraint, Mouse, World, Bodies, Body } = Matter;

    const engine = Engine.create();
    const world = engine.world;
    engine.gravity.y = 1.1;

    const getMetrics = () => {
      const w = Math.max(container.clientWidth, 280);
      const h = Math.max(container.clientHeight, 360);
      const mobile = w < 640;
      const radius = mobile ? 34 : w < 960 ? 44 : 50;
      return { w, h, mobile, radius };
    };

    const { w: initialW, h: initialH, mobile: initialMobile, radius: initialR } = getMetrics();
    let currentR = initialR;

    const applyBallSize = (r: number) => {
      const size = r * 2;
      ballRefs.current.forEach((el) => {
        if (el) {
          el.style.width = `${size}px`;
          el.style.height = `${size}px`;
        }
      });
    };
    applyBallSize(currentR);

    const headerOffset = 48;
    const wallThickness = 120;
    const wallOptions = { isStatic: true, render: { visible: false } };

    const ground = Bodies.rectangle(initialW / 2, initialH + wallThickness / 2, initialW * 2, wallThickness, wallOptions);
    const ceiling = Bodies.rectangle(initialW / 2, headerOffset - wallThickness / 2, initialW * 2, wallThickness, wallOptions);
    const wallLeft = Bodies.rectangle(-wallThickness / 2, initialH / 2, wallThickness, initialH * 2, wallOptions);
    const wallRight = Bodies.rectangle(initialW + wallThickness / 2, initialH / 2, wallThickness, initialH * 2, wallOptions);

    World.add(world, [ground, ceiling, wallLeft, wallRight]);

    const cols = initialMobile ? 3 : 6;
    const bodies = skills.map((_, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const usableW = Math.max(initialW - currentR * 2, currentR);
      const stepX = cols > 1 ? usableW / (cols - 1) : 0;
      const x =
        currentR +
        (cols > 1 ? col * stepX : usableW / 2) +
        (Math.random() * 14 - 7);
      const y = headerOffset + currentR + 12 + row * (currentR * 2.25);

      return Bodies.circle(
        Math.min(initialW - currentR, Math.max(currentR, x)),
        Math.min(initialH - currentR, Math.max(headerOffset + currentR, y)),
        currentR,
        {
          restitution: 0.72,
          friction: 0.012,
          frictionAir: 0.008,
          density: 0.035,
          render: { visible: false },
        }
      );
    });

    World.add(world, bodies);

    // Paint initial positions immediately before first rAF tick so balls never flash at (0,0)
    const syncDOM = () => {
      bodies.forEach((body, i) => {
        const el = ballRefs.current[i];
        const iconEl = iconRefs.current[i];
        if (el && iconEl) {
          el.style.transform = `translate3d(${body.position.x - currentR}px, ${body.position.y - currentR}px, 0)`;
          el.style.opacity = '1';
          iconEl.style.transform = `rotate(${body.angle}rad)`;
        }
      });
    };
    syncDOM();

    // Pointer / Touch drag interaction
    const mouse = Mouse.create(container);
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse,
      constraint: { stiffness: 0.22, render: { visible: false } },
    });

    mouse.element.style.touchAction = 'pan-y';
    // Prevent Matter.js from blocking vertical page scrolling on wheel
    const mouseAny = mouse as unknown as { mousewheel?: EventListener };
    if (mouseAny.mousewheel) {
      mouse.element.removeEventListener('mousewheel', mouseAny.mousewheel);
      mouse.element.removeEventListener('DOMMouseScroll', mouseAny.mousewheel);
      mouse.element.removeEventListener('wheel', mouseAny.mousewheel);
    }

    World.add(world, mouseConstraint);

    const runner = Runner.create();
    Runner.run(runner, engine);

    // Pause physics calculation when scrolled off-screen
    const observer = new IntersectionObserver(
      ([entry]) => {
        isPausedRef.current = !entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    let rafId = 0;
    const tick = () => {
      runner.enabled = !isPausedRef.current;
      if (!isPausedRef.current) {
        syncDOM();
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    // Keep walls & ball bounds accurate on container resize
    const resizeObserver = new ResizeObserver(() => {
      const { w, h, radius } = getMetrics();
      Body.setPosition(ground, { x: w / 2, y: h + wallThickness / 2 });
      Body.setPosition(ceiling, { x: w / 2, y: headerOffset - wallThickness / 2 });
      Body.setPosition(wallRight, { x: w + wallThickness / 2, y: h / 2 });

      if (radius !== currentR) {
        const scale = radius / currentR;
        bodies.forEach((b) => Body.scale(b, scale, scale));
        currentR = radius;
        applyBallSize(currentR);
      }

      bodies.forEach((b) => {
        const clampedX = Math.min(w - currentR, Math.max(currentR, b.position.x));
        const clampedY = Math.min(h - currentR, Math.max(headerOffset + currentR, b.position.y));
        if (clampedX !== b.position.x || clampedY !== b.position.y) {
          Body.setPosition(b, { x: clampedX, y: clampedY });
        }
      });
    });
    resizeObserver.observe(container);

    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      cancelAnimationFrame(rafId);
      Runner.stop(runner);
      Mouse.clearSourceEvents(mouse);
      Engine.clear(engine);
      World.clear(world, false);
    };
  }, []);

  return (
    <div className="relative rounded-3xl border border-[var(--hairline)] bg-[var(--bg-subtle)]/70 backdrop-blur-md overflow-hidden">
      <div className="absolute inset-0 atelier-grid-bg opacity-60 pointer-events-none" />
      <div className="absolute top-4 left-5 right-5 flex items-center justify-between pointer-events-none z-20 font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--ink-muted)]">
        <span>Interactive Playground</span>
        <span className="text-[var(--accent)] hidden sm:inline">Grab &amp; toss tokens</span>
      </div>

      <div
        ref={containerRef}
        className="w-full relative z-10 h-[54vh] min-h-[400px] max-h-[540px] cursor-grab active:cursor-grabbing overflow-hidden"
      >
        {skills.map((skill, i) => (
          <div
            key={skill.name}
            ref={(el) => {
              ballRefs.current[i] = el;
            }}
            style={{
              opacity: 0,
              background: 'var(--sphere-bg)',
              boxShadow: 'var(--sphere-shadow)',
              willChange: 'transform',
            }}
            className="group/ball absolute top-0 left-0 flex flex-col items-center justify-center rounded-full select-none border border-[var(--hairline-strong)] transition-opacity duration-200"
          >
            <div className="absolute -top-10 opacity-0 group-hover/ball:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap bg-[var(--surface-strong)] backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-mono tracking-wider text-[var(--ink)] border border-[var(--hairline-strong)] shadow-lg z-50">
              {skill.name}
            </div>
            <div
              ref={(el) => {
                iconRefs.current[i] = el;
              }}
              className="flex items-center justify-center w-full h-full pointer-events-none"
            >
              <skill.icon className="w-[44%] h-[44%]" style={{ color: skill.color }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export const Skills = () => {
  const [mode, setMode] = useState<'physics' | 'grid'>('physics');

  // Respect prefers-reduced-motion by defaulting to calm Grid view
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMode('grid');
    };
    const raf = requestAnimationFrame(() => {
      if (mq.matches) setMode('grid');
    });
    mq.addEventListener('change', onChange);
    return () => {
      cancelAnimationFrame(raf);
      mq.removeEventListener('change', onChange);
    };
  }, []);

  return (
    <section
      id="skills"
      className="relative w-full py-24 md:py-32 px-5 sm:px-8 md:px-14 lg:px-16 overflow-hidden border-t border-[var(--hairline)]"
    >
      <div className="max-w-[1320px] mx-auto">
        {/* Header & View Mode Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 md:mb-12">
          <div>
            <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[var(--accent)] mb-3">
              05 · Core Capabilities
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] text-[var(--ink)]">
              Tech Stack
            </h2>
          </div>

          <div className="inline-flex items-center p-1 rounded-full border border-[var(--hairline)] bg-[var(--surface)] backdrop-blur-md self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setMode('physics')}
              className={`relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono text-[10px] tracking-[0.16em] uppercase transition-colors cursor-pointer ${
                mode === 'physics'
                  ? 'text-[var(--accent-ink)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {mode === 'physics' && (
                <motion.span
                  layoutId="skillsModePill"
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 rounded-full bg-[var(--accent)]"
                />
              )}
              <Sparkles className="relative z-10 w-3 h-3" />
              <span className="relative z-10">Physics</span>
            </button>

            <button
              type="button"
              onClick={() => setMode('grid')}
              className={`relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono text-[10px] tracking-[0.16em] uppercase transition-colors cursor-pointer ${
                mode === 'grid'
                  ? 'text-[var(--accent-ink)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {mode === 'grid' && (
                <motion.span
                  layoutId="skillsModePill"
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 rounded-full bg-[var(--accent)]"
                />
              )}
              <LayoutGrid className="relative z-10 w-3 h-3" />
              <span className="relative z-10">Index</span>
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {mode === 'physics' ? (
            <motion.div
              key="physics-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <SkillsPhysicsPlayground />
            </motion.div>
          ) : (
            <motion.div
              key="grid-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4"
            >
              {skills.map((skill) => (
                <div
                  key={skill.name}
                  className="group p-4 sm:p-5 rounded-2xl atelier-card hover:border-[var(--accent)]/45 transition-colors duration-250 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4 overflow-hidden"
                >
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl border border-[var(--hairline)] bg-[var(--bg-subtle)] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <skill.icon className="w-5 h-5" style={{ color: skill.color }} />
                  </div>
                  <div className="w-full min-w-0">
                    <div className="font-display text-sm sm:text-base font-bold text-[var(--ink)] leading-tight">
                      {skill.name}
                    </div>
                    <div className="font-mono text-[9px] tracking-[0.14em] uppercase text-[var(--ink-muted)] mt-1 leading-tight">
                      {skill.category}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
