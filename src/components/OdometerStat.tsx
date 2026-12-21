import NumberFlow from '@number-flow/react';
import { useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { useIsMobile } from '../hooks/useIsMobile';
import { useLanguage } from '../i18n/LanguageContext';
import { formatCurrencyValue } from '../lib/format';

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
  const isMobile = useIsMobile();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (prefersReduced) {
      setDisplayValue(value);
      return;
    }
    if (!inView) return;

    if (isMobile) {
      // Lightweight rAF count-up for smooth mobile frame rate
      let rafId = 0;
      const start = performance.now();
      const duration = 680;
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(Math.round(value * eased));
        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };
      rafId = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(rafId);
    }

    const id = window.setTimeout(() => setDisplayValue(value), 60);
    return () => window.clearTimeout(id);
  }, [inView, isMobile, prefersReduced, value]);

  return (
    <div
      ref={ref}
      className={`spotlight-card rounded-[var(--radius-card)] border border-border-hair bg-surface p-6 md:p-7 transition-colors duration-200 ${className}`}
    >
      <div className="relative z-10">
        <div className="font-display text-4xl font-bold tracking-tight text-ink tabular-nums md:text-[2.75rem]">
          {isMobile ? (
            <span>
              {formatCurrencyValue(displayValue, locale)}
              {suffix}
            </span>
          ) : (
            <NumberFlow
              isolate
              value={displayValue}
              locales={locale === 'id' ? 'id-ID' : 'en-US'}
              format={{ useGrouping: true }}
              transformTiming={{
                duration: prefersReduced ? 0 : 750,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              spinTiming={{
                duration: prefersReduced ? 0 : 750,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              suffix={suffix}
            />
          )}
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
  animate?: boolean;
}

export function OdometerPrice({
  value,
  className = '',
  animate = true,
}: OdometerPriceProps) {
  const { locale, t } = useLanguage();
  const isMobile = useIsMobile();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const prefersReduced = useReducedMotion();
  const shouldSpin = animate && !prefersReduced && !isMobile;
  const [displayValue, setDisplayValue] = useState(shouldSpin ? 0 : value);

  useEffect(() => {
    if (!shouldSpin) {
      setDisplayValue(value);
      return;
    }
    if (inView) {
      const id = window.setTimeout(() => setDisplayValue(value), 40);
      return () => window.clearTimeout(id);
    }
  }, [inView, shouldSpin, value]);

  return (
    <span ref={ref} className={`inline-flex items-baseline gap-1 tabular-nums ${className}`}>
      <span className="text-xs font-medium text-ink-subtle">
        {t.common.currencyPrefix}
      </span>
      {shouldSpin ? (
        <NumberFlow
          isolate
          value={displayValue}
          locales={locale === 'id' ? 'id-ID' : 'en-US'}
          format={{ useGrouping: true }}
          transformTiming={{
            duration: 650,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          spinTiming={{
            duration: 650,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />
      ) : (
        <span>{formatCurrencyValue(value, locale)}</span>
      )}
    </span>
  );
}
