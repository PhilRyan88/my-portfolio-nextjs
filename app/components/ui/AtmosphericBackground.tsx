'use client';

export function AtmosphericBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
    >
      {/* Base solid theme ground */}
      <div className="absolute inset-0 bg-[var(--bg)] transition-colors duration-500" />

      {/* Architectural hairline grid fading softly toward edges */}
      <div className="absolute inset-0 atelier-grid-bg" />

      {/* Subtle top-left warm burnished gold ambient wash */}
      <div
        className="atelier-orb-a absolute -top-[22vh] -left-[12vw] w-[62vw] h-[62vw] max-w-[920px] max-h-[920px] rounded-full blur-[110px] md:blur-[140px]"
        style={{ background: 'radial-gradient(circle, var(--orb-1) 0%, transparent 68%)' }}
      />

      {/* Subtle right/mid titanium mist */}
      <div
        className="atelier-orb-b absolute top-[28vh] -right-[16vw] w-[58vw] h-[58vw] max-w-[860px] max-h-[860px] rounded-full blur-[120px] md:blur-[150px]"
        style={{ background: 'radial-gradient(circle, var(--orb-2) 0%, transparent 68%)' }}
      />

      {/* Quiet bottom ambient glow for depth */}
      <div
        className="absolute -bottom-[28vh] left-[22vw] w-[56vw] h-[50vh] max-w-[900px] rounded-full blur-[130px]"
        style={{ background: 'radial-gradient(circle, var(--orb-3) 0%, transparent 72%)' }}
      />

      {/* Offline SVG film grain overlay */}
      <div className="absolute inset-0 atelier-grain" />

      {/* Ultra-subtle perimeter vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 100% 90% at 50% 45%, transparent 52%, color-mix(in srgb, var(--bg) 55%, transparent) 100%)',
        }}
      />
    </div>
  );
}
