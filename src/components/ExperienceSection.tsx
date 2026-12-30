import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { EXPERIENCES } from '../data/portfolio';

export function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative py-24 md:py-36 border-b border-chalk/15 bg-obsidian"
    >
      <div className="max-w-[1600px] mx-auto px-5 md:px-10">
        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-chalk/15 pb-4 mb-14 md:mb-20 font-mono text-[11px] tracking-[0.22em] text-fog uppercase">
          <span>[03] EXPERIENCE &amp; LEADERSHIP</span>
          <span>07 ROLES</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-24">
          <h2 className="font-display uppercase tracking-[-0.04em] leading-[0.88] text-[clamp(2.4rem,6.6vw,6.5rem)] text-chalk">
            LEADERSHIP &amp;
            <br />
            <span className="text-stroke-chalk">OPERATIONS.</span>
          </h2>
          <p className="max-w-md text-sm md:text-base text-fog leading-relaxed">
            Student governance, flagship conferences, hackathons, startup ecosystems, and
            community outreach. Entries awaiting exact dates or extra details are clearly marked.
          </p>
        </div>

        {/* Vertical Timeline with Scroll-Linked Progress Line */}
        <div ref={containerRef} className="relative pl-8 md:pl-14">
          {/* Base hairline */}
          <div
            aria-hidden="true"
            className="absolute left-[7px] md:left-[15px] top-0 bottom-0 w-[1px] bg-chalk/15"
          />
          {/* Animated progress fill */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="absolute left-[7px] md:left-[15px] top-0 bottom-0 w-[2px] bg-pure"
          />

          <div className="divide-y divide-chalk/15 border-t border-b border-chalk/15">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={`${exp.organization}-${exp.role}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: Math.min(idx * 0.04, 0.24),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 group"
              >
                {/* Timeline node dot */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-8 md:-left-14 top-10 md:top-12 w-3.5 h-3.5 border transition-colors duration-300 ${
                    exp.verified
                      ? 'border-pure bg-obsidian group-hover:bg-pure'
                      : 'border-ash bg-obsidian'
                  }`}
                />

                {/* Period & Index */}
                <div className="lg:col-span-3 font-mono text-[11px] tracking-[0.18em] uppercase space-y-1">
                  <div className="text-chalk">{exp.period}</div>
                  <div className="text-ash">
                    {exp.index} · {exp.location}
                  </div>
                </div>

                {/* Role & Organization */}
                <div className="lg:col-span-4 space-y-1">
                  <h3 className="font-grotesk text-xl md:text-2xl font-bold text-chalk tracking-tight">
                    {exp.role}
                  </h3>
                  <div className="font-mono text-xs tracking-[0.14em] text-fog uppercase">
                    {exp.organization}
                  </div>
                </div>

                {/* Summary & Responsibilities */}
                <div className="lg:col-span-5 space-y-3">
                  <p className="text-sm md:text-base text-chalk/80 leading-relaxed">
                    {exp.summary}
                  </p>
                  <ul className="space-y-1.5">
                    {exp.responsibilities.map((item, i) => (
                      <li
                        key={i}
                        className={`text-xs md:text-sm leading-relaxed flex gap-2 ${
                          exp.verified ? 'text-fog' : 'text-ash italic'
                        }`}
                      >
                        <span className="select-none">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
