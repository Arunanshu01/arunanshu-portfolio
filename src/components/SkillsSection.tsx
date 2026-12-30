import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { SKILL_CATEGORIES, MARQUEE_WORDS } from '../data/portfolio';

export function SkillsSection() {
  const [openIndex, setOpenIndex] = useState<string>('01');

  const marqueeLoop = [...MARQUEE_WORDS, ...MARQUEE_WORDS];

  return (
    <section
      id="skills"
      className="relative py-24 md:py-36 border-b border-chalk/15 bg-obsidian overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto px-5 md:px-10 mb-14 md:mb-20">
        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-chalk/15 pb-4 mb-14 font-mono text-[11px] tracking-[0.22em] text-fog uppercase">
          <span>[04] CAPABILITIES</span>
          <span>STACK &amp; DISCIPLINES</span>
        </div>

        <h2 className="font-display uppercase tracking-[-0.04em] leading-[0.88] text-[clamp(2.5rem,7vw,7rem)] text-chalk">
          SKILLS &amp;
          <br />
          <span className="text-stroke-chalk">TOOLKIT.</span>
        </h2>
      </div>

      {/* Dual-Direction Kinetic Typography Marquees */}
      <div className="marquee-wrap border-t border-b border-chalk/15 py-5 md:py-7 overflow-hidden space-y-3 md:space-y-4 mb-16 md:mb-24 select-none">
        <div className="flex w-max animate-marquee-left">
          {marqueeLoop.map((word, idx) => (
            <span
              key={`top-${idx}`}
              className="font-display text-3xl md:text-5xl lg:text-6xl tracking-[-0.03em] text-chalk uppercase whitespace-nowrap mr-10 md:mr-14 inline-flex items-center gap-10 md:gap-14"
            >
              <span>{word}</span>
              <span className="text-stroke-dim text-2xl md:text-4xl">/</span>
            </span>
          ))}
        </div>

        <div className="flex w-max animate-marquee-right">
          {[...marqueeLoop].reverse().map((word, idx) => (
            <span
              key={`bot-${idx}`}
              className="font-display text-2xl md:text-4xl lg:text-5xl tracking-[-0.02em] text-stroke-chalk uppercase whitespace-nowrap mr-10 md:mr-14 inline-flex items-center gap-10 md:gap-14"
            >
              <span>{word}</span>
              <span className="text-chalk/30 text-xl md:text-3xl">+</span>
            </span>
          ))}
        </div>
      </div>

      {/* Interactive Brutalist Category Reveal Matrix (NO fake percentages) */}
      <div className="max-w-[1600px] mx-auto px-5 md:px-10">
        <div className="border-t border-chalk/20">
          {SKILL_CATEGORIES.map((category) => {
            const isOpen = openIndex === category.index;
            return (
              <div key={category.index} className="border-b border-chalk/20">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? '' : category.index)}
                  aria-expanded={isOpen}
                  data-cursor={isOpen ? 'CLOSE' : 'OPEN'}
                  className="w-full py-6 md:py-9 flex items-center justify-between gap-6 text-left group transition-colors"
                >
                  <div className="flex items-baseline gap-6 md:gap-12">
                    <span className="font-mono text-xs md:text-sm tracking-[0.2em] text-ash">
                      {category.index}
                    </span>
                    <span className="font-display text-2xl sm:text-4xl md:text-5xl uppercase tracking-[-0.03em] text-chalk group-hover:translate-x-2 transition-transform duration-300">
                      {category.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="hidden md:inline font-mono text-[10px] tracking-[0.2em] text-fog uppercase">
                      {category.items.length} ITEMS
                    </span>
                    <span className="w-9 h-9 md:w-10 md:h-10 border border-chalk/25 flex items-center justify-center text-chalk group-hover:bg-chalk group-hover:text-obsidian transition-colors">
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 md:pb-12 pl-0 md:pl-20 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        <p className="lg:col-span-4 text-sm md:text-base text-fog leading-relaxed">
                          {category.descriptor}
                        </p>
                        <div className="lg:col-span-8 flex flex-wrap gap-3">
                          {category.items.map((skill) => (
                            <span
                              key={skill}
                              className="px-4 md:px-5 py-2.5 md:py-3 border border-chalk/30 font-grotesk text-sm md:text-base font-medium text-chalk uppercase tracking-[0.06em] hover:bg-chalk hover:text-obsidian transition-colors duration-200"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
