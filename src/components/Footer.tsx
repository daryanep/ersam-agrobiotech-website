import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/site';
import { useLanguage } from '../i18n/LanguageContext';
import { FaFacebookF, FaInstagram, FaYoutube } from './BrandIcons';
import { ErsamLogo } from './ErsamLogo';

export function Footer() {
  const { t } = useLanguage();

  const navLinks = [
    { path: '/', label: t.nav.home },
    { path: '/profil', label: t.nav.profile },
    { path: '/produk', label: t.nav.products },
    { path: '/pelatihan', label: t.nav.training },
    { path: '/kontak', label: t.nav.contact },
  ];

  const socialLinks = [
    { name: 'Instagram', href: SITE_CONFIG.social.instagram, Icon: FaInstagram },
    { name: 'Facebook', href: SITE_CONFIG.social.facebook, Icon: FaFacebookF },
    { name: 'YouTube', href: SITE_CONFIG.social.youtube, Icon: FaYoutube },
  ];

  return (
    <footer className="border-t border-border-hair bg-surface pb-28 pt-14 md:pb-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center">
              <ErsamLogo />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
              {t.common.tagline}.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold text-ink">
              {t.common.quickLinks}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="inline-flex min-h-[36px] items-center text-sm text-ink-muted transition-colors hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold text-ink">
              {t.common.contactInfo}
            </h3>
            <div className="mt-4 space-y-2 text-sm text-ink-muted">
              <p className="tabular-nums">{SITE_CONFIG.phoneDisplay}</p>
              <p>{SITE_CONFIG.email}</p>
            </div>

            <h3 className="mt-6 font-display text-sm font-bold text-ink">
              {t.common.connectWithUs}
            </h3>
            <div className="mt-3 flex items-center gap-2.5">
              {socialLinks.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-hair bg-surface-elevated text-ink transition-colors hover:border-border-strong hover:bg-primary hover:text-primary-foreground"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border-hair pt-6 text-xs text-ink-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>{t.common.copyright}</p>
          <p className="font-medium">{t.common.demoNotice}</p>
        </div>
      </div>
    </footer>
  );
}
