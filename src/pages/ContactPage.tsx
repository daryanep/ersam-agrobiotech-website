import { ExternalLink, MapPin } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
  ShopeeIcon,
  TokopediaIcon,
} from '../components/BrandIcons';
import { LetterPortal } from '../components/LetterPortal';
import { MagneticButton } from '../components/MagneticButton';
import { RevealMask } from '../components/RevealMask';
import { SpotlightCard } from '../components/SpotlightCard';
import { TapPillTabs } from '../components/TapPillTabs';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/site';
import { LOCATIONS_DATA } from '../data/catalog';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useLanguage } from '../i18n/LanguageContext';

type LocationTab = 'laboratory' | 'nursery';

export default function ContactPage() {
  const { locale, t } = useLanguage();
  const prefersReduced = useReducedMotion();
  useDocumentMeta(t.meta.pages.contact.title, t.meta.pages.contact.description);

  const [activeLoc, setActiveLoc] = useState<LocationTab>('laboratory');

  const locationOptions: Array<{ value: LocationTab; label: string }> = [
    { value: 'laboratory', label: t.contact.locationTabs.laboratory },
    { value: 'nursery', label: t.contact.locationTabs.nursery },
  ];

  const currentLoc = LOCATIONS_DATA[activeLoc];
  const currentConfig = SITE_CONFIG.locations[activeLoc];
  const waUrl = buildWhatsAppUrl(t.whatsapp.contextMessages.contact);

  const socialItems = [
    {
      name: 'Instagram',
      handle: '@ersamagrobiotech.demo',
      href: SITE_CONFIG.social.instagram,
      Icon: FaInstagram,
    },
    {
      name: 'Facebook',
      handle: 'ERSAM Agro-Biotech Demo',
      href: SITE_CONFIG.social.facebook,
      Icon: FaFacebookF,
    },
    {
      name: 'YouTube',
      handle: '@ersamagrobiotechdemo',
      href: SITE_CONFIG.social.youtube,
      Icon: FaYoutube,
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:pb-24">
      <section className="max-w-3xl">
        <p className="text-sm font-medium text-accent-text">
          {t.contact.heroKicker}
        </p>
        <LetterPortal
          text={t.contact.heroTitle}
          as="h1"
          className="mt-3 font-display text-[clamp(2.25rem,4.2vw,3.6rem)] font-bold leading-[1.08] tracking-tight text-ink"
        />
        <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ink-muted sm:text-lg">
          {t.contact.heroSubtitle}
        </p>
      </section>

      {/* Direct WhatsApp + Contact Details + Marketplace */}
      <section className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <RevealMask className="lg:col-span-7">
          <div className="flex h-full flex-col justify-between rounded-[2rem] border border-border-hair bg-[#143f31] p-8 text-[#f4faf6] shadow-[var(--ersam-shadow-soft)] sm:p-10 dark:bg-[#0f2b21] dark:border-border-strong">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {t.contact.directCardTitle}
              </h2>
              <p className="mt-3 max-w-[54ch] text-base leading-relaxed text-white/80">
                {t.contact.directCardBody}
              </p>

              <div className="mt-8">
                <MagneticButton
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#a3e635] text-[#071912] hover:bg-[#bef264]"
                >
                  <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                  <span>{t.contact.whatsappButton}</span>
                </MagneticButton>
              </div>
            </div>

            <dl className="mt-10 grid grid-cols-1 gap-5 border-t border-white/15 pt-6 sm:grid-cols-3">
              <div>
                <dt className="text-xs text-white/65">{t.contact.phoneLabel}</dt>
                <dd className="mt-1 text-sm font-semibold text-white tabular-nums">
                  {SITE_CONFIG.phoneDisplay}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-white/65">{t.contact.emailLabel}</dt>
                <dd className="mt-1 break-all text-sm font-semibold text-white">
                  {SITE_CONFIG.email}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-white/65">{t.contact.hoursLabel}</dt>
                <dd className="mt-1 text-sm font-semibold text-white">
                  {t.contact.hoursValue}
                </dd>
              </div>
            </dl>
          </div>
        </RevealMask>

        <RevealMask className="lg:col-span-5" delay={0.07}>
          <SpotlightCard className="flex h-full flex-col justify-between p-8">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
                {t.contact.marketplaceTitle}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                {t.contact.marketplaceSubtitle}
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href={SITE_CONFIG.marketplace.shopee}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-between gap-3 rounded-2xl bg-[#ee4d2d] px-5 text-sm font-semibold text-white transition-opacity hover:opacity-92"
              >
                <span className="inline-flex items-center gap-2.5">
                  <ShopeeIcon className="h-5 w-5" />
                  <span>{t.common.buyShopee}</span>
                </span>
                <ExternalLink className="h-4 w-4 opacity-85" aria-hidden="true" />
              </a>

              <a
                href={SITE_CONFIG.marketplace.tokopedia}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-between gap-3 rounded-2xl bg-[#00aa5b] px-5 text-sm font-semibold text-white transition-opacity hover:opacity-92"
              >
                <span className="inline-flex items-center gap-2.5">
                  <TokopediaIcon className="h-5 w-5" />
                  <span>{t.common.buyTokopedia}</span>
                </span>
                <ExternalLink className="h-4 w-4 opacity-85" aria-hidden="true" />
              </a>
            </div>
          </SpotlightCard>
        </RevealMask>
      </section>

      {/* Locations Tabs + Lazy Google Maps Embed */}
      <section className="mt-20">
        <RevealMask>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {t.contact.locationsTitle}
              </h2>
              <p className="mt-2.5 text-base text-ink-muted">
                {t.contact.locationsSubtitle}
              </p>
            </div>
            <TapPillTabs<LocationTab>
              options={locationOptions}
              value={activeLoc}
              onChange={setActiveLoc}
              layoutId="location-tab-pill"
              ariaLabel={t.contact.locationsTitle}
            />
          </div>
        </RevealMask>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeLoc}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12"
          >
            <SpotlightCard className="flex flex-col justify-between p-7 lg:col-span-5">
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
                  {currentLoc.name[locale]}
                </h3>

                <dl className="mt-6 space-y-5">
                  <div>
                    <dt className="text-xs text-ink-subtle">
                      {t.contact.addressLabel}
                    </dt>
                    <dd className="mt-1 text-sm font-medium leading-relaxed text-ink">
                      {currentLoc.address[locale]}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs text-ink-subtle">
                      {t.contact.facilitiesLabel}
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-ink-muted">
                      {currentLoc.focus[locale]}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs text-ink-subtle">
                      {t.contact.hoursLabel}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-ink">
                      {currentLoc.hours[locale]}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs text-ink-subtle">
                      {t.contact.coordinatesLabel}
                    </dt>
                    <dd className="mt-1 font-mono text-xs text-ink-muted tabular-nums">
                      {currentLoc.coordinatesLabel}
                    </dd>
                  </div>
                </dl>
              </div>

              <a
                href={currentConfig.externalMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-border-strong bg-surface-elevated px-5 text-sm font-semibold text-ink transition-colors hover:bg-primary hover:text-primary-foreground hover:border-primary"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>{t.common.openInMaps}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </SpotlightCard>

            <div className="min-h-[340px] overflow-hidden rounded-[var(--radius-panel)] border border-border-hair bg-surface-elevated lg:col-span-7">
              <iframe
                title={`${t.contact.mapTitlePrefix} ${currentLoc.name[locale]}`}
                src={currentConfig.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[340px] w-full border-0"
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Social Media Links */}
      <section className="mt-20">
        <RevealMask>
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              {t.contact.socialTitle}
            </h2>
            <p className="mt-2 text-sm text-ink-muted sm:text-base">
              {t.contact.socialSubtitle}
            </p>
          </div>
        </RevealMask>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {socialItems.map(({ name, handle, href, Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[84px] items-center justify-between gap-4 rounded-[var(--radius-card)] border border-border-hair bg-surface p-6 transition-colors hover:border-border-strong hover:bg-surface-elevated"
            >
              <div className="flex min-w-0 items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground dark:text-accent">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-base font-bold text-ink">
                    {name}
                  </p>
                  <p className="truncate text-xs text-ink-subtle">{handle}</p>
                </div>
              </div>
              <ExternalLink
                className="h-4 w-4 shrink-0 text-ink-subtle transition-colors group-hover:text-ink"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
