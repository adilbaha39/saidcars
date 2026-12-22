import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Headset, ShieldCheck, Tag, Zap } from 'lucide-react';
import { resolve } from '@/lib/page';
import { buildMetadata } from '@/lib/seo';
import { localePath } from '@/lib/format';
import { makeLabels } from '@/lib/labels';
import { breadcrumbSchema } from '@/lib/schema';
import { getByCategory } from '@/lib/vehicles';
import { Hero } from '@/components/Hero';
import { heroImageFor } from '@/lib/hero';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { InlineChecks } from '@/components/CheckList';
import { SearchBar } from '@/components/SearchBar';
import { VehicleCard } from '@/components/VehicleCard';
import { toCardData } from '@/components/cardData';
import { SeoSection } from '@/components/SeoSection';
import { JsonLd } from '@/components/JsonLd';

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  const { locale, dict } = resolve(params.lang);
  return buildMetadata({ locale, path: 'economy-cars', ...dict.meta.economy });
}

export default function EconomyPage({ params }: { params: { lang: string } }) {
  const { locale, dict } = resolve(params.lang);
  const e = dict.economy;
  const labels = makeLabels(dict);
  const p = (x: string) => localePath(locale, x);
  const icons = [Tag, Headset, ShieldCheck, Zap];

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: dict.common.home, path: '' }, { name: dict.nav.cars, path: 'cars' }, { name: e.title, path: 'economy-cars' }], locale)} />
      <Hero image={heroImageFor(locale)} imageAlt={e.title} className="lg:min-h-[340px]">
        <Breadcrumbs homeHref={p('')} homeLabel={dict.common.home} label={dict.common.breadcrumb} items={[{ label: dict.nav.cars, href: p('cars') }, { label: e.title }]} />
        <h1 className="h-title mt-5">{e.title}</h1>
        <p className="mt-4 max-w-md text-lg font-medium">{e.sub}</p>
        <InlineChecks items={e.checks} />
        <Link href={`${p('contact')}?category=economy`} className="btn-black mt-6 !px-6 !py-3.5">
          {e.cta}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
        </Link>
      </Hero>

      <SearchBar
        action={p('cars')}
        typeLabel={dict.searchBar.carType}
        typeOptions={[{ value: 'economy', label: dict.categories.economy }, { value: 'luxury', label: dict.categories.luxury }]}
        defaultType="economy"
        pickupLabel={dict.searchBar.pickupDate}
        returnLabel={dict.searchBar.returnDate}
        locationLabel={dict.searchBar.pickupLocation}
        locationOptions={[{ value: 'city', label: dict.locations.city }, { value: 'airport', label: dict.locations.airport }, { value: 'hotel', label: dict.locations.hotel }]}
        submitLabel={dict.searchBar.submit}
      />

      <section className="container-x mt-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {getByCategory('economy').map((v, i) => (
            <VehicleCard key={v.id} v={toCardData(v)} locale={locale} labels={labels} variant="details" priority={i < 2} />
          ))}
        </div>
      </section>

      <section className="container-x mt-14 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="text-sm font-bold">{e.whyEyebrow}</p>
          <h2 className="mt-1 text-3xl font-extrabold leading-tight">{e.whyTitle}</h2>
          <p className="mt-3 text-body">{e.whyText}</p>
          <Link href={p('about')} className="btn-black mt-5 !px-6">{dict.common.learnMore}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /></Link>
        </div>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-0">
          {e.items.map((it, i) => {
            const Icon = icons[i];
            return (
              <li key={it.t} className={`flex flex-col items-center gap-2 px-3 text-center ${i > 0 ? 'sm:border-s sm:border-line' : ''}`}>
                <Icon className="h-10 w-10" strokeWidth={1.4} aria-hidden="true" />
                <p className="text-sm font-bold">{it.t}</p>
                <p className="text-xs text-body">{it.s}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <SeoSection title={e.seoTitle} paragraphs={e.seo} />
    </>
  );
}
