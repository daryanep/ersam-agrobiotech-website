import { ArrowRight, Check } from 'lucide-react';
import { useState } from 'react';
import { LetterPortal } from '../components/LetterPortal';
import { MagneticButton } from '../components/MagneticButton';
import { RevealMask } from '../components/RevealMask';
import { SmartImage } from '../components/SmartImage';
import { SpotlightCard } from '../components/SpotlightCard';
import { IMAGE_URLS } from '../config/images';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useLanguage } from '../i18n/LanguageContext';

export default function ProfilePage() {
  const { t } = useLanguage();
  useDocumentMeta(t.meta.pages.profile.title, t.meta.pages.profile.description);
  const [hoveredValue, setHoveredValue] = useState<number | null>(null);

  return (
    <div className="mx-auto max-w-6xl px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:pb-24">
      {/* Header */}
      <section className="max-w-3xl">
        <p className="text-sm font-medium text-accent-text">
          {t.profile.heroKicker}
        </p>
        <LetterPortal
          text={t.profile.heroTitle}
          as="h1"
          className="mt-3 font-display text-[clamp(2.25rem,4.2vw,3.6rem)] font-bold leading-[1.08] tracking-tight text-ink"
        />
        <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ink-muted sm:text-lg">
          {t.profile.heroSubtitle}
        </p>
      </section>

      {/* Story + Visual */}
      <section className="mt-14 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
        <RevealMask className="lg:col-span-6">
          <div className="flex h-full flex-col justify-center">
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              {t.profile.storyTitle}
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-muted">
              {t.profile.storyParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </RevealMask>

        <RevealMask className="lg:col-span-6" delay={0.08}>
          <figure className="flex h-full flex-col overflow-hidden rounded-[2rem] border border-border-hair bg-surface">
            <div className="min-h-[280px] flex-1">
              <SmartImage
                src={IMAGE_URLS.profileStory}
                alt={t.profile.storyCaption}
                containerClassName="h-full w-full"
                fallbackLabel={t.profile.storyCaption}
              />
            </div>
            <figcaption className="border-t border-border-hair px-6 py-4 text-xs text-ink-subtle">
              {t.profile.storyCaption}
            </figcaption>
          </figure>
        </RevealMask>
      </section>

      {/* Vision & Mission */}
      <section className="mt-20 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <RevealMask className="lg:col-span-5">
          <SpotlightCard className="flex h-full flex-col justify-between p-8">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
                {t.profile.visionTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                {t.profile.visionBody}
              </p>
            </div>
            <div className="mt-8 overflow-hidden rounded-2xl">
              <SmartImage
                src={IMAGE_URLS.profileLabWide}
                alt={t.profile.visionTitle}
                containerClassName="h-44 w-full"
                fallbackLabel={t.common.brandName}
              />
            </div>
          </SpotlightCard>
        </RevealMask>

        <RevealMask className="lg:col-span-7" delay={0.06}>
          <SpotlightCard className="h-full p-8">
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
              {t.profile.missionTitle}
            </h2>
            <ul className="mt-6 space-y-4">
              {t.profile.missionItems.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3.5 border-b border-border-hair pb-4 last:border-b-0 last:pb-0"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary dark:text-accent">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-base leading-relaxed text-ink-muted">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </RevealMask>
      </section>

      {/* Bento Grid Values (Stage the focus) */}
      <section className="mt-20">
        <RevealMask>
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t.profile.valuesTitle}
            </h2>
            <p className="mt-2.5 text-base text-ink-muted">
              {t.profile.valuesSubtitle}
            </p>
          </div>
        </RevealMask>

        <div
          className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3"
          onMouseLeave={() => setHoveredValue(null)}
        >
          {t.profile.values.map((val, idx) => {
            const isDimmed = hoveredValue !== null && hoveredValue !== idx;
            return (
              <RevealMask
                key={val.index}
                delay={idx * 0.05}
                className={val.span === 'wide' ? 'md:col-span-2' : 'md:col-span-1'}
              >
                <div
                  tabIndex={0}
                  onMouseEnter={() => setHoveredValue(idx)}
                  onFocus={() => setHoveredValue(idx)}
                  onBlur={() => setHoveredValue(null)}
                  className={`h-full transition-all duration-300 ${
                    isDimmed ? 'opacity-45 scale-[0.985]' : 'opacity-100 scale-100'
                  }`}
                >
                  <SpotlightCard className="flex h-full flex-col justify-between p-7">
                    <span className="font-display text-sm font-semibold text-accent-text tabular-nums">
                      {val.index}.
                    </span>
                    <div className="mt-6">
                      <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
                        {val.title}
                      </h3>
                      <p className="mt-2.5 max-w-[58ch] text-sm leading-relaxed text-ink-muted sm:text-base">
                        {val.description}
                      </p>
                    </div>
                  </SpotlightCard>
                </div>
              </RevealMask>
            );
          })}
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="mt-20">
        <RevealMask>
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t.profile.timelineTitle}
            </h2>
            <p className="mt-2.5 text-base text-ink-muted">
              {t.profile.timelineSubtitle}
            </p>
          </div>
        </RevealMask>

        <ol className="mt-10 divide-y divide-border-hair border-y border-border-hair">
          {t.profile.timeline.map((step, idx) => (
            <RevealMask key={step.year} delay={idx * 0.05} direction="left">
              <li className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-8">
                <span className="font-display text-3xl font-bold tracking-tight text-accent-text tabular-nums sm:col-span-3">
                  {step.year}
                </span>
                <div className="sm:col-span-9">
                  <h3 className="font-display text-xl font-bold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 max-w-[65ch] text-sm leading-relaxed text-ink-muted sm:text-base">
                    {step.description}
                  </p>
                </div>
              </li>
            </RevealMask>
          ))}
        </ol>
      </section>

      {/* Bottom CTA */}
      <section className="mt-20 flex flex-col items-start justify-between gap-6 rounded-[2rem] border border-border-hair bg-surface p-8 sm:flex-row sm:items-center sm:p-10">
        <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          {t.profile.ctaTitle}
        </h2>
        <MagneticButton
          to="/kontak"
          className="bg-primary text-primary-foreground hover:bg-primary-hover"
        >
          <span>{t.profile.ctaButton}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </MagneticButton>
      </section>
    </div>
  );
}
