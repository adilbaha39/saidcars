import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Headset, MapPin, Plane, ShieldCheck, Tag } from 'lucide-react';
import { resolve } from '@/lib/page';
import { buildMetadata } from '@/lib/seo';
import { localePath } from '@/lib/format';
import { makeLabels } from '@/lib/labels';
import { getByCategory, getFeatured } from '@/lib/vehicles';

import { Hero } from '@/components/Hero';
import { heroImageFor } from '@/lib/hero';
import { InlineChecks } from '@/components/CheckList';
import { SearchBar } from '@/components/SearchBar';
import { SectionTitle } from '@/components/SectionTitle';
import { TrustStrip } from '@/components/TrustStrip';
import { VehicleSection } from '@/components/VehicleSection';
import { PromoBanner } from '@/components/PromoBanner';
import { HomeSeo } from '@/components/HomeSeo';
import { Img } from '@/components/Img';

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  const { locale, dict } = resolve(params.lang);
  return buildMetadata({ locale, ...dict.meta.home });
}

export default function HomePage({ params }: { params: { lang: string } }) {
  const { locale, dict } = resolve(params.lang);
  const h = dict.home;
  const labels = makeLabels(dict);
  const p = (x: string) => localePath(locale, x);

  const tiles = [
    { href: p('economy-cars'), ...h.tiles.economy, img: [...getByCategory('economy')].sort((a, b) => a.dailyPrice - b.dailyPrice)[0].images[0] },
    { href: p('luxury-cars'), ...h.tiles.luxury, img: getByCategory('luxury')[0].images[0] },
    { href: p('tourist-transport'), ...h.tiles.tourist, img: '/images/vehicles/placeholder-van.svg' },
    { href: p('cars'), ...h.tiles.all, img: '/images/hero/saidcars-fleet.webp' },
  ];

  return (
    <>
      <Hero image={heroImageFor(locale)} imageAlt="Location voiture Marrakech – SAIDCARS" className="lg:min-h-[420px]">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <MapPin className="h-5 w-5" aria-hidden="true" />
          {h.location}
          <span aria-hidden="true" className="hidden h-px w-24 bg-ink/50 sm:block" />
        </p>
        <h1 className="h-title mt-3">
          {h.h1a}
          <br />
          <span className="text-slate-900">{h.h1b}</span>
        </h1>
        <p className="mt-4 max-w-md text-xl text-body sm:text-2xl">{h.sub}</p>
        <InlineChecks items={h.checks} />
        <Link href={p('cars')} className="btn-black mt-7 !px-6 !py-3.5">
          {h.cta}
          <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
        </Link>
      </Hero>

      <SearchBar
        action={p('cars')}
        typeLabel={dict.searchBar.chooseCar}
        typeOptions={[
          { value: '', label: dict.searchBar.allVehicles },
          { value: 'economy', label: dict.categoriesPlural.economy },
          { value: 'luxury', label: dict.categoriesPlural.luxury },
        ]}
        pickupLabel={dict.searchBar.pickupDate}
        returnLabel={dict.searchBar.returnDate}
        locationLabel={dict.searchBar.pickupLocation}
        locationOptions={[
          { value: 'airport', label: dict.locations.airport },
          { value: 'city', label: dict.locations.city },
          { value: 'hotel', label: dict.locations.hotel },
        ]}
        submitLabel={dict.searchBar.submit}
      />

      <section className="container-x mt-12">
        <SectionTitle eyebrow={h.fleetEyebrow} title={h.fleetTitle} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tiles.map((t) => (
            <li key={t.href} className="card overflow-hidden shadow-sm">
              <Link href={t.href} className="group block">
                <div className="relative aspect-[16/9] bg-white">
                  <Img src={t.img} alt="" fill sizes="(min-width:1024px) 300px, 50vw" className="object-contain p-1" />
                </div>
                <div className="flex items-center justify-between gap-2 p-4">
                  <div>
                    <h3 className="font-bold">{t.t}</h3>
                    <p className="text-sm text-body">{t.s}</p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink group-hover:bg-ink group-hover:text-white">
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-x mt-10" aria-label={dict.why.title}>
        <TrustStrip
          items={[
            { icon: ShieldCheck, ...h.trust[0] },
            { icon: Headset, ...h.trust[1] },
            { icon: Plane, ...h.trust[2] },
            { icon: Tag, ...h.trust[3] },
          ]}
        />
      </section>

      <VehicleSection title={dict.sections.featuredTitle} sub={dict.sections.featuredSub} vehicles={getFeatured(4)} locale={locale} labels={labels} viewAllHref={p('cars')} viewAllLabel={dict.common.viewAll} />
      <VehicleSection title={dict.sections.economyTitle} sub={dict.sections.economySub} vehicles={getByCategory('economy').slice(0, 4)} locale={locale} labels={labels} viewAllHref={p('economy-cars')} viewAllLabel={dict.common.viewAll} />
      <VehicleSection title={dict.sections.luxuryTitle} sub={dict.sections.luxurySub} vehicles={getByCategory('luxury').slice(0, 4)} locale={locale} labels={labels} viewAllHref={p('luxury-cars')} viewAllLabel={dict.common.viewAll} />
      <VehicleSection title={dict.sections.touristTitle} sub={dict.sections.touristSub} vehicles={getByCategory('van')} locale={locale} labels={labels} viewAllHref={p('tourist-transport')} viewAllLabel={dict.common.viewAll} cols={3} />

      <PromoBanner title={h.promoTitle} text={h.promoText} image="/images/hero/saidcars-marrakech.webp">
        <Link href={p('about')} className="btn-black !px-6">
          {dict.common.learnMore}
          <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
        </Link>
      </PromoBanner>

      <HomeSeo locale={locale} rich={h.rich} />
    </>
  );
}
