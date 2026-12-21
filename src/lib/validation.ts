import { sanitize } from './whatsapp';

export interface BookingFormValues {
  name: string;
  email: string;
  pickup: string;
  ret: string;
  category: string;
  vehicle: string;
  pickupLocation: string;
  returnLocation: string;
  message: string;
}

export type BookingErrorKey = 'name' | 'email' | 'pickup' | 'pickupPast' | 'return' | 'returnBefore' | 'category' | 'pickupLocation' | 'message';
export type BookingErrors = Partial<Record<'name' | 'email' | 'pickup' | 'return' | 'category' | 'pickupLocation' | 'message', BookingErrorKey>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function todayISO(): string {
  const d = new Date();
  const m = `${d.getMonth() + 1}`.padStart(2, '0');
  const day = `${d.getDate()}`.padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

export function validateBooking(v: BookingFormValues, validCategories: string[]): BookingErrors {
  const e: BookingErrors = {};
  if (sanitize(v.name, 80).length < 2) e.name = 'name';
  if (!EMAIL_RE.test(v.email.trim()) || v.email.length > 120) e.email = 'email';
  if (!DATE_RE.test(v.pickup)) e.pickup = 'pickup';
  else if (v.pickup < todayISO()) e.pickup = 'pickupPast';
  if (!DATE_RE.test(v.ret)) e.return = 'return';
  else if (DATE_RE.test(v.pickup) && v.ret < v.pickup) e.return = 'returnBefore';
  if (!validCategories.includes(v.category)) e.category = 'category';
  if (!v.pickupLocation) e.pickupLocation = 'pickupLocation';
  if (v.message.length > 600) e.message = 'message';
  return e;
}
