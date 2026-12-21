'use client';
import { useEffect, useState } from 'react';

export interface BookingParams {
  category: string;
  pickup: string;
  ret: string;
  location: string;
}

const empty: BookingParams = { category: '', pickup: '', ret: '', location: '' };
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** Reads search parameters (category, pickup, return, location) after mount. */
export function useBookingParams(): BookingParams {
  const [p, setP] = useState<BookingParams>(empty);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const date = (k: string) => (DATE_RE.test(q.get(k) ?? '') ? (q.get(k) as string) : '');
    setP({
      category: q.get('category') ?? '',
      pickup: date('pickup'),
      ret: date('return'),
      location: q.get('location') ?? '',
    });
  }, []);
  return p;
}
