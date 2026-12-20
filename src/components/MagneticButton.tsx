import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { useRef, type MouseEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface MagneticBaseProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

interface MagneticButtonProps extends MagneticBaseProps {
  href?: string;
  to?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit';
  onClick?: () => void;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  className = '',
  strength = 0.22,
  href,
  to,
  target,
  rel,
  type = 'button',
  onClick,
  ariaLabel,
}: MagneticButtonProps) {
  const prefersReduced = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = wrapperRef.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    rawX.set(Math.max(-10, Math.min(10, dx * strength)));
    rawY.set(Math.max(-8, Math.min(8, dy * strength)));
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const innerClasses = `inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 ${className}`;

  return (
    <motion.div
      ref={wrapperRef}
      style={{ x, y }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="inline-block"
    >
      {to ? (
        <Link to={to} className={innerClasses} aria-label={ariaLabel} onClick={onClick}>
          {children}
        </Link>
      ) : href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          className={innerClasses}
          aria-label={ariaLabel}
          onClick={onClick}
        >
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          className={`${innerClasses} cursor-pointer`}
          aria-label={ariaLabel}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}
