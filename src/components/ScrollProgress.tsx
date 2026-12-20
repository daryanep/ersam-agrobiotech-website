import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';

export function ScrollProgress() {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothScale = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-label={t.common.scrollProgressLabel}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      style={{ scaleX: smoothScale }}
      className="fixed left-0 right-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#143f31] via-[#4d7c0f] to-[#a3e635] dark:from-[#2e7d5e] dark:to-[#a3e635]"
    />
  );
}
