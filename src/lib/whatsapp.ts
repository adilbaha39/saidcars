import { siteConfig } from '@/config/site';

export interface WaLabels {
  generic: string;
  greeting: string;
  name: string;
  email: string;
  vehicle: string;
  category: string;
  pickupDate: string;
  returnDate: string;
  pickupLocation: string;
  returnLocation: string;
  notes: string;
  notSpecified: string;
  closing: string;
  /** location key -> localized label */
  locations: Record<string, string>;
}

export interface BookingMessageInput {
  name?: string;
  email?: string;
  vehicle?: string;
  category?: string;
  pickupDate?: string;
  returnDate?: string;
  /** location key (airport, city…) or free text */
  pickupLocation?: string;
  returnLocation?: string;
  notes?: string;
}

/** Remove control characters and collapse whitespace; limit length. */
export function sanitize(value: string | undefined, max = 600): string {
  if (!value) return '';
  // eslint-disable-next-line no-control-regex
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').replace(/[ \t]+/g, ' ').trim().slice(0, max);
}

/** wa.me link. Number comes from configuration (NEXT_PUBLIC_WHATSAPP_NUMBER). */
export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function buildBookingMessage(l: WaLabels, i: BookingMessageInput): string {
  const na = l.notSpecified;
  const loc = (v?: string) => (v ? l.locations[v] ?? sanitize(v, 120) : na);
  const lines = [
    l.greeting,
    '',
    `${l.name}: ${sanitize(i.name, 80) || na}`,
  ];
  if (i.email) lines.push(`${l.email}: ${sanitize(i.email, 120)}`);
  lines.push(
    `${l.vehicle}: ${sanitize(i.vehicle, 120) || na}`,
  );
  if (i.category) lines.push(`${l.category}: ${sanitize(i.category, 80)}`);
  lines.push(
    `${l.pickupDate}: ${sanitize(i.pickupDate, 20) || na}`,
    `${l.returnDate}: ${sanitize(i.returnDate, 20) || na}`,
    `${l.pickupLocation}: ${loc(i.pickupLocation)}`,
    `${l.returnLocation}: ${loc(i.returnLocation || i.pickupLocation)}`,
  );
  const notes = sanitize(i.notes, 600);
  if (notes) lines.push(`${l.notes}: ${notes}`);
  lines.push('', l.closing);
  return lines.join('\n');
}
