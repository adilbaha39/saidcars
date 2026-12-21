import type { Locale } from '@/types';

export const locales: Locale[] = ['fr', 'en', 'ar', 'es'];
export const defaultLocale: Locale = 'fr';

export const localeNames: Record<Locale, string> = {
  fr: 'Français',
  en: 'English',
  ar: 'العربية',
  es: 'Español',
};

export const localeDir: Record<Locale, 'ltr' | 'rtl'> = {
  fr: 'ltr',
  en: 'ltr',
  ar: 'rtl',
  es: 'ltr',
};

export const ogLocale: Record<Locale, string> = {
  fr: 'fr_FR',
  en: 'en_US',
  ar: 'ar_MA',
  es: 'es_ES',
};

export function isLocale(v: string): v is Locale {
  return (locales as string[]).includes(v);
}
