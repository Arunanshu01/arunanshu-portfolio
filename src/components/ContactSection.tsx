import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Download, Check, Copy, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${senderEmail}\n\n${message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative pt-24 md:pt-36 pb-12 bg-obsidian">
      <div className="max-w-[1600px] mx-auto px-5 md:px-10">
        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-chalk/15 pb-4 mb-14 md:mb-20 font-mono text-[11px] tracking-[0.22em] text-fog uppercase">
          <span>[06] CONTACT</span>
          <span>INITIATE CONVERSATION</span>
        </div>

        {/* Monumental Call to Action */}
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="font-display uppercase tracking-[-0.04em] leading-[0.88] text-[clamp(2.5rem,7.8vw,7.8rem)] text-chalk mb-16 md:mb-24"
        >
          HAVE AN IDEA?
          <br />
          <span className="text-stroke-chalk">LET&apos;S MAKE IT REAL.</span>
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 pb-20 md:pb-28 border-b border-chalk/15">
          {/* Left: Direct Channels & Resume */}
          <div className="lg:col-span-6 space-y-10">
            <p className="text-base md:text-lg text-fog leading-relaxed max-w-lg">
              Open to Summer 2027 internships in Data Analytics, AI/ML, and Marketing Analytics —
              as well as ambitious collaborations, creative builds, and conversations.
            </p>

            <div className="divide-y divide-chalk/15 border-t border-b border-chalk/15">
              {/* Email */}
              <div className="py-5 flex items-center justify-between gap-4 group">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.2em] text-ash uppercase">
                    EMAIL
                  </div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    data-cursor="MAIL"
                    className="link-underline font-grotesk text-lg md:text-xl font-medium text-chalk mt-1"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  data-cursor="COPY"
                  className="inline-flex items-center gap-2 px-3 py-2 border border-chalk/25 font-mono text-[10px] tracking-[0.16em] text-chalk uppercase hover:bg-chalk hover:text-obsidian transition-colors"
                >
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copied ? 'COPIED' : 'COPY'}</span>
                </button>
              </div>

              {/* LinkedIn */}
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="LINK"
                className="py-5 flex items-center justify-between gap-4 group hover:bg-chalk hover:text-obsidian px-2 -mx-2 transition-colors duration-300"
              >
                <div>
                  <div className="font-mono text-[10px] tracking-[0.2em] text-ash group-hover:text-obsidian/60 uppercase">
                    LINKEDIN
                  </div>
                  <div className="font-grotesk text-lg md:text-xl font-medium mt-1">
                    linkedin.com/in/arunanshu-basu
                  </div>
                </div>
                <ArrowUpRight
                  size={22}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              {/* GitHub */}
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="CODE"
                className="py-5 flex items-center justify-between gap-4 group hover:bg-chalk hover:text-obsidian px-2 -mx-2 transition-colors duration-300"
              >
                <div>
                  <div className="font-mono text-[10px] tracking-[0.2em] text-ash group-hover:text-obsidian/60 uppercase">
                    GITHUB
                  </div>
                  <div className="font-grotesk text-lg md:text-xl font-medium mt-1">
                    github.com/Arunanshu01
                  </div>
                </div>
                <ArrowUpRight
                  size={22}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            </div>

            <MagneticButton
              href={PROFILE.resumePath}
              download="Arunanshu_Basu_Resume.pdf"
              cursorLabel="PDF"
              className="group inline-flex items-center gap-3 px-7 py-4 bg-chalk text-obsidian font-mono text-xs font-medium tracking-[0.18em] uppercase transition-colors hover:bg-pure"
            >
              <Download size={16} />
              <span>DOWNLOAD RESUME (PDF)</span>
            </MagneticButton>
          </div>

          {/* Right: Minimal Brutalist Contact Form */}
          <div className="lg:col-span-6 lg:pl-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="font-mono text-[10px] tracking-[0.22em] text-fog uppercase">
                SEND A DIRECT DISPATCH
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[10px] tracking-[0.2em] text-ash uppercase"
                >
                  NAME
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name or organization"
                  className="w-full bg-transparent border-b border-chalk/30 focus:border-pure py-3 text-base text-chalk placeholder:text-ash/60 focus:outline-none transition-colors rounded-none"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[10px] tracking-[0.2em] text-ash uppercase"
                >
                  EMAIL
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full bg-transparent border-b border-chalk/30 focus:border-pure py-3 text-base text-chalk placeholder:text-ash/60 focus:outline-none transition-colors rounded-none"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[10px] tracking-[0.2em] text-ash uppercase"
                >
                  MESSAGE
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the idea, role, or collaboration..."
                  className="w-full bg-transparent border-b border-chalk/30 focus:border-pure py-3 text-base text-chalk placeholder:text-ash/60 focus:outline-none transition-colors resize-none rounded-none"
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  data-cursor="SEND"
                  className="inline-flex items-center gap-3 px-7 py-4 border border-chalk text-chalk font-mono text-xs tracking-[0.18em] uppercase hover:bg-chalk hover:text-obsidian transition-colors"
                >
                  <span>OPEN IN MAIL CLIENT</span>
                  <Send size={14} />
                </button>
                {submitted && (
                  <span className="font-mono text-[10px] tracking-[0.16em] text-chalk/80 uppercase">
                    DRAFT PREPARED
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Minimal Brutalist Footer */}
        <footer className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[10px] tracking-[0.2em] text-ash uppercase">
          <div>© 2026 {PROFILE.name}. ALL RIGHTS RESERVED.</div>
          <div className="flex items-center gap-6">
            <span>MANIPAL UNIVERSITY JAIPUR</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              data-cursor="TOP"
              className="text-chalk hover:opacity-70 transition-opacity"
            >
              BACK TO TOP ↑
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
