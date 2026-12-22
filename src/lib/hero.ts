import type { Locale } from '@/types';

/**
 * Hero photo per language. Arabic (RTL) uses the photo with the car on the left,
 * so the car sits on the far side from the text; the other languages use the car on the right.
 */
export function heroImageFor(locale: Locale): string {
  return locale === 'ar' ? '/images/hero/saidcars-hero-ar.webp' : '/images/hero/saidcars-hero-ltr.webp';
}
