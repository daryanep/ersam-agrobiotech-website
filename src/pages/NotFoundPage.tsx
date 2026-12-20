import { ArrowLeft } from 'lucide-react';
import { LetterPortal } from '../components/LetterPortal';
import { MagneticButton } from '../components/MagneticButton';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useLanguage } from '../i18n/LanguageContext';

export default function NotFoundPage() {
  const { t } = useLanguage();
  useDocumentMeta(
    t.meta.pages.notFound.title,
    t.meta.pages.notFound.description
  );

  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-5 py-28 text-center sm:px-8">
      <p className="font-display text-6xl font-bold tracking-tight text-accent-text tabular-nums sm:text-7xl">
        {t.notFound.code}
      </p>
      <LetterPortal
        text={t.notFound.title}
        as="h1"
        className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
      />
      <p className="mt-3 max-w-[48ch] text-base leading-relaxed text-ink-muted">
        {t.notFound.body}
      </p>
      <div className="mt-8">
        <MagneticButton
          to="/"
          className="bg-primary text-primary-foreground hover:bg-primary-hover"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.common.backHome}</span>
        </MagneticButton>
      </div>
    </section>
  );
}
