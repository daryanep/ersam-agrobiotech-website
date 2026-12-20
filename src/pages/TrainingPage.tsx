import { Check, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { FaWhatsapp } from '../components/BrandIcons';
import { CarouselDepth } from '../components/CarouselDepth';
import { LetterPortal } from '../components/LetterPortal';
import { RevealMask } from '../components/RevealMask';
import { SpotlightCard } from '../components/SpotlightCard';
import {
  TrainingCardPreview,
  TrainingExpandedOverlay,
} from '../components/TrainingCardContent';
import { buildWhatsAppUrl } from '../config/site';
import {
  PARTNERSHIP_SCHEMES,
  TRAININGS_DATA,
  type TrainingItem,
} from '../data/catalog';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useLanguage } from '../i18n/LanguageContext';

export default function TrainingPage() {
  const { locale, t } = useLanguage();
  const prefersReduced = useReducedMotion();
  useDocumentMeta(
    t.meta.pages.training.title,
    t.meta.pages.training.description
  );

  const [selectedTraining, setSelectedTraining] = useState<TrainingItem | null>(
    null
  );
  const [hoveredScheme, setHoveredScheme] = useState<string | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  return (
    <div className="pb-20 pt-12 sm:pt-16 lg:pb-24">
      <section className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-sm font-medium text-accent-text">
          {t.training.heroKicker}
        </p>
        <LetterPortal
          text={t.training.heroTitle}
          as="h1"
          className="mt-3 font-display text-[clamp(2.25rem,4.2vw,3.6rem)] font-bold leading-[1.08] tracking-tight text-ink"
        />
        <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ink-muted sm:text-lg">
          {t.training.heroSubtitle}
        </p>
      </section>

      {/* Training Carousel Depth */}
      <section className="mt-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <RevealMask>
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {t.training.programsTitle}
              </h2>
              <p className="mt-2 text-sm text-ink-muted sm:text-base">
                {t.training.programsSubtitle}
              </p>
            </div>
          </RevealMask>
        </div>

        <div className="mt-6">
          <CarouselDepth
            items={TRAININGS_DATA}
            ariaLabel={t.training.programsTitle}
            initialIndex={1}
            renderItem={(item, isActive) => (
              <TrainingCardPreview
                training={item}
                isActive={isActive}
                onSelect={() => setSelectedTraining(item)}
              />
            )}
          />
        </div>
      </section>

      {/* Partnership Schemes (Stage the focus) */}
      <section className="mx-auto mt-20 max-w-6xl px-5 sm:px-8">
        <RevealMask>
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t.training.schemesTitle}
            </h2>
            <p className="mt-2.5 text-base text-ink-muted">
              {t.training.schemesSubtitle}
            </p>
          </div>
        </RevealMask>

        <div
          className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3"
          onMouseLeave={() => setHoveredScheme(null)}
        >
          {PARTNERSHIP_SCHEMES.map((scheme, idx) => {
            const isDimmed =
              hoveredScheme !== null && hoveredScheme !== scheme.id;
            const waUrl = buildWhatsAppUrl(
              `${t.whatsapp.contextMessages.partnershipPrefix} ${scheme.title[locale]}`
            );

            return (
              <RevealMask key={scheme.id} delay={idx * 0.06}>
                <div
                  onMouseEnter={() => setHoveredScheme(scheme.id)}
                  onFocus={() => setHoveredScheme(scheme.id)}
                  onBlur={() => setHoveredScheme(null)}
                  className={`h-full transition-all duration-300 ${
                    isDimmed ? 'opacity-45 scale-[0.985]' : 'opacity-100 scale-100'
                  }`}
                >
                  <SpotlightCard className="flex h-full flex-col p-7">
                    <div className="flex items-center justify-between gap-2 text-xs text-ink-subtle">
                      <span className="font-display font-bold text-accent-text tabular-nums">
                        {scheme.index}.
                      </span>
                      <span>{scheme.audience[locale]}</span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-ink">
                      {scheme.title[locale]}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {scheme.summary[locale]}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-border-hair pt-5">
                      {scheme.deliverables[locale].map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm text-ink-muted"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-7 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-border-strong bg-surface-elevated px-5 text-sm font-semibold text-ink transition-colors hover:bg-primary hover:text-primary-foreground hover:border-primary"
                    >
                      <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                      <span>{t.common.consultWhatsApp}</span>
                    </a>
                  </SpotlightCard>
                </div>
              </RevealMask>
            );
          })}
        </div>
      </section>

      {/* Step-by-Step Collaboration Stepper */}
      <section className="mx-auto mt-20 max-w-6xl px-5 sm:px-8">
        <RevealMask>
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t.training.stepperTitle}
            </h2>
            <p className="mt-2.5 text-base text-ink-muted">
              {t.training.stepperSubtitle}
            </p>
          </div>
        </RevealMask>

        <ol className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.training.steps.map((step, idx) => (
            <RevealMask key={step.number} delay={idx * 0.06}>
              <li className="relative flex h-full flex-col rounded-[var(--radius-card)] border border-border-hair bg-surface p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-primary font-display text-sm font-bold text-primary-foreground tabular-nums">
                  {step.number}
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {step.description}
                </p>
              </li>
            </RevealMask>
          ))}
        </ol>
      </section>

      {/* FAQ (Expand the same element + Stage the focus) */}
      <section className="mx-auto mt-20 max-w-4xl px-5 sm:px-8">
        <RevealMask>
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t.training.faqTitle}
            </h2>
            <p className="mt-2.5 text-base text-ink-muted">
              {t.training.faqSubtitle}
            </p>
          </div>
        </RevealMask>

        <div className="mt-8 space-y-3">
          {t.training.faqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            const isDimmed = openFaqId !== null && !isOpen;

            return (
              <motion.div
                key={faq.id}
                layout
                transition={
                  prefersReduced
                    ? { duration: 0.15 }
                    : { type: 'spring', stiffness: 360, damping: 34 }
                }
                className={`overflow-hidden rounded-[var(--radius-card)] border transition-all duration-300 ${
                  isOpen
                    ? 'border-border-strong bg-surface shadow-[var(--ersam-shadow-card)] opacity-100'
                    : isDimmed
                    ? 'border-border-hair bg-surface/70 opacity-65 hover:opacity-100'
                    : 'border-border-hair bg-surface opacity-100'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left"
                >
                  <span className="font-display text-base font-bold text-ink sm:text-lg">
                    {faq.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.22 }}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-elevated text-ink"
                  >
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${faq.id}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: prefersReduced ? 0.12 : 0.26 }}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-border-hair px-6 pb-6 pt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </section>

      <AnimatePresence>
        {selectedTraining && (
          <TrainingExpandedOverlay
            training={selectedTraining}
            onClose={() => setSelectedTraining(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
