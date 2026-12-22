import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { locales, defaultLocale, ogLocale } from '@/i18n/config';
import type { Locale } from '@/types';
import { localePath } from './format';

export const absoluteUrl = (path: string) => `${siteConfig.url}${path}`;

export function languageAlternates(path = ''): Record<string, string> {
  const map: Record<string, string> = {};
  for (const l of locales) map[l] = absoluteUrl(localePath(l, path));
  map['x-default'] = absoluteUrl(localePath(defaultLocale, path));
  return map;
}

interface MetaInput {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
  image?: string;
}

export function buildMetadata({ locale, path = '', title, description, image }: MetaInput): Metadata {
  const url = absoluteUrl(localePath(locale, path));
  const img = absoluteUrl(image ?? '/images/hero/saidcars-hero-ltr.webp');
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: 'website',
      siteName: siteConfig.name,
      title,
      description,
      url,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      images: [{ url: img, alt: siteConfig.name }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [img] },
  };
}
