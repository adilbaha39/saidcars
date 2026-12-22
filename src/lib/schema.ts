import { siteConfig } from '@/config/site';
import type { Locale, Vehicle } from '@/types';
import { absoluteUrl } from './seo';
import { localePath } from './format';

/** AutoRental is a schema.org LocalBusiness subtype for car rental companies. */
export function organizationSchema(locale: Locale) {
  const sameAs = Object.values(siteConfig.social).filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoRental',
    '@id': `${siteConfig.url}/#business`,
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: locale,
    email: siteConfig.email,
    ...(siteConfig.whatsappNumber !== '212000000000' ? { telephone: `+${siteConfig.whatsappNumber}` } : {}),
    image: absoluteUrl('/images/hero/saidcars-hero-ltr.webp'),
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
    address: { '@type': 'PostalAddress', addressLocality: 'Marrakech', addressCountry: 'MA' },
    areaServed: { '@type': 'City', name: 'Marrakech' },
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[], locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: absoluteUrl(localePath(locale, it.path)),
    })),
  };
}

/** Offer data is only emitted when prices are real (NEXT_PUBLIC_PRICES_ARE_REAL=true). */
export function vehicleSchema(v: Vehicle, name: string, description: string, locale: Locale) {
  const url = absoluteUrl(localePath(locale, `cars/${v.slug}`));
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description,
    brand: { '@type': 'Brand', name: v.brand },
    image: v.images.map((i) => absoluteUrl(i)),
    url,
    ...(siteConfig.pricesAreReal
      ? {
          offers: {
            '@type': 'Offer',
            priceCurrency: 'MAD',
            price: v.dailyPrice,
            url,
            availability: v.availability === 'unavailable' ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
          },
        }
      : {}),
  };
}
