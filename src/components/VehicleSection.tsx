import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Locale, Vehicle } from '@/types';
import type { Labels } from '@/lib/labels';
import { VehicleCard } from './VehicleCard';
import { toCardData } from './cardData';

interface Props {
  title: string;
  sub?: string;
  vehicles: Vehicle[];
  locale: Locale;
  labels: Labels;
  viewAllHref: string;
  viewAllLabel: string;
  cols?: 3 | 4;
}

export function VehicleSection({ title, sub, vehicles, locale, labels, viewAllHref, viewAllLabel, cols = 4 }: Props) {
  return (
    <section className="container-x mt-14">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold">{title}</h2>
          {sub && <p className="mt-1 text-sm text-body">{sub}</p>}
        </div>
        <Link href={viewAllHref} className="inline-flex items-center gap-1 text-sm font-semibold hover:underline">
          {viewAllLabel}
          <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
        </Link>
      </div>
      <div className={`grid gap-5 sm:grid-cols-2 ${cols === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
        {vehicles.map((v) => (
          <VehicleCard key={v.id} v={toCardData(v)} locale={locale} labels={labels} variant="details" />
        ))}
      </div>
    </section>
  );
}
