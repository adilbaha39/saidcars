import { notFound } from 'next/navigation';
import { isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n';
import type { Locale } from '@/types';

export function resolve(lang: string) {
  if (!isLocale(lang)) notFound();
  const locale = lang as Locale;
  return { locale, dict: getDictionary(locale) };
}
