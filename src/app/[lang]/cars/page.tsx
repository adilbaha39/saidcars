import type { Metadata } from 'next';
import { resolve } from '@/lib/page';
import { buildMetadata } from '@/lib/seo';
import { makeLabels } from '@/lib/labels';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { breadcrumbSchema } from '@/lib/schema';
import { getRentalCars } from '@/lib/vehicles';
import { Hero } from '@/components/Hero';
import { heroImageFor } from '@/lib/hero';
import { CarsExplorer } from '@/components/CarsExplorer';
import { toCardData } from '@/components/cardData';
import { TrustStrip } from '@/components/TrustStrip';
import { ListingSeo } from '@/components/ListingSeo';
import { JsonLd } from '@/components/JsonLd';
import { Headset, Plane, ShieldCheck, Tag } from 'lucide-react';

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  const { locale, dict } = resolve(params.lang);
  return buildMetadata({ locale, path: 'cars', ...dict.meta.cars });
}

export default function CarsPage({ params }: { params: { lang: string } }) {
  const { locale, dict } = resolve(params.lang);
  const c = dict.cars;
  const t = dict.home.trust;
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: dict.common.home, path: '' }, { name: c.title, path: 'cars' }], locale)} />
      <Hero image={heroImageFor(locale)} imageAlt="SAIDCARS" className="lg:min-h-[260px]">
        <p className="flex items-center gap-3 text-sm font-bold tracking-wide">
          {c.eyebrow}
          <span aria-hidden="true" className="hidden h-px w-24 bg-ink/50 sm:block" />
        </p>
        <h1 className="h-title mt-2">{c.title}</h1>
        <p className="mt-4 max-w-md text-base text-body sm:text-lg">{c.sub}</p>
      </Hero>

      <CarsExplorer
        vehicles={getRentalCars().map(toCardData)}
        locale={locale}
        labels={makeLabels(dict)}
        copy={{
          filters: c.filters, category: c.category, allCategories: c.allCategories, transmission: c.transmission, all: c.all,
          fuel: c.fuel, allFuel: c.allFuel, price: c.price, apply: c.apply, reset: c.reset, found: c.found, foundOne: c.foundOne,
          sortBy: c.sortBy, sort: c.sort, grid: c.grid, list: c.list, searchLabel: c.searchLabel, searchPlaceholder: c.searchPlaceholder,
          empty: c.empty, emptyHint: c.emptyHint,
        }}
        waEmptyHref={buildWhatsAppUrl(dict.wa.generic)}
        waLabel={dict.common.whatsappBook}
      />

      <section className="container-x mt-10">
        <TrustStrip bordered items={[
          { icon: ShieldCheck, ...t[0] }, { icon: Headset, ...t[1] }, { icon: Plane, ...t[2] }, { icon: Tag, ...t[3] },
        ]} />
      </section>
      <ListingSeo rich={c.rich} />
    </>
  );
}
