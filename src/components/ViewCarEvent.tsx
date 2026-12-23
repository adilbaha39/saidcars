'use client';
import { useEffect } from 'react';
import { track } from '@/lib/track';

/** Sends a view_car event once when a car detail page opens. */
export function ViewCarEvent({ name, slug, category }: { name: string; slug: string; category: string }) {
  useEffect(() => {
    track('view_car', { car_name: name, car_slug: slug, car_category: category });
  }, [name, slug, category]);
  return null;
}
