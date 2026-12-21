export type Locale = 'fr' | 'en' | 'ar' | 'es';
export type Category = 'economy' | 'luxury' | 'van';
export type Transmission = 'manual' | 'automatic';
export type Fuel = 'petrol' | 'diesel' | 'hybrid';
export type Availability = 'available' | 'on-request' | 'unavailable';

export interface VehicleContent {
  tagline: string;
  description: string;
  features: string[];
}

export interface Vehicle {
  id: string;
  slug: string;
  brand: string;
  model: string;
  category: Category;
  /** Paths under /public. Replace placeholders with real photos. */
  images: string[];
  /** DEMO price in MAD per day. Replace with real prices. */
  dailyPrice: number;
  transmission: Transmission;
  fuel: Fuel;
  passengers: number;
  /** Upper bound for vans with a seat range (e.g. 9–16). */
  passengersMax?: number;
  luggage: number;
  airConditioning?: boolean;
  /** Lower number = shown first when sorting by popularity. */
  popularity: number;
  availability: Availability;
  /**
   * Optional per-language content. When a language is missing, the generic
   * category text from the dictionary (vehicleDefaults) is used.
   */
  content?: Partial<Record<Locale, VehicleContent>>;
}
