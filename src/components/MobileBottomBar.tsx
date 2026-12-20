import {
  Building2,
  GraduationCap,
  Home,
  Phone,
  Sprout,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';

export function MobileBottomBar() {
  const { pathname } = useLocation();
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();

  const items = [
    { path: '/', label: t.nav.home, Icon: Home },
    { path: '/profil', label: t.nav.profile, Icon: Building2 },
    { path: '/produk', label: t.nav.products, Icon: Sprout },
    { path: '/pelatihan', label: t.nav.training, Icon: GraduationCap },
    { path: '/kontak', label: t.nav.contact, Icon: Phone },
  ];

  return (
    <nav
      aria-label={t.nav.mobileAriaLabel}
      className="fixed bottom-3 left-3 right-3 z-40 mx-auto max-w-md md:hidden"
    >
      <div className="glass-surface flex items-center justify-between gap-1 rounded-full border border-border-strong/70 p-1.5 shadow-[0_18px_36px_-14px_rgba(7,19,15,0.42)]">
        {items.map(({ path, label, Icon }) => {
          const isActive =
            path === '/' ? pathname === '/' : pathname.startsWith(path);
          return (
            <Link
              key={path}
              to={path}
              aria-current={isActive ? 'page' : undefined}
              className={`relative z-10 flex min-h-[48px] flex-1 flex-col items-center justify-center gap-0.5 rounded-full px-1 transition-colors ${
                isActive
                  ? 'text-primary-foreground'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="mobile-bottom-nav-pill"
                  transition={
                    prefersReduced
                      ? { duration: 0.15 }
                      : { type: 'spring', stiffness: 420, damping: 32, mass: 0.7 }
                  }
                  className="absolute inset-0 -z-10 rounded-full bg-primary shadow-sm"
                />
              )}
              <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
              <span className="max-w-full truncate text-[10px] font-semibold leading-none">
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
