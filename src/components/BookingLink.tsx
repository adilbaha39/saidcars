'use client';
import type { ReactNode } from 'react';
import { buildBookingMessage, buildWhatsAppUrl, type WaLabels } from '@/lib/whatsapp';
import { useBookingParams } from './useBookingParams';

interface Props {
  wa: WaLabels;
  vehicleName: string;
  categoryLabel?: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
  /** Overrides dates from the URL (used by the detail-page date fields). */
  pickupDate?: string;
  returnDate?: string;
}

/** WhatsApp booking link for a given vehicle. Dates/location are taken from the URL when present. */
export function BookingLink({ wa, vehicleName, categoryLabel, className, children, ariaLabel, pickupDate, returnDate }: Props) {
  const p = useBookingParams();
  const msg = buildBookingMessage(wa, {
    vehicle: vehicleName,
    category: categoryLabel,
    pickupDate: pickupDate || p.pickup,
    returnDate: returnDate || p.ret,
    pickupLocation: p.location,
  });
  return (
    <a href={buildWhatsAppUrl(msg)} target="_blank" rel="noopener noreferrer" className={className} aria-label={ariaLabel} data-car={vehicleName}>
      {children}
    </a>
  );
}
