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
  monoAdapt?: boolean;
}

const skills: SkillItem[] = [
  { name: 'HTML5', category: 'Frontend', icon: SiHtml5, color: '#E34F26' },
  { name: 'CSS3', category: 'Frontend', icon: SiCss, color: '#1572B6' },
  { name: 'JavaScript', category: 'Frontend', icon: SiJavascript, color: '#EAB308' },
  { name: 'Tailwind', category: 'Frontend', icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'React', category: 'Frontend', icon: SiReact, color: '#0EA5E9' },
  { name: 'Next.js', category: 'Frontend', icon: SiNextdotjs, color: 'var(--ink)', monoAdapt: true },
  { name: 'Node.js', category: 'Backend', icon: SiNodedotjs, color: '#22C55E' },
  { name: 'Express', category: 'Backend', icon: SiExpress, color: 'var(--ink)', monoAdapt: true },
  { name: 'NestJS', category: 'Backend', icon: SiNestjs, color: '#E0234E' },
  { name: 'Fastify', category: 'Backend', icon: SiFastify, color: 'var(--ink)', monoAdapt: true },
  { name: 'MongoDB', category: 'Data & Web3', icon: SiMongodb, color: '#16A34A' },
  { name: 'Solidity', category: 'Data & Web3', icon: SiSolidity, color: 'var(--accent)', monoAdapt: true },
];

export const Skills = () => {
  const [mode, setMode] = useState<'physics' | 'grid'>('physics');
  const sceneRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const isPaused = useRef(false);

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

  // Trigger physics only when scrolled into view
  useEffect(() => {
    if (mode !== 'physics') return;
    const node = sceneRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          isPaused.current = false;
        } else {
          isPaused.current = true;
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [mode]);

  useEffect(() => {
    if (mode !== 'physics' || !sceneRef.current || !hasStarted) return;

    const { Engine, Runner, MouseConstraint, Mouse, World, Bodies, Body } = Matter;
    const container = sceneRef.current;

    const engine = Engine.create();
    const world = engine.world;
    engine.gravity.y = 1.15;

    const width = container.clientWidth;
    const height = container.clientHeight;
    const isMobile = width < 768;
    const radius = isMobile ? 38 : 52;

    const wallOptions = { isStatic: true, render: { visible: false } };
    const ground = Bodies.rectangle(width / 2, height + 50, width * 2, 100, wallOptions);
    const wallLeft = Bodies.rectangle(-50, height / 2, 100, height * 2, wallOptions);
    const wallRight = Bodies.rectangle(width + 50, height / 2, 100, height * 2, wallOptions);
    const ceiling = Bodies.rectangle(width / 2, -50, width * 2, 100, wallOptions);
    World.add(world, [ground, wallLeft, wallRight, ceiling]);

    const bodies = skills.map((_, i) => {
      const col = i % (isMobile ? 3 : 6);
      const x = ((col + 0.5) / (isMobile ? 3 : 6)) * width + (Math.random() * 24 - 12);
      const y = 60 + Math.floor(i / (isMobile ? 3 : 6)) * (radius * 2.1);
      return Bodies.circle(x, y, radius, {
        restitution: 0.72,
        friction: 0.01,
        density: 0.035,
        render: { visible: false },
      });
    });

    World.add(world, bodies);

    const mouse = Mouse.create(container);
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse,
      constraint: { stiffness: 0.2, render: { visible: false } },
    });

    mouse.element.style.touchAction = 'pan-y';
    // Prevent Matter.js from hijacking wheel scrolling
    const mouseAny = mouse as unknown as { mousewheel?: EventListener };
    if (mouseAny.mousewheel) {
      mouse.element.removeEventListener('mousewheel', mouseAny.mousewheel);
      mouse.element.removeEventListener('DOMMouseScroll', mouseAny.mousewheel);
      mouse.element.removeEventListener('wheel', mouseAny.mousewheel);
    }

    World.add(world, mouseConstraint);

    const runner = Runner.create();
    Runner.run(runner, engine);

    let rafId = 0;
    const updateDOM = () => {
      runner.enabled = !isPaused.current;
      if (!isPaused.current) {
        bodies.forEach((body, i) => {
          const el = document.getElementById(`skill-node-${i}`);
          const iconEl = document.getElementById(`skill-icon-${i}`);
          if (el && iconEl) {
            el.style.transform = `translate3d(${body.position.x - radius}px, ${body.position.y - radius}px, 0)`;
            iconEl.style.transform = `rotate(${body.angle}rad)`;
          }
        });
      }
      rafId = requestAnimationFrame(updateDOM);
    };
    updateDOM();

    const handleResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      Body.setPosition(ground, { x: w / 2, y: h + 50 });
      Body.setPosition(wallRight, { x: w + 50, y: h / 2 });
      Body.setPosition(ceiling, { x: w / 2, y: -50 });
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(rafId);
      Runner.stop(runner);
      Engine.clear(engine);
      World.clear(world, false);
    };
  }, [hasStarted, mode]);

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
                mode === 'physics' ? 'text-[var(--accent-ink)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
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
                mode === 'grid' ? 'text-[var(--accent-ink)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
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
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-3xl border border-[var(--hairline)] bg-[var(--bg-subtle)]/70 backdrop-blur-md overflow-hidden"
            >
              <div className="absolute inset-0 atelier-grid-bg opacity-60 pointer-events-none" />
              <div className="absolute top-4 left-5 right-5 flex items-center justify-between pointer-events-none z-20 font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--ink-muted)]">
                <span>Interactive Playground</span>
                <span className="text-[var(--accent)] hidden sm:inline">Grab &amp; toss tokens</span>
              </div>

              <div
                ref={sceneRef}
                className="w-full relative z-10 h-[52vh] min-h-[380px] max-h-[540px] cursor-grab active:cursor-grabbing"
              >
                {skills.map((skill, i) => (
                  <div
                    key={skill.name}
                    id={`skill-node-${i}`}
                    className="group/ball absolute top-0 left-0 flex flex-col items-center justify-center rounded-full select-none border border-[var(--hairline-strong)]"
                    style={{
                      width: 'var(--size)',
                      height: 'var(--size)',
                      '--size': 'clamp(76px, 8.5vw, 104px)',
                      background: 'var(--sphere-bg)',
                      boxShadow: 'var(--sphere-shadow)',
                    } as React.CSSProperties}
                  >
                    <div className="absolute -top-11 opacity-0 group-hover/ball:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap bg-[var(--surface-strong)] backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-mono tracking-wider text-[var(--ink)] border border-[var(--hairline-strong)] shadow-lg z-50">
                      {skill.name}
                    </div>
                    <div id={`skill-icon-${i}`} className="flex items-center justify-center w-full h-full">
                      <skill.icon
                        className="w-[46%] h-[46%]"
                        style={{ color: skill.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="grid-view"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4"
            >
              {skills.map((skill) => (
                <div
                  key={skill.name}
                  className="group p-5 rounded-2xl atelier-card hover:border-[var(--accent)]/45 transition-colors duration-250 flex items-center gap-4"
                >
                  <div className="w-11 h-11 rounded-xl border border-[var(--hairline)] bg-[var(--bg-subtle)] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <skill.icon className="w-5 h-5" style={{ color: skill.color }} />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display text-base font-bold text-[var(--ink)] truncate">
                      {skill.name}
                    </div>
                    <div className="font-mono text-[9px] tracking-[0.18em] uppercase text-[var(--ink-muted)] mt-0.5">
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
