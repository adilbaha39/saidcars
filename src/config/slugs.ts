import type { Locale } from '@/types';

/**
 * Localized URL slugs. Each page keeps an internal route (the folder in src/app/[lang]/…)
 * and gets a public URL that contains its main keyword in each language.
 * Latin letters only (Arabic slugs are transliterated) to keep URLs short and easy to share.
 * The home page stays at /{lang}.
 */
export const internalKeys = [
  'legal/privacy',
  'legal/terms',
  'tourist-transport',
  'economy-cars',
  'luxury-cars',
  'site-map',
  'contact',
  'about',
  'cars',
] as const;
export type InternalKey = (typeof internalKeys)[number];

export const slugs: Record<Locale, Record<InternalKey, string>> = {
  fr: {
    cars: 'location-voiture-marrakech-prix',
    about: 'agence-location-voiture-marrakech',
    contact: 'reservation-location-voiture-marrakech',
    'economy-cars': 'location-voiture-pas-cher-marrakech',
    'luxury-cars': 'location-voiture-luxe-marrakech',
    'tourist-transport': 'transport-touristique-marrakech',
    'legal/privacy': 'politique-de-confidentialite',
    'legal/terms': 'conditions-generales',
    'site-map': 'plan-du-site',
  },
  en: {
    cars: 'car-rental-marrakech-prices',
    about: 'car-rental-agency-marrakech',
    contact: 'book-car-rental-marrakech',
    'economy-cars': 'cheap-car-rental-marrakech',
    'luxury-cars': 'luxury-car-rental-marrakech',
    'tourist-transport': 'tourist-transportation-marrakech',
    'legal/privacy': 'privacy-policy',
    'legal/terms': 'terms-and-conditions',
    'site-map': 'sitemap',
  },
  es: {
    cars: 'precio-alquiler-de-coches-marrakech',
    about: 'agencia-alquiler-de-coches-marrakech',
    contact: 'reservar-alquiler-de-coches-marrakech',
    'economy-cars': 'alquiler-de-coches-baratos-marrakech',
    'luxury-cars': 'alquiler-de-coches-de-lujo-marrakech',
    'tourist-transport': 'transporte-turistico-marrakech',
    'legal/privacy': 'politica-de-privacidad',
    'legal/terms': 'condiciones-generales',
    'site-map': 'mapa-del-sitio',
  },
  ar: {
    cars: 'asaar-kira-assayarat-marrakech',
    about: 'wakalat-kira-assayarat-marrakech',
    contact: 'hajz-sayara-marrakech',
    'economy-cars': 'kira-sayarat-rakhisa-marrakech',
    'luxury-cars': 'kira-sayarat-fakhima-marrakech',
    'tourist-transport': 'annakl-assiyahi-marrakech',
    'legal/privacy': 'siyasat-alkhososiya',
    'legal/terms': 'achourout-alamma',
    'site-map': 'kharitat-almawqi',
  },
};

const clean = (p: string) => p.replace(/^\/+|\/+$/g, '');

/** internal path (e.g. "cars/bmw-320i") -> public path (e.g. "location-voiture-marrakech-prix/bmw-320i") */
export function toPublic(locale: Locale, internalPath: string): string {
  const c = clean(internalPath);
  if (!c) return '';
  for (const key of internalKeys) {
    if (c === key || c.startsWith(`${key}/`)) return slugs[locale][key] + c.slice(key.length);
  }
  return c;
}

/** public path -> internal path, or null when the path is not a localized public path */
export function toInternal(locale: Locale, publicPath: string): string | null {
  const c = clean(publicPath);
  if (!c) return '';
  for (const key of internalKeys) {
    const slug = slugs[locale][key];
    if (c === slug || c.startsWith(`${slug}/`)) return key + c.slice(slug.length);
  }
  return null;
}
