import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Bus, Compass, Mountain, Plane, Play, ShieldCheck, Sun, Users } from 'lucide-react';
import { resolve } from '@/lib/page';
import { buildMetadata } from '@/lib/seo';
import { localePath } from '@/lib/format';
import { makeLabels } from '@/lib/labels';
import { breadcrumbSchema } from '@/lib/schema';
import { getByCategory } from '@/lib/vehicles';
import { Hero } from '@/components/Hero';
import { InlineChecks, CircleChecks } from '@/components/CheckList';
import { SearchBar } from '@/components/SearchBar';
import { VehicleCard } from '@/components/VehicleCard';
import { toCardData } from '@/components/cardData';
import { SeoSection } from '@/components/SeoSection';
import { JsonLd } from '@/components/JsonLd';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { Img } from '@/components/Img';

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  const { locale, dict } = resolve(params.lang);
  return buildMetadata({ locale, path: 'tourist-transport', ...dict.meta.tourist });
}

export default function TouristPage({ params }: { params: { lang: string } }) {
  const { locale, dict } = resolve(params.lang);
  const t = dict.tourist;
  const labels = makeLabels(dict);
  const p = (x: string) => localePath(locale, x);
  const svcIcons = [Plane, Users, Compass];
  const hlIcons = [Mountain, Sun, ShieldCheck];

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: dict.common.home, path: '' }, { name: t.title, path: 'tourist-transport' }], locale)} />
      <Hero image="/images/hero/hero-van.svg" imageAlt={t.title} className="lg:min-h-[340px]">
        <p className="flex items-center gap-2 text-sm font-semibold"><Bus className="h-6 w-6" aria-hidden="true" />{t.title}<span aria-hidden="true" className="hidden h-px w-24 bg-ink/50 sm:block" /></p>
        <h1 className="h-title mt-3">{t.title}</h1>
        <p className="mt-4 max-w-md text-lg font-medium">{t.sub}</p>
        <InlineChecks items={t.checks} />
        <div className="mt-6 flex flex-wrap gap-3">
          <WhatsAppButton message={dict.wa.generic} label={t.cta} arrow size="lg" />
          <a href="#services" className="btn-outline !py-4"><Play className="h-4 w-4 fill-ink" aria-hidden="true" />{t.cta2}</a>
        </div>
      </Hero>

      <SearchBar
        action={p('contact')}
        typeLabel={dict.searchBar.vehicleType}
        typeOptions={[{ value: 'van', label: dict.categories.van }]}
        typeIcon="bus"
        defaultType="van"
        pickupLabel={dict.searchBar.pickupDate}
        returnLabel={dict.searchBar.returnDate}
        locationLabel={dict.searchBar.pickupLocation}
        locationOptions={[{ value: 'city', label: dict.locations.city }, { value: 'airport', label: dict.locations.airport }, { value: 'hotel', label: dict.locations.hotel }]}
        submitLabel={dict.searchBar.submit}
      />

      <section className="container-x mt-10 grid gap-8 lg:grid-cols-[0.8fr_2fr]">
        <div>
          <h2 className="text-2xl font-bold">{t.vehiclesTitle}</h2>
          <p className="mt-2 text-sm text-body">{t.vehiclesText}</p>
          <CircleChecks items={t.bullets} className="mt-5" />
          <Link href={p('contact')} className="btn-black mt-6 !px-6">{t.allVehicles}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /></Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {getByCategory('van').map((v) => (
            <VehicleCard key={v.id} v={toCardData(v)} locale={locale} labels={labels} variant="details" />
          ))}
        </div>
      </section>

      <section id="services" className="container-x mt-14 scroll-mt-24">
        <h2 className="text-2xl font-bold">{t.servicesTitle}</h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {t.services.map((s, i) => {
            const Icon = svcIcons[i];
            return (
              <li key={s.t} className="card p-5">
                <Icon className="h-9 w-9" strokeWidth={1.4} aria-hidden="true" />
                <h3 className="mt-3 font-bold">{s.t}</h3>
                <p className="mt-1 text-sm text-body">{s.s}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="container-x mt-12">
        <div className="card overflow-hidden lg:grid lg:grid-cols-[1fr_1.1fr]">
          <div className="relative aspect-[16/10] lg:aspect-auto">
            <Img src="/images/hero/saidcars-kasbah.webp" alt="" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div className="p-6 sm:p-8">
            <h2 className="text-2xl font-bold">{t.destTitle}</h2>
            <p className="mt-2 text-sm text-body">{t.destText}</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {t.destinations.map((d) => (
                <li key={d.t}><p className="text-sm font-bold">{d.t}</p><p className="text-xs text-body">{d.s}</p></li>
              ))}
            </ul>
            <ul className="mt-5 grid grid-cols-3 gap-3 border-t border-line pt-5">
              {t.highlights.map((h, i) => {
                const Icon = hlIcons[i];
                return <li key={h} className="flex flex-col items-center gap-1 text-center text-xs font-medium"><Icon className="h-8 w-8" strokeWidth={1.4} aria-hidden="true" />{h}</li>;
              })}
            </ul>
            <div className="mt-5"><WhatsAppButton message={dict.wa.generic} label={t.reserve} arrow size="lg" /></div>
          </div>
        </div>
      </section>

      <SeoSection title={t.seoTitle} paragraphs={t.seo} />
    </>
  );
}
