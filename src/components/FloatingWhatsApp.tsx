import { motion, useReducedMotion } from 'motion/react';
import { useLocation } from 'react-router-dom';
import { buildWhatsAppUrl } from '../config/site';
import { useLanguage } from '../i18n/LanguageContext';
import { FaWhatsapp } from './BrandIcons';

export function FloatingWhatsApp() {
  const { pathname } = useLocation();
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();

  const message =
    pathname === '/profil'
      ? t.whatsapp.contextMessages.profile
      : pathname === '/produk'
      ? t.whatsapp.contextMessages.products
      : pathname === '/pelatihan'
      ? t.whatsapp.contextMessages.training
      : pathname === '/kontak'
      ? t.whatsapp.contextMessages.contact
      : t.whatsapp.contextMessages.home;

  const url = buildWhatsAppUrl(message);

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsapp.floatingAria}
      initial={prefersReduced ? false : { opacity: 0, scale: 0.85, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      whileHover={prefersReduced ? undefined : { scale: 1.05, y: -2 }}
      whileTap={prefersReduced ? undefined : { scale: 0.96 }}
      className="fixed bottom-24 right-4 z-40 inline-flex min-h-[52px] min-w-[52px] items-center justify-center gap-2.5 rounded-full bg-[#128c4a] px-4 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(18,140,74,0.65)] transition-colors hover:bg-[#0f743d] md:bottom-6 md:right-6 md:px-5"
    >
      <FaWhatsapp className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">{t.whatsapp.floatingLabel}</span>
    </motion.a>
  );
}
