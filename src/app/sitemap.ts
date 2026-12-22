import type { MetadataRoute } from 'next';
import { locales } from '@/i18n/config';
import { routes } from '@/config/site';
import { getAllVehicles } from '@/lib/vehicles';
import { absoluteUrl, languageAlternates } from '@/lib/seo';
import { localePath } from '@/lib/format';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...Object.values(routes),
    ...getAllVehicles().map((v) => `cars/${v.slug}`),
  ];
  // Fixed date: update it when content changes (a changing date makes search engines ignore lastModified).
  const lastModified = new Date('2026-12-22');
  return paths.flatMap((path) =>
    locales.map((l) => ({
      url: absoluteUrl(localePath(l, path)),
      lastModified,
      changeFrequency: path === '' ? ('weekly' as const) : ('monthly' as const),
      priority: path === '' ? 1 : path.startsWith('cars/') ? 0.6 : 0.8,
      alternates: { languages: languageAlternates(path) },
    })),
  );
}
