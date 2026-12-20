import { ArrowRight, Check, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useRef } from 'react';
import { IMAGE_URLS } from '../config/images';
import { buildWhatsAppUrl } from '../config/site';
import type { TrainingItem } from '../data/catalog';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { useLanguage } from '../i18n/LanguageContext';
import { FaWhatsapp } from './BrandIcons';
import { SmartImage } from './SmartImage';

interface TrainingCardPreviewProps {
  training: TrainingItem;
  isActive?: boolean;
  onSelect: () => void;
}

export function TrainingCardPreview({
  training,
  isActive = true,
  onSelect,
}: TrainingCardPreviewProps) {
  const { locale, t } = useLanguage();

  return (
    <motion.article
      layoutId={`training-card-${training.id}`}
      className={`spotlight-card flex h-full flex-col overflow-hidden rounded-[var(--radius-panel)] border bg-surface transition-shadow duration-300 ${
        isActive
          ? 'border-border-strong shadow-[var(--ersam-shadow-soft)]'
          : 'border-border-hair shadow-[var(--ersam-shadow-card)]'
      }`}
    >
      <motion.div
        layoutId={`training-image-${training.id}`}
        className="relative h-52 w-full shrink-0 overflow-hidden sm:h-56"
      >
        <SmartImage
          src={IMAGE_URLS[training.imageKey]}
          alt={training.title[locale]}
          containerClassName="h-full w-full"
          fallbackLabel={training.title[locale]}
        />
      </motion.div>

      <div className="relative z-10 flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-xs text-ink-subtle">
          <span>{training.duration[locale]}</span>
          <span aria-hidden="true">·</span>
          <span>{training.level[locale]}</span>
        </div>

        <motion.h3
          layoutId={`training-title-${training.id}`}
          className="mt-2 font-display text-xl font-bold leading-snug tracking-tight text-ink line-clamp-2"
        >
          {training.title[locale]}
        </motion.h3>

        <p className="mt-2 text-sm leading-relaxed text-ink-muted line-clamp-2">
          {training.shortDesc[locale]}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-border-hair pt-4">
          <span className="text-xs text-ink-subtle truncate">
            {training.capacity[locale]}
          </span>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect();
            }}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-primary-soft px-4 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground whitespace-nowrap shrink-0 dark:text-accent"
          >
            <span>{t.common.viewDetails}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

interface TrainingExpandedOverlayProps {
  training: TrainingItem;
  onClose: () => void;
}

export function TrainingExpandedOverlay({
  training,
  onClose,
}: TrainingExpandedOverlayProps) {
  const { locale, t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);

  useFocusTrap(true, panelRef, onClose);

  const waUrl = buildWhatsAppUrl(
    `${t.whatsapp.contextMessages.trainingDetailPrefix} ${training.title[locale]}`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`training-expanded-title-${training.id}`}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: prefersReduced ? 0.12 : 0.24 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#05110d]/70 backdrop-blur-md"
      />

      <motion.div
        ref={panelRef}
        tabIndex={-1}
        layoutId={`training-card-${training.id}`}
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0.08, bottom: 0.35 }}
        onDragEnd={(_e, info) => {
          if (info.offset.y > 110 || info.velocity.y > 420) {
            onClose();
          }
        }}
        data-lenis-prevent
        className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[2rem] border border-border-strong bg-surface shadow-2xl sm:rounded-[2rem]"
      >
        <div className="flex justify-center pt-2.5 sm:hidden">
          <span className="h-1.5 w-12 rounded-full bg-border-strong" />
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={t.common.close}
          className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border-hair bg-surface/90 text-ink backdrop-blur-md transition-colors hover:bg-surface-elevated"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="overflow-y-auto overscroll-contain">
          <motion.div
            layoutId={`training-image-${training.id}`}
            className="relative h-52 w-full sm:h-64"
          >
            <SmartImage
              src={IMAGE_URLS[training.imageKey]}
              alt={training.title[locale]}
              containerClassName="h-full w-full"
              loading="eager"
              fallbackLabel={training.title[locale]}
            />
          </motion.div>

          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-ink-subtle">
              <span>{training.duration[locale]}</span>
              <span aria-hidden="true">·</span>
              <span>{training.level[locale]}</span>
              <span aria-hidden="true">·</span>
              <span>{training.capacity[locale]}</span>
            </div>

            <motion.h3
              id={`training-expanded-title-${training.id}`}
              layoutId={`training-title-${training.id}`}
              className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            >
              {training.title[locale]}
            </motion.h3>

            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              {training.fullDesc[locale]}
            </p>

            <div className="mt-6">
              <h4 className="text-sm font-semibold text-ink">
                {t.training.syllabusLabel}
              </h4>
              <ul className="mt-3 space-y-2.5">
                {training.syllabus[locale].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-ink-muted">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex justify-end border-t border-border-hair pt-6">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover sm:w-auto whitespace-nowrap"
              >
                <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                <span>{t.training.registerCta}</span>
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
