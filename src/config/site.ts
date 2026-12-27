/**
 * Central site configuration. Values come from environment variables so the
 * real company data can be set at deploy time (see .env.example).
 */
const env = (v: string | undefined, fallback: string) => (v && v.trim() ? v.trim() : fallback);

export const siteConfig = {
  name: 'SAIDCARS',
  url: env(process.env.NEXT_PUBLIC_SITE_URL, 'https://www.saidcars.com').replace(/\/$/, ''),
  /** WhatsApp number (same as the Google Business Profile number). Override via NEXT_PUBLIC_WHATSAPP_NUMBER. */
  whatsappNumber: env(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER, '212725950908').replace(/\D/g, ''),
  /** Phone number as displayed. Override via NEXT_PUBLIC_PHONE_DISPLAY. */
  phoneDisplay: env(process.env.NEXT_PUBLIC_PHONE_DISPLAY, '+212 725-950908'),
  email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL, 'contactsaidcars@gmail.com'),
  /** Google Analytics 4 measurement ID (G-XXXXXXX). Empty = analytics off. */
  gaId: env(process.env.NEXT_PUBLIC_GA_ID, 'G-TMRVN5RQCT'),
  /** Google Tag Manager container ID (GTM-XXXXXXX). Empty = GTM off. */
  gtmId: env(process.env.NEXT_PUBLIC_GTM_ID, 'GTM-TV28RXFT'),
  social: {
    facebook: env(process.env.NEXT_PUBLIC_FACEBOOK_URL, 'https://www.facebook.com/shrconstruction.95'),
    instagram: env(process.env.NEXT_PUBLIC_INSTAGRAM_URL, 'https://www.instagram.com/said_benmars'),
    youtube: env(process.env.NEXT_PUBLIC_YOUTUBE_URL, ''),
    tiktok: env(process.env.NEXT_PUBLIC_TIKTOK_URL, ''),
  },
  /** Only emit Offer structured data when prices are real. */
  pricesAreReal: process.env.NEXT_PUBLIC_PRICES_ARE_REAL === 'true',
} as const;

export const isPlaceholderWhatsApp = siteConfig.whatsappNumber === '212000000000';

/** Route segments (identical in every language). */
export const routes = {
  home: '',
  cars: 'cars',
  about: 'about',
  contact: 'contact',
  economy: 'economy-cars',
  luxury: 'luxury-cars',
  tourist: 'tourist-transport',
  privacy: 'legal/privacy',
  terms: 'legal/terms',
  siteMap: 'site-map',
} as const;

export type RouteKey = keyof typeof routes;
