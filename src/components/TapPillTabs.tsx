import { motion, useReducedMotion } from 'motion/react';

export interface PillOption<T extends string> {
  value: T;
  label: string;
}

interface TapPillTabsProps<T extends string> {
  options: Array<PillOption<T>>;
  value: T;
  onChange: (next: T) => void;
  layoutId: string;
  ariaLabel: string;
  size?: 'sm' | 'md';
  className?: string;
}

export function TapPillTabs<T extends string>({
  options,
  value,
  onChange,
  layoutId,
  ariaLabel,
  size = 'md',
  className = '',
}: TapPillTabsProps<T>) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`inline-flex items-center gap-1 rounded-full border border-border-hair bg-surface-elevated/90 p-1 backdrop-blur-md ${className}`}
    >
      {options.map((opt) => {
        const isActive = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(opt.value)}
            className={`relative z-10 inline-flex cursor-pointer items-center justify-center rounded-full whitespace-nowrap shrink-0 font-semibold transition-colors duration-200 ${
              size === 'sm'
                ? 'min-h-[36px] px-3.5 text-xs'
                : 'min-h-[44px] px-5 text-sm'
            } ${
              isActive
                ? 'text-primary-foreground'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={
                  prefersReduced
                    ? { duration: 0.15 }
                    : { type: 'spring', stiffness: 420, damping: 32, mass: 0.7 }
                }
                className="absolute inset-0 -z-10 rounded-full bg-primary shadow-sm"
              />
            )}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
