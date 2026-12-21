import { Check } from 'lucide-react';

export function InlineChecks({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
      {items.map((t) => (
        <li key={t} className="inline-flex items-center gap-1.5"><Check className="h-4 w-4" aria-hidden="true" strokeWidth={3} />{t}</li>
      ))}
    </ul>
  );
}

export function CircleChecks({ items, className = '' }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((t) => (
        <li key={t} className="flex items-start gap-3 text-sm sm:text-base">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink text-white"><Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" /></span>
          {t}
        </li>
      ))}
    </ul>
  );
}
