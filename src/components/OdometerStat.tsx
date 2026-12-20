import NumberFlow from '@number-flow/react';
import { useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

interface OdometerStatProps {
  value: number;
  suffix?: string;
  label: string;
  context?: string;
  className?: string;
}

export function OdometerStat({
  value,
  suffix = '',
  label,
  context,
  className = '',
}: OdometerStatProps) {
  const { locale } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (prefersReduced) {
      setDisplayValue(value);
      return;
    }
    if (inView) {
      const id = window.setTimeout(() => setDisplayValue(value), 80);
      return () => window.clearTimeout(id);
    }
  }, [inView, prefersReduced, value]);

  return (
    <div
      ref={ref}
      className={`spotlight-card rounded-[var(--radius-card)] border border-border-hair bg-surface p-6 md:p-7 transition-all duration-300 ${className}`}
    >
      <div className="relative z-10">
        <div className="font-display text-4xl font-bold tracking-tight text-ink tabular-nums md:text-[2.75rem]">
          <NumberFlow
            value={displayValue}
            locales={locale === 'id' ? 'id-ID' : 'en-US'}
            format={{ useGrouping: true }}
            transformTiming={{ duration: prefersReduced ? 0 : 950, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
            spinTiming={{ duration: prefersReduced ? 0 : 950, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
            suffix={suffix}
          />
        </div>
        <p className="mt-2 font-display text-base font-semibold text-ink">
          {label}
        </p>
        {context ? (
          <p className="mt-1 text-sm text-ink-muted leading-relaxed">
            {context}
          </p>
        ) : null}
      </div>
    </div>
  );
}

interface OdometerPriceProps {
  value: number;
  className?: string;
}

export function OdometerPrice({ value, className = '' }: OdometerPriceProps) {
  const { locale, t } = useLanguage();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (prefersReduced) {
      setDisplayValue(value);
      return;
    }
    if (inView) {
      const id = window.setTimeout(() => setDisplayValue(value), 60);
      return () => window.clearTimeout(id);
    }
  }, [inView, prefersReduced, value]);

  return (
    <span ref={ref} className={`inline-flex items-baseline gap-1 tabular-nums ${className}`}>
      <span className="text-xs font-medium text-ink-subtle">
        {t.common.currencyPrefix}
      </span>
      <NumberFlow
        value={displayValue}
        locales={locale === 'id' ? 'id-ID' : 'en-US'}
        format={{ useGrouping: true }}
        transformTiming={{ duration: prefersReduced ? 0 : 750, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
        spinTiming={{ duration: prefersReduced ? 0 : 750, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
      />
    </span>
  );
}
