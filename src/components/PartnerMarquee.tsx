import { FlaskConical, Leaf, Microscope, Sprout, Waves, Award } from 'lucide-react';
import { PARTNERS_MARQUEE } from '../data/catalog';
import { useLanguage } from '../i18n/LanguageContext';

const PARTNER_ICONS = [FlaskConical, Waves, Sprout, Microscope, Leaf, Award];

export function PartnerMarquee() {
  const { locale, t } = useLanguage();
  const loopItems = [...PARTNERS_MARQUEE, ...PARTNERS_MARQUEE];

  return (
    <section
      aria-label={t.home.partnersTitle}
      className="border-y border-border-hair bg-surface-elevated/55 py-12"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-1 text-center">
          <h2 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
            {t.home.partnersTitle}
          </h2>
          <p className="text-sm text-ink-muted">{t.home.partnersSubtitle}</p>
        </div>
      </div>

      <div className="marquee-wrapper relative mt-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-canvas to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-canvas to-transparent sm:w-28"
        />

        <div className="animate-marquee items-center gap-4 px-4">
          {loopItems.map((partner, idx) => {
            const Icon = PARTNER_ICONS[idx % PARTNER_ICONS.length];
            const isDuplicate = idx >= PARTNERS_MARQUEE.length;
            return (
              <div
                key={`${partner.id}-${idx}`}
                aria-hidden={isDuplicate}
                className="flex min-w-[230px] items-center gap-3 rounded-2xl border border-border-hair bg-surface px-5 py-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary dark:text-accent">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold text-ink">
                    {partner.name}
                  </p>
                  <p className="truncate text-xs text-ink-subtle">
                    {partner.sector[locale]}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
