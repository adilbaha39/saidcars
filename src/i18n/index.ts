import type { Locale } from '@/types';
import fr, { type Dictionary } from './dictionaries/fr';
import en from './dictionaries/en';
import ar from './dictionaries/ar';
import es from './dictionaries/es';

export type { Dictionary };

const dictionaries: Record<Locale, Dictionary> = { fr, en, ar, es };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
