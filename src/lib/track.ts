/**
 * Sends a custom event. Uses gtag when GA4 is loaded directly; otherwise pushes to the
 * dataLayer so Google Tag Manager can read it (custom event trigger = event name).
 */
export function track(name: string, params: Record<string, string | number | boolean | undefined> = {}): void {
  if (typeof window === 'undefined') return;
  const w = window as unknown as { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] };
  if (typeof w.gtag === 'function') {
    w.gtag('event', name, params);
  } else {
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ event: name, ...params });
  }
}
