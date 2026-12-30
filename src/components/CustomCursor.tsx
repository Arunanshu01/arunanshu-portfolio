import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string>('');
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 500, damping: 38, mass: 0.4 });
  const springY = useSpring(cursorY, { stiffness: 500, damping: 38, mass: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('[data-cursor], a, button');
      if (interactive) {
        const customLabel = interactive.getAttribute('data-cursor') || '';
        setLabel(customLabel);
        setActive(true);
      } else {
        setLabel('');
        setActive(false);
      }
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);
    const handleReset = () => {
      setLabel('');
      setActive(false);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('click', handleReset, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('click', handleReset);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [cursorX, cursorY, prefersReducedMotion]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[100] pointer-events-none flex items-center justify-center rounded-full mix-blend-difference"
      style={{
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: active ? (label ? 76 : 44) : 12,
        height: active ? (label ? 76 : 44) : 12,
        opacity: visible ? 1 : 0,
        backgroundColor: active && !label ? 'transparent' : '#F5F5F0',
        border: active && !label ? '1px solid #F5F5F0' : '1px solid transparent',
      }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
    >
      {label && (
        <span className="font-mono text-[9px] font-medium tracking-[0.18em] text-obsidian uppercase select-none">
          {label}
        </span>
      )}
    </motion.div>
  );
}
