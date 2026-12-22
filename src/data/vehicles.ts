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
  { id: 'eco-clio', slug: 'peugeot-208', brand: 'Peugeot', model: '208', category: 'economy', images: ['/images/vehicles/peugeot-208.jpeg'], dailyPrice: 300, transmission: 'manual', fuel: 'petrol', passengers: 5, luggage: 2, popularity: 1, availability: 'on-request' },
  { id: 'lux-bmw-320i', slug: 'mercedes-cla-250', brand: 'Mercedes-Benz', model: 'CLA 250', category: 'luxury', images: ['/images/vehicles/mercedes-cla-250.jpeg'], dailyPrice: 1100, transmission: 'automatic', fuel: 'petrol', passengers: 5, luggage: 3, popularity: 2, availability: 'on-request' },
  { id: 'lux-glc', slug: 'volkswagen-t-roc', brand: 'Volkswagen', model: 'T-Roc', category: 'economy', images: ['/images/vehicles/volkswagen-t-roc.jpeg'], dailyPrice: 700, transmission: 'automatic', fuel: 'diesel', passengers: 5, luggage: 4, popularity: 3, availability: 'on-request' },
  { id: 'lux-evoque', slug: 'mercedes-g-class', brand: 'Mercedes-Benz', model: 'G-Class AMG', category: 'luxury', images: ['/images/vehicles/mercedes-g-class.jpeg'], dailyPrice: 9200, transmission: 'automatic', fuel: 'petrol', passengers: 5, luggage: 3, popularity: 4, availability: 'on-request' },
  { id: 'lux-a5', slug: 'volkswagen-golf', brand: 'Volkswagen', model: 'Golf', category: 'luxury', images: ['/images/vehicles/volkswagen-golf.jpeg'], dailyPrice: 1000, transmission: 'automatic', fuel: 'petrol', passengers: 5, luggage: 3, popularity: 5, availability: 'on-request' },
  { id: 'eco-208', slug: 'renault-clio-bleue', brand: 'Renault', model: 'Clio', category: 'economy', images: ['/images/vehicles/renault-clio-bleue.jpeg'], dailyPrice: 300, transmission: 'manual', fuel: 'petrol', passengers: 5, luggage: 2, popularity: 6, availability: 'on-request' },
  { id: 'eco-i20', slug: 'audi-a3', brand: 'Audi', model: 'A3', category: 'luxury', images: ['/images/vehicles/audi-a3.jpeg'], dailyPrice: 1100, transmission: 'manual', fuel: 'petrol', passengers: 5, luggage: 2, popularity: 7, availability: 'on-request' },
  { id: 'eco-picanto', slug: 'renault-clio-blanche', brand: 'Renault', model: 'Clio', category: 'economy', images: ['/images/vehicles/renault-clio-blanche.jpeg'], dailyPrice: 300, transmission: 'manual', fuel: 'petrol', passengers: 4, luggage: 1, popularity: 8, availability: 'on-request' },
  { id: 'lux-s-class', slug: 'mercedes-a-class', brand: 'Mercedes-Benz', model: 'A-Class', category: 'luxury', images: ['/images/vehicles/mercedes-a-class.jpeg'], dailyPrice: 1100, transmission: 'automatic', fuel: 'diesel', passengers: 5, luggage: 3, popularity: 9, availability: 'on-request' },
  { id: 'lux-bmw-7', slug: 'cupra-formentor', brand: 'Cupra', model: 'Formentor', category: 'luxury', images: ['/images/vehicles/cupra-formentor.jpeg'], dailyPrice: 1100, transmission: 'automatic', fuel: 'petrol', passengers: 5, luggage: 3, popularity: 10, availability: 'on-request' },
  { id: 'lux-a8', slug: 'fiat-500', brand: 'Fiat', model: '500', category: 'economy', images: ['/images/vehicles/fiat-500.jpeg'], dailyPrice: 300, transmission: 'automatic', fuel: 'petrol', passengers: 5, luggage: 3, popularity: 11, availability: 'on-request' },
  { id: 'lux-vogue', slug: 'dacia-duster', brand: 'Dacia', model: 'Duster', category: 'economy', images: ['/images/vehicles/dacia-duster.jpeg'], dailyPrice: 350, transmission: 'automatic', fuel: 'diesel', passengers: 5, luggage: 4, popularity: 12, availability: 'on-request' },
  { id: 'van-vito', slug: 'mercedes-vito', brand: 'Mercedes', model: 'Vito', category: 'van', images: van, dailyPrice: 800, transmission: 'manual', fuel: 'diesel', passengers: 8, passengersMax: 9, luggage: 6, airConditioning: true, popularity: 13, availability: 'on-request' },
  { id: 'van-trafic', slug: 'renault-trafic', brand: 'Renault', model: 'Trafic', category: 'van', images: van, dailyPrice: 900, transmission: 'manual', fuel: 'diesel', passengers: 9, passengersMax: 16, luggage: 8, airConditioning: true, popularity: 14, availability: 'on-request' },
  { id: 'van-h1', slug: 'hyundai-h1', brand: 'Hyundai', model: 'H1', category: 'van', images: van, dailyPrice: 750, transmission: 'manual', fuel: 'diesel', passengers: 9, passengersMax: 12, luggage: 6, airConditioning: true, popularity: 15, availability: 'on-request' },
];
