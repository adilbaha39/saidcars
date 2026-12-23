'use client';
import { useEffect } from 'react';
import { track } from '@/lib/track';

/** Sends whatsapp_click, phone_click and email_click events for clicks on contact links. */
export function TrackClicks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = e.target as Element | null;
      const a = t && t.closest ? (t.closest('a[href]') as HTMLAnchorElement | null) : null;
      if (!a) return;
      const h = a.getAttribute('href') || '';
      const data = { link_url: h, page_path: window.location.pathname, car_name: a.getAttribute('data-car') || '' };
      if (h.includes('wa.me') || h.includes('api.whatsapp.com')) track('whatsapp_click', data);
      else if (h.startsWith('tel:')) track('phone_click', data);
      else if (h.startsWith('mailto:')) track('email_click', data);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  return null;
}
