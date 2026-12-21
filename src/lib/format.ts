import type { Locale } from '@/types';
import { toPublic } from '@/config/slugs';

/** Replace {key} placeholders in a translated string. */
export function fmt(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => (k in vars ? String(vars[k]) : `{${k}}`));
}

/** Format a number with locale grouping, always using Latin digits. */
export function formatNumber(n: number, locale: Locale): string {
  const tag = locale === 'ar' ? 'ar-MA-u-nu-latn' : locale;
  return new Intl.NumberFormat(tag).format(n);
}

/** Public URL path for an internal route, with the localized keyword slug. */
export function localePath(locale: Locale, path = ''): string {
  const pub = toPublic(locale, path);
  return pub ? `/${locale}/${pub}` : `/${locale}`;
}
