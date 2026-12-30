import { motion } from 'framer-motion';
import { PROFILE } from '../data/portfolio';

const INTERESTS = [
  'ARTIFICIAL INTELLIGENCE',
  'DATA ANALYTICS',
  'BUSINESS STRATEGY',
  'MARKETING',
  'PRODUCT DEVELOPMENT',
  'ENTREPRENEURSHIP',
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-24 md:py-36 border-b border-chalk/15 bg-obsidian"
    >
      <div className="max-w-[1600px] mx-auto px-5 md:px-10">
        {/* Section Header Label */}
        <div className="flex items-center justify-between border-b border-chalk/15 pb-4 mb-14 md:mb-20 font-mono text-[11px] tracking-[0.22em] text-fog uppercase">
          <span>[01] ABOUT</span>
          <span>PROFILE &amp; DIRECTION</span>
        </div>

        {/* Monumental Editorial Statement */}
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display uppercase tracking-[-0.04em] leading-[0.9] text-[clamp(2.4rem,6.8vw,6.8rem)] text-chalk mb-16 md:mb-24 max-w-6xl"
        >
          CURIOUS BY NATURE.
          <br />
          <span className="text-stroke-chalk">BUILT TO EXPLORE.</span>
        </motion.h2>

        {/* Asymmetric Two-Column Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Portrait Placeholder + Education Dossier */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-8"
          >
            {/* Intentional Monochrome Portrait Placeholder */}
            <div className="relative aspect-[4/5] border border-chalk/25 bg-charcoal flex flex-col justify-between p-6 overflow-hidden">
              <div className="flex justify-between font-mono text-[10px] tracking-[0.2em] text-fog uppercase">
                <span>FIG. 01</span>
                <span>PORTRAIT SLOT</span>
              </div>

              {/* Architectural crosshair lines */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-chalk/10" />
                <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-chalk/10" />
              </div>

              <div className="relative z-10 my-auto text-center space-y-3 px-4">
                <div className="font-display text-6xl md:text-7xl text-stroke-dim tracking-tight">
                  {PROFILE.shortName}
                </div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-fog uppercase">
                  [PLACEHOLDER — INSERT PERSONAL PORTRAIT]
                </p>
              </div>

              <div className="flex justify-between font-mono text-[10px] tracking-[0.18em] text-ash uppercase border-t border-chalk/10 pt-3">
                <span>MONOCHROME 4:5</span>
                <span>NO STOCK IMAGERY</span>
              </div>
            </div>

            {/* Education Block */}
            <div className="border-t border-b border-chalk/15 py-6 space-y-2">
              <div className="font-mono text-[10px] tracking-[0.22em] text-fog uppercase">
                EDUCATION
              </div>
              <div className="font-grotesk text-xl md:text-2xl font-semibold text-chalk">
                B.Tech Computer Science &amp; Engineering
              </div>
              <div className="font-sans text-sm text-fog">
                Specialization in Data Science · {PROFILE.institution}
              </div>
              <div className="font-mono text-xs tracking-[0.18em] text-chalk/80 pt-1">
                {PROFILE.degreePeriod}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Narrative & Interests */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 lg:pl-8 space-y-12"
          >
            <div className="space-y-6 text-base md:text-lg lg:text-xl leading-relaxed text-chalk/85 font-light max-w-2xl">
              <p>
                I&apos;m Arunanshu Basu — a Computer Science &amp; Engineering undergraduate
                specializing in Data Science at Manipal University Jaipur. I operate at the
                intersection of analytical rigor, applied artificial intelligence, and creative
                execution.
              </p>
              <p className="text-fog">
                My approach to problem-solving starts with clarity: understanding the human or
                business question beneath the noise, translating raw data into structured insight,
                and building functional systems that actually communicate value.
              </p>
              <p className="text-fog">
                Beyond code and models, leading student chapters, flagship events, and social
                initiatives has taught me how technology, storytelling, operations, and strategy
                reinforce each other.
              </p>
            </div>

            {/* Interests Matrix */}
            <div className="space-y-5 pt-4">
              <div className="font-mono text-[10px] tracking-[0.22em] text-fog uppercase">
                FOCUS &amp; INTERSECTION
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-chalk/15">
                {INTERESTS.map((interest, idx) => (
                  <div
                    key={interest}
                    className="flex items-center justify-between py-4 px-2 border-b border-chalk/15 hover:bg-chalk hover:text-obsidian transition-colors duration-300 group"
                  >
                    <span className="font-grotesk text-sm md:text-[15px] font-medium tracking-[0.08em]">
                      {interest}
                    </span>
                    <span className="font-mono text-[10px] text-ash group-hover:text-obsidian/70">
                      0{idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Approach Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
              {[
                { label: '01 / THINK', text: 'Question assumptions, dissect data, frame the real problem.' },
                { label: '02 / BUILD', text: 'Engineer clean ML pipelines, interfaces, and scalable systems.' },
                { label: '03 / CREATE', text: 'Bridge technical capability with editorial clarity and leadership.' },
              ].map((pillar) => (
                <div key={pillar.label} className="border-t border-chalk/25 pt-4 space-y-2">
                  <div className="font-mono text-[10px] tracking-[0.2em] text-chalk">
                    {pillar.label}
                  </div>
                  <p className="text-xs md:text-sm text-fog leading-relaxed">{pillar.text}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
