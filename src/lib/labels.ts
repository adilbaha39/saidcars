import type { Dictionary } from '@/i18n';
import type { WaLabels } from './whatsapp';

/** Small serializable bundle of strings passed to client components. */
export function makeLabels(dict: Dictionary) {
  const wa: WaLabels = { ...dict.wa, locations: { ...dict.locations } };
  return {
    from: dict.common.from,
    perDay: dict.common.perDay,
    seats: dict.common.seats,
    currency: dict.common.currency,
    bookNow: dict.common.bookNow,
    viewDetails: dict.common.viewDetails,
    whatsappBook: dict.common.whatsappBook,
    favAdd: dict.common.favAdd,
    favRemove: dict.common.favRemove,
    imageAlt: dict.common.imageAlt,
    ac: dict.common.ac,
    categories: dict.categories,
    transmission: dict.transmission,
    fuel: dict.fuel,
    wa,
  };
}

export type Labels = ReturnType<typeof makeLabels>;

/** Plain vehicle data safe to pass to client components. */
export type VehicleCardData = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: 'economy' | 'luxury' | 'van';
  image: string;
  dailyPrice: number;
  transmission: 'manual' | 'automatic';
  fuel: 'petrol' | 'diesel' | 'hybrid';
  seats: string;
  popularity: number;
  airConditioning: boolean;
};
