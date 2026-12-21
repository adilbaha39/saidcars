import type { Vehicle } from '@/types';
import type { VehicleCardData } from '@/lib/labels';
import { seatsLabel, vehicleName } from '@/lib/vehicles';

export function toCardData(v: Vehicle): VehicleCardData {
  return {
    id: v.id,
    slug: v.slug,
    name: vehicleName(v),
    brand: v.brand,
    category: v.category,
    image: v.images[0],
    dailyPrice: v.dailyPrice,
    transmission: v.transmission,
    fuel: v.fuel,
    seats: seatsLabel(v),
    popularity: v.popularity,
    airConditioning: !!v.airConditioning,
  };
}
