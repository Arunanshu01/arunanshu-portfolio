import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, Github, Globe } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisuals';

export function WorkSection() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  return (
    <section
      id="work"
      className="relative py-24 md:py-36 border-b border-chalk/15 bg-obsidian overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto px-5 md:px-10">
        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-chalk/15 pb-4 mb-14 md:mb-20 font-mono text-[11px] tracking-[0.22em] text-fog uppercase">
          <span>[02] SELECTED PROJECTS</span>
          <span>02 FEATURED WORKS</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20 md:mb-28">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="font-display uppercase tracking-[-0.04em] leading-[0.86] text-[clamp(2.6rem,7.8vw,7.8rem)] text-chalk"
          >
            SELECTED
            <br />
            <span className="text-stroke-chalk">PROJECTS.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-md text-sm md:text-base text-fog leading-relaxed"
          >
            Two focused machine learning and deep learning systems. Interact with each abstract
            monochrome showcase or open the full technical breakdown.
          </motion.p>
        </div>

        {/* Asymmetric Editorial Project Showcases */}
        <div className="space-y-24 md:space-y-36">
          {PROJECTS.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="group relative border-t border-chalk/25 pt-10 md:pt-14"
              >
                {/* Oversized Background Project Index & Title Row */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-12">
                  <div className="space-y-2">
                    <div className="font-mono text-[10px] md:text-[11px] tracking-[0.22em] text-fog uppercase">
                      {project.index} / {project.category} · {project.year}
                    </div>
                    <h3 className="font-display uppercase tracking-[-0.04em] leading-[0.88] text-[clamp(2.2rem,5.8vw,5.4rem)] text-chalk group-hover:translate-x-1.5 transition-transform duration-500">
                      {project.name}
                    </h3>
                    <p className="font-grotesk text-base md:text-xl text-chalk/75 tracking-tight">
                      {project.subtitle}
                    </p>
                  </div>

                  <div
                    aria-hidden="true"
                    className="hidden lg:block font-display text-[7.5rem] leading-[0.75] text-stroke-dim select-none"
                  >
                    {project.index}
                  </div>
                </div>

                {/* Asymmetric Two-Column Showcase */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                  {/* Large Interactive Monochrome Visual */}
                  <div
                    onClick={() => setSelected(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelected(project);
                      }
                    }}
                    data-cursor="INSPECT"
                    className={`lg:col-span-7 border border-chalk/25 group-hover:border-chalk/75 transition-all duration-500 min-h-[340px] md:min-h-[430px] overflow-hidden ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <ProjectVisual type={project.visualType} />
                  </div>

                  {/* Editorial Technical Specification Column */}
                  <div
                    className={`lg:col-span-5 flex flex-col justify-between gap-8 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="space-y-6">
                      <p className="text-sm md:text-base text-chalk/80 leading-relaxed">
                        {project.description}
                      </p>

                      {/* 2x2 Key Specs Matrix */}
                      <div className="grid grid-cols-2 border-t border-l border-chalk/20">
                        {project.specs.map((spec) => (
                          <div
                            key={spec.label}
                            className="border-r border-b border-chalk/20 p-3.5 md:p-4 space-y-1 hover:bg-chalk hover:text-obsidian transition-colors duration-300 group/cell"
                          >
                            <div className="font-mono text-[9px] tracking-[0.2em] text-ash group-hover/cell:text-obsidian/65 uppercase">
                              {spec.label}
                            </div>
                            <div className="font-mono text-[11px] md:text-xs font-medium text-chalk group-hover/cell:text-obsidian tracking-[0.06em]">
                              {spec.value}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Technology Labels */}
                      <div className="flex flex-wrap gap-2 pt-1">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 border border-chalk/20 font-mono text-[10px] tracking-[0.12em] text-chalk/80 uppercase"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Bar — GitHub/Demo buttons appear ONLY when actual URLs are provided */}
                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-chalk/20 pt-5">
                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        data-cursor="OPEN"
                        className="group/btn inline-flex items-center gap-3 px-6 py-3.5 bg-chalk text-obsidian font-mono text-[11px] font-medium tracking-[0.18em] uppercase hover:bg-pure transition-colors"
                      >
                        <span>VIEW CASE STUDY</span>
                        <ArrowUpRight
                          size={15}
                          className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                        />
                      </button>

                      {(project.githubUrl || project.demoUrl) && (
                        <div className="flex items-center gap-4">
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              data-cursor="CODE"
                              className="link-underline gap-1.5 font-mono text-[11px] tracking-[0.16em] text-chalk uppercase"
                            >
                              <Github size={14} />
                              <span>GITHUB</span>
                            </a>
                          )}
                          {project.demoUrl && (
                            <a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              data-cursor="LIVE"
                              className="link-underline gap-1.5 font-mono text-[11px] tracking-[0.16em] text-chalk uppercase"
                            >
                              <Globe size={14} />
                              <span>DEMO</span>
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-obsidian/92 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${selected.name} project details`}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-obsidian border border-chalk/35 p-5 md:p-8 space-y-6"
            >
              <div className="flex items-start justify-between gap-6 border-b border-chalk/15 pb-4">
                <div className="space-y-1.5">
                  <div className="font-mono text-[10px] tracking-[0.22em] text-fog uppercase">
                    PROJECT {selected.index} · {selected.category} · {selected.year}
                  </div>
                  <h3 className="font-display text-3xl md:text-4xl text-chalk uppercase tracking-tight leading-none">
                    {selected.name}
                  </h3>
                  <p className="font-grotesk text-sm md:text-base text-fog">
                    {selected.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close project details"
                  className="p-2 border border-chalk/25 text-chalk hover:bg-chalk hover:text-obsidian transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="border border-chalk/20">
                <ProjectVisual type={selected.visualType} compact />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                <div className="md:col-span-7 space-y-3">
                  <div className="font-mono text-[10px] tracking-[0.22em] text-fog uppercase">
                    ARCHITECTURE &amp; CAPABILITIES
                  </div>
                  <ul className="space-y-2.5">
                    {selected.highlights.map((item, i) => (
                      <li
                        key={i}
                        className="flex gap-3 text-sm md:text-[15px] text-chalk/85 leading-relaxed"
                      >
                        <span className="font-mono text-xs text-ash mt-0.5">0{i + 1}</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-5 space-y-5">
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.22em] text-fog uppercase mb-3">
                      STACK &amp; SPECIFICATIONS
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selected.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 border border-chalk/25 font-mono text-[10px] tracking-[0.12em] text-chalk uppercase"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {(selected.githubUrl || selected.demoUrl) && (
                    <div className="border-t border-chalk/15 pt-4 flex flex-wrap gap-4">
                      {selected.githubUrl && (
                        <a
                          href={selected.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 border border-chalk text-chalk font-mono text-[10px] tracking-[0.16em] uppercase hover:bg-chalk hover:text-obsidian transition-colors"
                        >
                          <Github size={13} />
                          <span>GITHUB</span>
                        </a>
                      )}
                      {selected.demoUrl && (
                        <a
                          href={selected.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 bg-chalk text-obsidian font-mono text-[10px] tracking-[0.16em] uppercase hover:bg-pure transition-colors"
                        >
                          <Globe size={13} />
                          <span>LIVE DEMO</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
