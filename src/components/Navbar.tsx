import { Moon, Sun } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import type { Theme } from '../hooks/useTheme';
import { useLanguage } from '../i18n/LanguageContext';
import type { Locale } from '../i18n/types';
import { ErsamLogo } from './ErsamLogo';
import { TapPillTabs } from './TapPillTabs';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: (event?: MouseEvent<HTMLElement>) => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const { locale, setLocale, t } = useLanguage();
  const { pathname } = useLocation();
  const prefersReduced = useReducedMotion();

  const navItems = [
    { path: '/', label: t.nav.home },
    { path: '/profil', label: t.nav.profile },
    { path: '/produk', label: t.nav.products },
    { path: '/pelatihan', label: t.nav.training },
    { path: '/kontak', label: t.nav.contact },
  ];

  const langOptions: Array<{ value: Locale; label: string }> = [
    { value: 'id', label: 'ID' },
    { value: 'en', label: 'EN' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border-hair/80 glass-surface">
      <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-4 px-4 sm:h-[76px] sm:gap-8 sm:px-8">
        {/* Logo */}
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center rounded-xl focus-visible:outline-offset-4 whitespace-nowrap shrink-0"
          aria-label={t.common.brandName}
        >
          <span className="hidden sm:inline-flex">
            <ErsamLogo />
          </span>
          <span className="inline-flex sm:hidden">
            <ErsamLogo compact />
          </span>
        </Link>

        {/* Desktop nav */}
        <nav
          aria-label={t.nav.ariaLabel}
          className="hidden items-center gap-1 rounded-full border border-border-hair bg-surface-elevated/80 p-1 md:flex"
        >
          {navItems.map((item) => {
            const isActive =
              item.path === '/'
                ? pathname === '/'
                : pathname.startsWith(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                aria-current={isActive ? 'page' : undefined}
                className={`relative z-10 inline-flex min-h-[40px] items-center justify-center rounded-full px-4 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-primary-foreground'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="desktop-nav-active-pill"
                    transition={
                      prefersReduced
                        ? { duration: 0.15 }
                        : { type: 'spring', stiffness: 420, damping: 32, mass: 0.7 }
                    }
                    className="absolute inset-0 -z-10 rounded-full bg-primary shadow-sm"
                  />
                )}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Language & theme */}
        <div className="flex items-center gap-2 shrink-0 sm:gap-2.5">
          <TapPillTabs<Locale>
            options={langOptions}
            value={locale}
            onChange={setLocale}
            layoutId="lang-toggle-pill"
            ariaLabel={t.common.switchLanguage}
            size="sm"
          />

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? t.common.switchToLight : t.common.switchToDark
            }
            title={
              theme === 'dark' ? t.common.switchToLight : t.common.switchToDark
            }
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border-hair bg-surface text-ink transition-colors hover:border-border-strong hover:bg-surface-elevated shrink-0"
          >
            {theme === 'dark' ? (
              <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
            ) : (
              <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
