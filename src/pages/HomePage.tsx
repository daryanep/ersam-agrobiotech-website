import { ArrowRight } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaWhatsapp } from '../components/BrandIcons';
import { CarouselDepth } from '../components/CarouselDepth';
import { LetterPortal } from '../components/LetterPortal';
import { MagneticButton } from '../components/MagneticButton';
import { OdometerStat } from '../components/OdometerStat';
import { PartnerMarquee } from '../components/PartnerMarquee';
import {
  ProductCardPreview,
  ProductExpandedOverlay,
} from '../components/ProductCardContent';
import { RevealMask } from '../components/RevealMask';
import { SmartImage } from '../components/SmartImage';
import { SpotlightCard } from '../components/SpotlightCard';
import { IMAGE_URLS } from '../config/images';
import { buildWhatsAppUrl } from '../config/site';
import { PRODUCTS_DATA, STATS_DATA, type ProductItem } from '../data/catalog';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useLanguage } from '../i18n/LanguageContext';

export default function HomePage() {
  const { locale, t } = useLanguage();
  const prefersReduced = useReducedMotion();
  useDocumentMeta(t.meta.pages.home.title, t.meta.pages.home.description);

  const [hoveredService, setHoveredService] = useState<number | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const featuredProducts = PRODUCTS_DATA.filter((p) => p.featured);

  const heroMediaRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroMediaRef,
    offset: ['start end', 'end start'],
  });
  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [-20, 28]
  );

  const waUrl = buildWhatsAppUrl(t.whatsapp.contextMessages.home);

  return (
    <div className="relative">
      {/* HERO */}
      <section className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:pb-24 lg:pt-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-accent-text">
              {t.home.heroKicker}
            </p>

            <LetterPortal
              text={t.home.heroHeadline}
              as="h1"
              fullIntro
              className="mt-4 font-display text-[clamp(2.35rem,4.4vw,3.85rem)] font-bold leading-[1.06] tracking-tight text-ink"
            />

            <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-ink-muted sm:text-lg">
              {t.home.heroSubheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <MagneticButton
                to="/produk"
                className="bg-primary text-primary-foreground shadow-[var(--ersam-shadow-soft)] hover:bg-primary-hover"
              >
                <span>{t.home.heroPrimaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>

              <Link
                to="/pelatihan"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-border-strong bg-surface px-6 text-sm font-semibold text-ink whitespace-nowrap shrink-0 transition-colors hover:bg-surface-elevated"
              >
                {t.home.heroSecondaryCta}
              </Link>
            </div>
          </div>

          <div
            ref={heroMediaRef}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-[2rem] border border-border-hair bg-surface shadow-[var(--ersam-shadow-soft)] sm:min-h-[380px] lg:min-h-[440px]">
              <motion.div
                style={{ y: parallaxY }}
                className="h-[116%] w-full -mt-[8%]"
              >
                <SmartImage
                  src={IMAGE_URLS.heroLab}
                  alt={t.home.heroVisualCaption}
                  loading="eager"
                  containerClassName="h-full w-full"
                  fallbackLabel={t.home.heroVisualCaption}
                />
              </motion.div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06140f]/85 via-[#06140f]/35 to-transparent p-6 sm:p-7">
                <p className="font-display text-base font-semibold text-white">
                  {t.home.heroVisualCaption}
                </p>
                <p className="mt-1 text-xs text-white/80">
                  {t.home.heroVisualMeta}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS ODOMETER */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
        <RevealMask>
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t.home.statsTitle}
            </h2>
            <p className="mt-2.5 text-base text-ink-muted">
              {t.home.statsSubtitle}
            </p>
          </div>
        </RevealMask>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STATS_DATA.map((stat, idx) => (
            <RevealMask key={stat.id} delay={idx * 0.06}>
              <OdometerStat
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label[locale]}
                context={stat.context[locale]}
                className="h-full"
              />
            </RevealMask>
          ))}
        </div>
      </section>

      {/* SERVICES SUMMARY (Stage the focus) */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <RevealMask>
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t.home.servicesTitle}
            </h2>
            <p className="mt-2.5 text-base text-ink-muted">
              {t.home.servicesSubtitle}
            </p>
          </div>
        </RevealMask>

        <div
          className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2"
          onMouseLeave={() => setHoveredService(null)}
        >
          {t.home.services.map((service, idx) => {
            const isDimmed = hoveredService !== null && hoveredService !== idx;
            return (
              <RevealMask key={service.index} delay={idx * 0.05}>
                <Link
                  to={service.href}
                  onMouseEnter={() => setHoveredService(idx)}
                  onFocus={() => setHoveredService(idx)}
                  onBlur={() => setHoveredService(null)}
                  className={`block h-full transition-all duration-300 ${
                    isDimmed ? 'opacity-45 scale-[0.985]' : 'opacity-100 scale-100'
                  }`}
                >
                  <SpotlightCard className="flex h-full flex-col p-7 transition-colors hover:border-border-strong">
                    <span className="font-display text-sm font-semibold text-accent-text tabular-nums">
                      {service.index}.
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
                      {service.description}
                    </p>
                    <div className="mt-auto flex items-center justify-between gap-4 border-t border-border-hair pt-5 text-sm">
                      <span className="text-ink-subtle">{service.outcome}</span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-ink"
                        aria-hidden="true"
                      />
                    </div>
                  </SpotlightCard>
                </Link>
              </RevealMask>
            );
          })}
        </div>
      </section>

      {/* FEATURED PRODUCTS CAROUSEL DEPTH */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <RevealMask>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  {t.home.featuredTitle}
                </h2>
                <p className="mt-2.5 text-base text-ink-muted">
                  {t.home.featuredSubtitle}
                </p>
              </div>
              <Link
                to="/produk"
                className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-full border border-border-strong bg-surface px-5 text-sm font-semibold text-ink whitespace-nowrap shrink-0 transition-colors hover:bg-surface-elevated sm:self-auto"
              >
                <span>{t.home.featuredCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </RevealMask>
        </div>

        <div className="mt-6">
          <CarouselDepth
            items={featuredProducts}
            ariaLabel={t.home.featuredTitle}
            initialIndex={1}
            renderItem={(product, isActive) => (
              <ProductCardPreview
                product={product}
                layoutIdPrefix="home-featured"
                isActive={isActive}
                onSelect={() => setSelectedProduct(product)}
              />
            )}
          />
        </div>
      </section>

      {/* PARTNERS MARQUEE */}
      <PartnerMarquee />

      {/* CLOSING CTA */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
        <RevealMask>
          <div className="overflow-hidden rounded-[2.25rem] border border-border-hair bg-[#143f31] p-8 text-[#f4faf6] shadow-[var(--ersam-shadow-soft)] sm:p-12 lg:p-16 dark:bg-[#0f2b21] dark:border-border-strong">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {t.home.ctaTitle}
                </h2>
                <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-white/80">
                  {t.home.ctaBody}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <MagneticButton
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#a3e635] text-[#071912] hover:bg-[#bef264]"
                >
                  <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                  <span>{t.home.ctaButton}</span>
                </MagneticButton>
                <Link
                  to="/pelatihan"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/25 px-6 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-white/10"
                >
                  {t.home.ctaSecondary}
                </Link>
              </div>
            </div>
          </div>
        </RevealMask>
      </section>

      <AnimatePresence>
        {selectedProduct && (
          <ProductExpandedOverlay
            product={selectedProduct}
            layoutIdPrefix="home-featured"
            onClose={() => setSelectedProduct(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
