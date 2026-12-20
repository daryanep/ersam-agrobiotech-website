import type { Locale } from '../i18n/types';

export function formatCurrencyValue(value: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === 'id' ? 'id-ID' : 'en-US').format(value);
}
