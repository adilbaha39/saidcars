import type { LucideIcon } from 'lucide-react';

export interface TrustItem { icon: LucideIcon; t: string; s: string }

/** Row of icon + title + subtitle with vertical dividers. */
export function TrustStrip({ items, bordered = false }: { items: TrustItem[]; bordered?: boolean }) {
  return (
    <ul className={`grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 ${bordered ? 'card px-4 py-4' : ''}`}>
      {items.map(({ icon: Icon, t, s }, i) => (
        <li key={t} className={`flex items-center gap-3 lg:justify-center lg:px-4 ${i > 0 ? 'lg:border-s lg:border-line' : ''}`}>
          <Icon className="h-9 w-9 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <div>
            <p className="text-sm font-bold">{t}</p>
            <p className="text-xs text-body">{s}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
