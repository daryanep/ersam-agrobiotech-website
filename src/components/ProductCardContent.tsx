import { ArrowRight, ExternalLink, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useRef } from 'react';
import { IMAGE_URLS } from '../config/images';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/site';
import type { ProductItem } from '../data/catalog';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { useLanguage } from '../i18n/LanguageContext';
import { FaWhatsapp, ShopeeIcon, TokopediaIcon } from './BrandIcons';
import { OdometerPrice } from './OdometerStat';
import { SmartImage } from './SmartImage';

interface ProductCardPreviewProps {
  product: ProductItem;
  layoutIdPrefix: string;
  isActive?: boolean;
  onSelect: () => void;
}

export function ProductCardPreview({
  product,
  layoutIdPrefix,
  isActive = true,
  onSelect,
}: ProductCardPreviewProps) {
  const { locale, t } = useLanguage();
  const categoryLabel =
    product.category === 'plant'
      ? t.products.filters.plant
      : t.products.filters.seaweed;

  return (
    <motion.article
      layoutId={`${layoutIdPrefix}-card-${product.id}`}
      className={`spotlight-card group flex h-full flex-col overflow-hidden rounded-[var(--radius-panel)] border bg-surface transition-shadow duration-300 ${
        isActive
          ? 'border-border-strong shadow-[var(--ersam-shadow-soft)]'
          : 'border-border-hair shadow-[var(--ersam-shadow-card)]'
      }`}
    >
      <motion.div
        layoutId={`${layoutIdPrefix}-image-${product.id}`}
        className="relative h-52 w-full shrink-0 overflow-hidden sm:h-56"
      >
        <SmartImage
          src={IMAGE_URLS[product.imageKey]}
          alt={product.name[locale]}
          containerClassName="h-full w-full"
          fallbackLabel={product.name[locale]}
        />
      </motion.div>

      <div className="relative z-10 flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-xs text-ink-subtle">
          <span>{categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="italic">{product.scientificName}</span>
        </div>

        <motion.h3
          layoutId={`${layoutIdPrefix}-title-${product.id}`}
          className="mt-2 font-display text-xl font-bold leading-snug tracking-tight text-ink line-clamp-2"
        >
          {product.name[locale]}
        </motion.h3>

        <p className="mt-2 text-sm leading-relaxed text-ink-muted line-clamp-2">
          {product.shortDesc[locale]}
        </p>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-border-hair pt-4">
          <div>
            <OdometerPrice
              value={product.price}
              animate={isActive}
              className="font-display text-xl font-bold text-ink"
            />
            <p className="text-xs text-ink-subtle">{product.unitLabel[locale]}</p>
          </div>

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

interface ProductExpandedOverlayProps {
  product: ProductItem;
  layoutIdPrefix: string;
  onClose: () => void;
}

export function ProductExpandedOverlay({
  product,
  layoutIdPrefix,
  onClose,
}: ProductExpandedOverlayProps) {
  const { locale, t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);

  useFocusTrap(true, panelRef, onClose);

  const categoryLabel =
    product.category === 'plant'
      ? t.products.filters.plant
      : t.products.filters.seaweed;

  const waUrl = buildWhatsAppUrl(
    `${t.whatsapp.contextMessages.productDetailPrefix} ${product.name[locale]}`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${layoutIdPrefix}-expanded-title-${product.id}`}
    >
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: prefersReduced ? 0.12 : 0.24 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#05110d]/70 backdrop-blur-md"
      />

      {/* Expanded card */}
      <motion.div
        ref={panelRef}
        tabIndex={-1}
        layoutId={`${layoutIdPrefix}-card-${product.id}`}
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0.08, bottom: 0.35 }}
        onDragEnd={(_e, info) => {
          if (info.offset.y > 110 || info.velocity.y > 420) {
            onClose();
          }
        }}
        data-lenis-prevent
        className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-[2rem] border border-border-strong bg-surface shadow-2xl sm:rounded-[2rem]"
      >
        {/* Mobile drag handle */}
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
            layoutId={`${layoutIdPrefix}-image-${product.id}`}
            className="relative h-56 w-full sm:h-72"
          >
            <SmartImage
              src={IMAGE_URLS[product.imageKey]}
              alt={product.name[locale]}
              containerClassName="h-full w-full"
              loading="eager"
              fallbackLabel={product.name[locale]}
            />
          </motion.div>

          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-ink-subtle">
              <span>{categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="italic">{product.scientificName}</span>
              <span aria-hidden="true">·</span>
              <span>{product.origin[locale]}</span>
            </div>

            <motion.h3
              id={`${layoutIdPrefix}-expanded-title-${product.id}`}
              layoutId={`${layoutIdPrefix}-title-${product.id}`}
              className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            >
              {product.name[locale]}
            </motion.h3>

            <p className="mt-3 max-w-[68ch] text-base leading-relaxed text-ink-muted">
              {product.fullDesc[locale]}
            </p>

            {/* Price row */}
            <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4 border-y border-border-hair py-5">
              <div>
                <OdometerPrice
                  value={product.price}
                  className="font-display text-3xl font-bold text-ink"
                />
                <span className="ml-2 text-sm text-ink-subtle">
                  {product.unitLabel[locale]}
                </span>
              </div>
              <p className="text-xs text-ink-subtle">{t.products.priceNote}</p>
            </div>

            {/* Specs */}
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-ink">
                {t.products.specsLabel}
              </h4>
              <dl className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-surface-elevated p-4">
                  <dt className="text-xs text-ink-subtle">{t.products.stageLabel}</dt>
                  <dd className="mt-1 text-sm font-semibold text-ink">
                    {product.stage[locale]}
                  </dd>
                </div>
                <div className="rounded-2xl bg-surface-elevated p-4">
                  <dt className="text-xs text-ink-subtle">{t.products.acclimationLabel}</dt>
                  <dd className="mt-1 text-sm font-semibold text-ink">
                    {product.acclimation[locale]}
                  </dd>
                </div>
                <div className="rounded-2xl bg-surface-elevated p-4">
                  <dt className="text-xs text-ink-subtle">{t.products.minimumOrderLabel}</dt>
                  <dd className="mt-1 text-sm font-semibold text-ink tabular-nums">
                    {product.minimumOrder[locale]}
                  </dd>
                </div>
                <div className="rounded-2xl bg-surface-elevated p-4">
                  <dt className="text-xs text-ink-subtle">{t.products.leadTimeLabel}</dt>
                  <dd className="mt-1 text-sm font-semibold text-ink">
                    {product.leadTime[locale]}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Actions */}
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.marketplace.shopee}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#ee4d2d] px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90 whitespace-nowrap"
              >
                <ShopeeIcon className="h-4 w-4" />
                <span>{t.common.buyShopee}</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
              </a>

              <a
                href={SITE_CONFIG.marketplace.tokopedia}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#00aa5b] px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90 whitespace-nowrap"
              >
                <TokopediaIcon className="h-4 w-4" />
                <span>{t.common.buyTokopedia}</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
              </a>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover sm:w-auto whitespace-nowrap"
              >
                <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                <span>{t.common.consultWhatsApp}</span>
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
