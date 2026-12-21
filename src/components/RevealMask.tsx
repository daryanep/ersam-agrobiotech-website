import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import { useIsMobile } from '../hooks/useIsMobile';

interface RevealMaskProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left';
}

export function RevealMask({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: RevealMaskProps) {
  const prefersReduced = useReducedMotion();
  const isMobile = useIsMobile();

  if (prefersReduced || isMobile) {
    return (
      <motion.div
        className={`transform-gpu ${className}`}
        initial={
          prefersReduced
            ? { opacity: 0 }
            : direction === 'up'
            ? { opacity: 0, y: 14 }
            : { opacity: 0, x: -12 }
        }
        whileInView={{ opacity: 1, y: 0, x: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{
          duration: prefersReduced ? 0.2 : 0.34,
          delay: Math.min(delay, 0.12),
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={
        direction === 'up'
          ? {
              opacity: 0,
              clipPath: 'inset(0% 0% 18% 0%)',
              y: 22,
            }
          : {
              opacity: 0,
              clipPath: 'inset(0% 16% 0% 0%)',
              x: -18,
            }
      }
      whileInView={{
        opacity: 1,
        clipPath: 'inset(0% 0% 0% 0%)',
        y: 0,
        x: 0,
      }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.56,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
