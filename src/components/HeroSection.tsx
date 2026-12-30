import { lazy, Suspense } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';

const HeroScene = lazy(() =>
  import('./HeroScene').then((mod) => ({ default: mod.HeroScene }))
);

const HEADLINE_LINES = ['THINK.', 'BUILD.', 'CREATE.'];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] w-full flex flex-col justify-between pt-20 md:pt-20 pb-6 md:pb-8 overflow-hidden border-b border-chalk/15 editorial-grid"
    >
      {/* Interactive 3D Object Layer (positioned asymmetrically right so typography stays crisp) */}
      <div
        aria-hidden="true"
        className="pointer-events-auto absolute inset-0 lg:left-[28%] xl:left-[32%] z-0 opacity-75 md:opacity-95"
      >
        <Suspense
          fallback={
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-64 h-64 rounded-full border border-chalk/15" />
            </div>
          }
        >
          <HeroScene />
        </Suspense>
      </div>

      {/* Subtle vignette for guaranteed text readability over 3D reflections */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-obsidian via-obsidian/70 to-transparent lg:via-obsidian/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 z-[1] bg-gradient-to-t from-obsidian to-transparent"
      />

      {/* Top Metadata Rail */}
      <div className="relative z-10 max-w-[1600px] w-full mx-auto px-5 md:px-10 flex items-start justify-between gap-4 pt-4 md:pt-6">
        <div className="font-mono text-[10px] md:text-[11px] tracking-[0.2em] text-fog uppercase space-y-1">
          <div className="text-chalk">[00] PORTFOLIO / EDITION 2026–27</div>
          <div>B.TECH CSE (DATA SCIENCE) · MUJ</div>
        </div>
        <div className="hidden sm:block text-right font-mono text-[10px] md:text-[11px] tracking-[0.2em] text-fog uppercase space-y-1">
          <div>AI · DATA · BUSINESS · DESIGN</div>
          <div className="text-chalk/70">26.8439° N, 75.5652° E</div>
        </div>
      </div>

      {/* Monumental Hero Typography */}
      <div className="relative z-10 max-w-[1600px] w-full mx-auto px-5 md:px-10 my-auto py-5 md:py-6 pointer-events-none">
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="font-mono text-[11px] md:text-xs tracking-[0.26em] text-chalk/80 uppercase mb-3 md:mb-4"
        >
          {PROFILE.name} — CREATIVE TECHNOLOGIST
        </motion.p>

        <h1 className="font-display uppercase tracking-[-0.045em] leading-[0.86] text-[clamp(3.3rem,11.2vw,10.2rem)] select-none">
          {HEADLINE_LINES.map((word, index) => (
            <span key={word} className="block overflow-hidden py-[0.02em]">
              <motion.span
                initial={prefersReducedMotion ? false : { y: '108%' }}
                animate={{ y: '0%' }}
                transition={{
                  duration: 0.85,
                  delay: 0.1 + index * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`block ${
                  index === 1 ? 'text-stroke-chalk' : 'text-chalk'
                }`}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>
      </div>

      {/* Bottom Hero Grid: Positioning + CTAs + Scroll Indicator */}
      <div className="relative z-10 max-w-[1600px] w-full mx-auto px-5 md:px-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8 pt-4">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl space-y-6"
        >
          <p className="text-sm md:text-base text-chalk/80 leading-relaxed font-normal">
            {PROFILE.positioning}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <MagneticButton
              onClick={() => scrollTo('work')}
              cursorLabel="WORK"
              className="group inline-flex items-center gap-3 px-6 md:px-7 py-3.5 md:py-4 bg-chalk text-obsidian font-mono text-xs font-medium tracking-[0.18em] uppercase transition-colors hover:bg-pure"
            >
              <span>EXPLORE MY WORK</span>
              <ArrowDownRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </MagneticButton>

            <MagneticButton
              onClick={() => scrollTo('contact')}
              cursorLabel="TALK"
              className="group inline-flex items-center gap-3 px-6 md:px-7 py-3.5 md:py-4 border border-chalk/40 text-chalk font-mono text-xs tracking-[0.18em] uppercase transition-colors hover:bg-chalk hover:text-obsidian"
            >
              <span>CONTACT</span>
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </MagneticButton>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.button
          type="button"
          onClick={() => scrollTo('about')}
          data-cursor="SCROLL"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="hidden sm:inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.24em] text-fog hover:text-chalk transition-colors uppercase"
        >
          <span>SCROLL TO EXPLORE</span>
          <motion.span
            animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-block w-[1px] h-10 bg-chalk/60"
          />
        </motion.button>
      </div>
    </section>
  );
}
