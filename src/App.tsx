import { useEffect, useState } from 'react';
import { MotionConfig, motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { CustomCursor } from './components/CustomCursor';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { WorkSection } from './components/WorkSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ContactSection } from './components/ContactSection';
import { PROFILE } from './data/portfolio';

const SECTION_IDS = ['hero', 'about', 'work', 'experience', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [introVisible, setIntroVisible] = useState(true);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      return window.localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
      root.classList.remove('dark');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
    }
    try {
      window.localStorage.setItem('portfolio-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const timer = window.setTimeout(() => setIntroVisible(false), 950);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-obsidian text-chalk overflow-x-clip">
        {/* Global Grain Texture */}
        <div aria-hidden="true" className="noise-overlay" />

        {/* Page-Load Editorial Curtain */}
        <AnimatePresence>
          {introVisible && (
            <motion.div
              initial={{ y: 0 }}
              exit={{ y: '-100%' }}
              transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
              className="fixed inset-0 z-[120] bg-chalk text-obsidian flex flex-col justify-between p-6 md:p-10"
              aria-hidden="true"
            >
              <div className="flex justify-between font-mono text-[10px] tracking-[0.22em] uppercase">
                <span>PORTFOLIO 2026–27</span>
                <span>LOADING EXPERIENCE</span>
              </div>
              <div className="font-display text-[clamp(2.2rem,8vw,7rem)] leading-[0.88] tracking-[-0.04em] uppercase">
                {PROFILE.name}
                <br />
                <span className="font-grotesk font-light tracking-[0.04em] text-[0.38em]">
                  THINK. BUILD. CREATE.
                </span>
              </div>
              <div className="h-[2px] w-full bg-obsidian/15 overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full bg-obsidian origin-left"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Top Scroll Progress Hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress, transformOrigin: '0%' }}
          className="fixed top-0 left-0 right-0 h-[2px] bg-pure z-[60] pointer-events-none"
        />

        {/* Desktop Custom Cursor */}
        <CustomCursor />

        {/* Sticky Minimal Navigation */}
        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        {/* Main Content */}
        <main>
          <HeroSection />
          <AboutSection />
          <WorkSection />
          <ExperienceSection />
          <SkillsSection />
          <AchievementsSection />
          <ContactSection />
        </main>
      </div>
    </MotionConfig>
  );
}
