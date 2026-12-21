import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

export interface Crumb { label: string; href?: string }

export function Breadcrumbs({ items, homeHref, homeLabel, label }: { items: Crumb[]; homeHref: string; homeLabel: string; label: string }) {
  return (
    <nav aria-label={label} className="text-sm">
      <ol className="flex flex-wrap items-center gap-2">
        <li><Link href={homeHref} aria-label={homeLabel}><Home className="h-4 w-4" /></Link></li>
        {items.map((c, i) => (
          <li key={c.label} className="flex items-center gap-2">
            <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
            {c.href && i < items.length - 1 ? <Link href={c.href} className="hover:underline">{c.label}</Link> : <span aria-current="page" className="font-medium">{c.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
