import type { Metadata } from 'next';
import { Gem, Headset, Play, ShieldCheck, Star } from 'lucide-react';
import { resolve } from '@/lib/page';
import { buildMetadata } from '@/lib/seo';
import { localePath } from '@/lib/format';
import { makeLabels } from '@/lib/labels';
import { breadcrumbSchema } from '@/lib/schema';
import { getByCategory } from '@/lib/vehicles';
import { Hero } from '@/components/Hero';
import { heroImageFor } from '@/lib/hero';
import { InlineChecks } from '@/components/CheckList';
import { SearchBar } from '@/components/SearchBar';
import { VehicleCard } from '@/components/VehicleCard';
import { toCardData } from '@/components/cardData';
import { SeoSection } from '@/components/SeoSection';
import { JsonLd } from '@/components/JsonLd';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { Img } from '@/components/Img';

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  const { locale, dict } = resolve(params.lang);
  return buildMetadata({ locale, path: 'luxury-cars', ...dict.meta.luxury });
}

export default function LuxuryPage({ params }: { params: { lang: string } }) {
  const { locale, dict } = resolve(params.lang);
  const l = dict.luxury;
  const labels = makeLabels(dict);
  const p = (x: string) => localePath(locale, x);
  const icons = [Gem, ShieldCheck, Headset, Star];

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: dict.common.home, path: '' }, { name: dict.nav.cars, path: 'cars' }, { name: l.title, path: 'luxury-cars' }], locale)} />
      <Hero image={heroImageFor(locale)} imageAlt={l.title} className="lg:min-h-[340px]">
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-sm font-semibold">
          <Gem className="h-4 w-4" aria-hidden="true" />{l.badge}
        </p>
        <h1 className="h-title mt-4">{l.title}</h1>
        <p className="mt-4 max-w-md text-lg font-medium">{l.sub}</p>
        <InlineChecks items={l.checks} />
        <div className="mt-6 flex flex-wrap gap-3">
          <WhatsAppButton message={dict.wa.generic} label={l.cta} arrow size="lg" />
          <a href="#fleet" className="btn-outline !py-4"><Play className="h-4 w-4 fill-ink" aria-hidden="true" />{l.cta2}</a>
        </div>
      </Hero>

      <SearchBar
        action={p('cars')}
        typeLabel={dict.searchBar.carType}
        typeOptions={[{ value: '', label: dict.searchBar.allCategories }, { value: 'economy', label: dict.categories.economy }, { value: 'luxury', label: dict.categories.luxury }]}
        defaultType="luxury"
        pickupLabel={dict.searchBar.pickupDate}
        returnLabel={dict.searchBar.returnDate}
        locationLabel={dict.searchBar.pickupLocation}
        locationOptions={[{ value: 'city', label: dict.locations.city }, { value: 'airport', label: dict.locations.airport }, { value: 'hotel', label: dict.locations.hotel }]}
        submitLabel={dict.searchBar.submit}
      />

      <section id="fleet" className="container-x mt-8 scroll-mt-24">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {getByCategory('luxury').map((v, i) => (
            <VehicleCard key={v.id} v={toCardData(v)} locale={locale} labels={labels} variant="details" badge={v.brand} priority={i < 2} />
          ))}
        </div>
      </section>

      <section className="container-x mt-12">
        <h2 className="mb-6 flex items-center gap-4 text-2xl font-bold">
          <span aria-hidden="true" className="hidden h-px flex-1 bg-ink/40 sm:block" />
          <span className="mx-auto sm:mx-0">{l.whyTitle}</span>
          <span aria-hidden="true" className="hidden h-px flex-1 bg-ink/40 sm:block" />
        </h2>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {l.items.map((it, i) => {
            const Icon = icons[i];
            return (
              <li key={it.t} className={`flex flex-col items-center gap-1 px-4 text-center ${i > 0 ? 'lg:border-s lg:border-line' : ''}`}>
                <Icon className="h-10 w-10" strokeWidth={1.4} aria-hidden="true" />
                <p className="font-bold">{it.t}</p>
                <p className="text-sm text-body">{it.s}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="container-x mt-12">
        <div className="relative overflow-hidden rounded-2xl bg-ink text-white">
          <Img src="/images/hero/saidcars-marrakech.webp" alt="" fill sizes="100vw" className="object-cover opacity-60" />
          <div className="relative flex flex-col items-center gap-4 px-6 py-10 text-center">
            <p className="max-w-xl text-xl font-bold sm:text-2xl">{l.banner}</p>
            <WhatsAppButton message={dict.wa.generic} label={l.cta} arrow size="lg" />
          </div>
        </div>
      </section>

      <SeoSection title={l.seoTitle} paragraphs={l.seo} />
    </>
  );
}
