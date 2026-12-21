import type { Vehicle } from '@/types';

/**
 * DEMONSTRATION DATA ONLY.
 * Models, prices, seats and availability below are placeholders so the site can
 * be previewed. Replace every entry with the real inventory before launch.
 *
 * Images: put real photos in /public/images/vehicles/<slug>/ and list their
 * paths in `images` (first image = card cover).
 *
 * Multilingual: add `content: { fr: {...}, en: {...}, ar: {...}, es: {...} }`
 * to give a vehicle its own text. Without it, the category text from the
 * dictionaries (vehicleDefaults) is used.
 */
const dark = [1, 2, 3, 4, 5].map((n) => `/images/vehicles/placeholder-${n}.svg`);
const light = ['/images/vehicles/placeholder-light.svg', ...dark.slice(1)];
const van = ['/images/vehicles/placeholder-van.svg', ...dark.slice(1)];

export const vehicles: Vehicle[] = [
  { id: 'eco-clio', slug: 'renault-clio', brand: 'Renault', model: 'Clio', category: 'economy', images: light, dailyPrice: 300, transmission: 'manual', fuel: 'petrol', passengers: 5, luggage: 2, popularity: 1, availability: 'on-request' },
  { id: 'lux-bmw-320i', slug: 'bmw-320i', brand: 'BMW', model: '320i', category: 'luxury', images: dark, dailyPrice: 700, transmission: 'automatic', fuel: 'petrol', passengers: 5, luggage: 3, popularity: 2, availability: 'on-request' },
  { id: 'lux-glc', slug: 'mercedes-glc', brand: 'Mercedes', model: 'GLC', category: 'luxury', images: dark, dailyPrice: 800, transmission: 'automatic', fuel: 'diesel', passengers: 5, luggage: 4, popularity: 3, availability: 'on-request' },
  { id: 'lux-evoque', slug: 'range-rover-evoque', brand: 'Range Rover', model: 'Evoque', category: 'luxury', images: dark, dailyPrice: 1200, transmission: 'automatic', fuel: 'petrol', passengers: 5, luggage: 3, popularity: 4, availability: 'on-request' },
  { id: 'lux-a5', slug: 'audi-a5', brand: 'Audi', model: 'A5', category: 'luxury', images: dark, dailyPrice: 900, transmission: 'automatic', fuel: 'petrol', passengers: 5, luggage: 3, popularity: 5, availability: 'on-request' },
  { id: 'eco-208', slug: 'peugeot-208', brand: 'Peugeot', model: '208', category: 'economy', images: light, dailyPrice: 350, transmission: 'manual', fuel: 'petrol', passengers: 5, luggage: 2, popularity: 6, availability: 'on-request' },
  { id: 'eco-i20', slug: 'hyundai-i20', brand: 'Hyundai', model: 'i20', category: 'economy', images: light, dailyPrice: 350, transmission: 'manual', fuel: 'petrol', passengers: 5, luggage: 2, popularity: 7, availability: 'on-request' },
  { id: 'eco-picanto', slug: 'kia-picanto', brand: 'Kia', model: 'Picanto', category: 'economy', images: light, dailyPrice: 250, transmission: 'manual', fuel: 'petrol', passengers: 4, luggage: 1, popularity: 8, availability: 'on-request' },
  { id: 'lux-s-class', slug: 'mercedes-classe-s', brand: 'Mercedes', model: 'Classe S', category: 'luxury', images: dark, dailyPrice: 1500, transmission: 'automatic', fuel: 'diesel', passengers: 5, luggage: 3, popularity: 9, availability: 'on-request' },
  { id: 'lux-bmw-7', slug: 'bmw-serie-7', brand: 'BMW', model: 'Série 7', category: 'luxury', images: dark, dailyPrice: 1400, transmission: 'automatic', fuel: 'petrol', passengers: 5, luggage: 3, popularity: 10, availability: 'on-request' },
  { id: 'lux-a8', slug: 'audi-a8', brand: 'Audi', model: 'A8', category: 'luxury', images: dark, dailyPrice: 1300, transmission: 'automatic', fuel: 'petrol', passengers: 5, luggage: 3, popularity: 11, availability: 'on-request' },
  { id: 'lux-vogue', slug: 'range-rover-vogue', brand: 'Range Rover', model: 'Vogue', category: 'luxury', images: dark, dailyPrice: 1800, transmission: 'automatic', fuel: 'diesel', passengers: 5, luggage: 4, popularity: 12, availability: 'on-request' },
  { id: 'van-vito', slug: 'mercedes-vito', brand: 'Mercedes', model: 'Vito', category: 'van', images: van, dailyPrice: 800, transmission: 'manual', fuel: 'diesel', passengers: 8, passengersMax: 9, luggage: 6, airConditioning: true, popularity: 13, availability: 'on-request' },
  { id: 'van-trafic', slug: 'renault-trafic', brand: 'Renault', model: 'Trafic', category: 'van', images: van, dailyPrice: 900, transmission: 'manual', fuel: 'diesel', passengers: 9, passengersMax: 16, luggage: 8, airConditioning: true, popularity: 14, availability: 'on-request' },
  { id: 'van-h1', slug: 'hyundai-h1', brand: 'Hyundai', model: 'H1', category: 'van', images: van, dailyPrice: 750, transmission: 'manual', fuel: 'diesel', passengers: 9, passengersMax: 12, luggage: 6, airConditioning: true, popularity: 15, availability: 'on-request' },
];
