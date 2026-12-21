import { vehicles } from '@/data/vehicles';
import type { Category, Locale, Vehicle, VehicleContent } from '@/types';
import type { Dictionary } from '@/i18n';
import { fmt } from './format';

export const vehicleName = (v: Vehicle) => `${v.brand} ${v.model}`;

export const getAllVehicles = () => vehicles;
export const getVehicle = (slug: string) => vehicles.find((v) => v.slug === slug);
export const getByCategory = (c: Category) =>
  vehicles.filter((v) => v.category === c).sort((a, b) => a.popularity - b.popularity);

/** Cars shown in the main listing (vans live on the tourist page). */
export const getRentalCars = () =>
  vehicles.filter((v) => v.category !== 'van').sort((a, b) => a.popularity - b.popularity);

export const getFeatured = (n = 4) => getRentalCars().slice(0, n);

export function getSimilar(v: Vehicle, n = 4): Vehicle[] {
  return vehicles
    .filter((x) => x.category === v.category && x.id !== v.id)
    .sort((a, b) => Math.abs(a.dailyPrice - v.dailyPrice) - Math.abs(b.dailyPrice - v.dailyPrice))
    .slice(0, n);
}

export function getContent(v: Vehicle, locale: Locale, dict: Dictionary): VehicleContent {
  const own = v.content?.[locale];
  if (own) return own;
  const d = dict.vehicleDefaults[v.category];
  const name = vehicleName(v);
  return { tagline: d.tagline, description: fmt(d.description, { name }), features: d.features };
}

export function seatsLabel(v: Vehicle): string {
  return v.passengersMax && v.passengersMax !== v.passengers ? `${v.passengers}–${v.passengersMax}` : `${v.passengers}`;
}
