import { motion } from 'framer-motion';
import { ACHIEVEMENTS } from '../data/portfolio';

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="relative py-24 md:py-32 border-b border-chalk/15 bg-obsidian"
    >
      <div className="max-w-[1600px] mx-auto px-5 md:px-10">
        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-chalk/15 pb-4 mb-14 md:mb-20 font-mono text-[11px] tracking-[0.22em] text-fog uppercase">
          <span>[05] ACHIEVEMENTS &amp; ACTIVITIES</span>
          <span>EDITABLE ARCHIVE</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-20">
          <h2 className="font-display uppercase tracking-[-0.04em] leading-[0.88] text-[clamp(2.2rem,5.8vw,5.6rem)] text-chalk">
            RECOGNITION &amp;
            <br />
            <span className="text-stroke-chalk">CERTIFICATIONS.</span>
          </h2>
          <p className="max-w-md text-xs md:text-sm font-mono tracking-[0.08em] text-ash uppercase leading-relaxed">
            Placeholder slots are intentionally left unpopulated so only verified awards,
            certifications, and publications are showcased.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-chalk/15">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.div
              key={item.index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={`border-r border-b border-chalk/15 p-7 md:p-10 flex flex-col justify-between gap-8 min-h-[240px] ${
                item.placeholder ? 'bg-charcoal' : 'bg-obsidian'
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] uppercase">
                <span className="text-fog">
                  {item.index} / {item.type}
                </span>
                <span
                  className={`px-2 py-0.5 border ${
                    item.placeholder
                      ? 'border-chalk/15 text-ash'
                      : 'border-chalk/40 text-chalk'
                  }`}
                >
                  {item.placeholder ? 'PLACEHOLDER' : item.year}
                </span>
              </div>

              <div className="space-y-2.5">
                <h3
                  className={`font-grotesk text-xl md:text-2xl font-bold tracking-tight ${
                    item.placeholder ? 'text-chalk/55' : 'text-chalk'
                  }`}
                >
                  {item.title}
                </h3>
                <div className="font-mono text-[11px] tracking-[0.14em] text-ash uppercase">
                  {item.organization}
                </div>
                <p className="text-sm text-fog leading-relaxed pt-1">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
