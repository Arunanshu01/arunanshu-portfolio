import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_ITEMS = [
  { id: 'about', label: 'ABOUT' },
  { id: 'work', label: 'WORK' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'contact', label: 'CONTACT' },
];

export function Navbar({
  activeSection,
  theme,
  onToggleTheme,
}: {
  activeSection: string;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [time, setTime] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setTime(`${formatted} IST`);
      } catch {
        setTime('IST');
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled
            ? 'bg-obsidian/90 backdrop-blur-md border-b border-chalk/15'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-5 md:px-10 h-16 md:h-20 flex items-center justify-between">
          {/* Brand Left */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            data-cursor="HOME"
            className="font-grotesk text-sm md:text-[15px] font-bold tracking-[0.14em] text-chalk uppercase whitespace-nowrap hover:opacity-75 transition-opacity"
          >
            {PROFILE.name}.
          </a>

          {/* Center Status Metadata (Desktop) */}
          <div className="hidden lg:flex items-center gap-6 font-mono text-[10px] tracking-[0.18em] text-fog uppercase">
            <span className="inline-flex items-center gap-2 text-chalk/80">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pure opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-pure" />
              </span>
              {PROFILE.availability}
            </span>
            <span className="text-chalk/25">|</span>
            <span>{PROFILE.location}</span>
            <span className="text-chalk/25">|</span>
            <span className="tabular-nums text-chalk/80">{time}</span>
          </div>

          {/* Right Links (Desktop) */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-7 lg:gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  data-cursor="GO"
                  className={`relative py-1 font-mono text-[11px] tracking-[0.2em] uppercase transition-colors ${
                    isActive ? 'text-pure' : 'text-fog hover:text-chalk'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1px] bg-pure"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                </button>
              );
            })}

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              data-cursor={theme === 'dark' ? 'LIGHT' : 'DARK'}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-chalk/25 font-mono text-[10px] tracking-[0.16em] text-chalk uppercase hover:bg-chalk hover:text-obsidian transition-colors"
            >
              {theme === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
              <span className="hidden xl:inline">{theme === 'dark' ? 'LIGHT' : 'DARK'}</span>
            </button>
          </nav>

          {/* Mobile Controls */}
          <div className="md:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center justify-center w-10 h-10 border border-chalk/25 text-chalk"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex items-center justify-center w-10 h-10 border border-chalk/25 text-chalk"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-obsidian pt-24 px-6 pb-10 flex flex-col justify-between md:hidden border-b border-chalk/15"
          >
            <nav className="flex flex-col border-t border-chalk/15">
              {NAV_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className="flex items-baseline justify-between py-6 border-b border-chalk/15 text-left"
                >
                  <span className="font-display text-4xl tracking-tight text-chalk">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-fog">0{idx + 1}</span>
                </button>
              ))}
            </nav>

            <div className="space-y-2 font-mono text-[10px] tracking-[0.18em] text-fog uppercase">
              <div className="flex items-center gap-2 text-chalk">
                <span className="h-1.5 w-1.5 rounded-full bg-pure" />
                {PROFILE.availability}
              </div>
              <div>{PROFILE.location}</div>
              <div className="tabular-nums">{time}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
