import { ViewCarEvent } from '@/components/ViewCarEvent';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Briefcase, Cog, Fuel, Headset, MapPin, ShieldCheck, Gem, Users } from 'lucide-react';
import { resolve } from '@/lib/page';

import { buildMetadata } from '@/lib/seo';
import { fmt, formatNumber, localePath } from '@/lib/format';
import { makeLabels } from '@/lib/labels';
import { breadcrumbSchema, vehicleSchema } from '@/lib/schema';
import { getAllVehicles, getContent, getSimilar, getVehicle, seatsLabel, vehicleName } from '@/lib/vehicles';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Gallery } from '@/components/Gallery';
import { BookingPanel } from '@/components/BookingPanel';
import { DetailTabs } from '@/components/DetailTabs';
import { CircleChecks } from '@/components/CheckList';
import { VehicleCard } from '@/components/VehicleCard';
import { toCardData } from '@/components/cardData';
import { SectionTitle } from '@/components/SectionTitle';
import { JsonLd } from '@/components/JsonLd';
import { Img } from '@/components/Img';

export function generateStaticParams() {
  return getAllVehicles().map((v) => ({ slug: v.slug }));
}
export const dynamicParams = false;

export function generateMetadata({ params }: { params: { lang: string; slug: string } }): Metadata {
  const { locale, dict } = resolve(params.lang);
  const v = getVehicle(params.slug);
  if (!v) return {};
  const name = vehicleName(v);
  return buildMetadata({
    locale,
    path: `cars/${v.slug}`,
    title: fmt(dict.meta.vehicleTitle, { name }),
    description: fmt(dict.meta.vehicleDescription, {
      name, seats: seatsLabel(v), transmission: dict.transmission[v.transmission].toLowerCase(),
      fuel: dict.fuel[v.fuel].toLowerCase(), price: v.dailyPrice,
    }),
    image: v.images[0],
  });
}

export default function VehiclePage({ params }: { params: { lang: string; slug: string } }) {
  const { locale, dict } = resolve(params.lang);
  const v = getVehicle(params.slug);
  if (!v) notFound();
  const labels = makeLabels(dict);
  const name = vehicleName(v);
  const content = getContent(v, locale, dict);
  const d = dict.detail;
  const p = (x: string) => localePath(locale, x);
  const listPath = v.category === 'van' ? 'tourist-transport' : 'cars';
  const listLabel = v.category === 'van' ? dict.nav.tourist : d.breadcrumbCars;
  const priceText = `${formatNumber(v.dailyPrice, locale)} ${dict.common.currency}`;
  const whyIcons = [Gem, Headset, MapPin, ShieldCheck];

  const specs = [
    { Icon: Users, text: `${seatsLabel(v)} ${dict.common.seats}`, label: d.seats },
    { Icon: Cog, text: dict.transmission[v.transmission], label: d.transmission },
    { Icon: Fuel, text: dict.fuel[v.fuel], label: d.fuel },
    { Icon: Briefcase, text: `${v.luggage} ${dict.common.luggage}`, label: d.luggage },
  ];

  return (
    <>
      <ViewCarEvent name={name} slug={v.slug} category={v.category} />
      <JsonLd data={breadcrumbSchema([{ name: dict.common.home, path: '' }, { name: listLabel, path: listPath }, { name, path: `cars/${v.slug}` }], locale)} />
      <JsonLd data={vehicleSchema(v, name, content.description, locale)} />

      <div className="container-x pt-4">
        <Breadcrumbs homeHref={p('')} homeLabel={dict.common.home} label={dict.common.breadcrumb} items={[{ label: listLabel, href: p(listPath) }, { label: name }]} />
      </div>

      <section className="container-x mt-4 grid gap-8 lg:grid-cols-[1.1fr_1fr]">
        <Gallery
          images={v.images}
          alts={v.images.map((_, i) => fmt(dict.common.photoN, { name, n: i + 1 }))}
          thumbLabels={v.images.map((_, i) => fmt(d.galleryThumb, { n: i + 1 }))}
          prev={d.galleryPrev}
          next={d.galleryNext}
        />
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{name}</h1>
          <p className="mt-3 font-medium">{content.tagline}</p>
          <ul className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-soft p-4 text-sm font-medium sm:grid-cols-4">
            {specs.map(({ Icon, text, label }) => (
              <li key={label} className="flex items-center gap-2" title={label}><Icon className="h-5 w-5 shrink-0" aria-hidden="true" />{text}</li>
            ))}
          </ul>
          <div className="mt-4">
            <BookingPanel
              priceText={priceText}
              perDay={dict.common.perDay}
              priceFrom={d.priceFrom}
              perks={d.perks}
              pickupLabel={d.pickupDate}
              returnLabel={d.returnDate}
              cta={dict.common.whatsappBook}
              wa={labels.wa}
              vehicleName={name}
              categoryLabel={dict.categories[v.category]}
              availabilityText={dict.availability[v.availability]}
            />
          </div>
        </div>
      </section>

      <section className="container-x mt-10">
        <DetailTabs
          labels={d.tabs}
          description={
            <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr_1fr]">
              <div>
                <h2 className="text-xl font-bold">{content.tagline}</h2>
                <p className="mt-3 text-sm leading-relaxed text-body sm:text-base">{content.description}</p>
                <CircleChecks items={content.features} className="mt-5" />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Img src="/images/hero/saidcars-marrakech.webp" alt="" fill sizes="(min-width:1024px) 30vw, 100vw" className="object-cover" />
              </div>
              <div>
                <h2 className="text-xl font-bold">{dict.why.title}</h2>
                <ul className="mt-4 space-y-4">
                  {dict.why.items.map((it, i) => {
                    const Icon = whyIcons[i];
                    return (
                      <li key={it.t} className="flex items-start gap-3">
                        <Icon className="h-8 w-8 shrink-0" strokeWidth={1.4} aria-hidden="true" />
                        <div><p className="text-sm font-bold">{it.t}</p><p className="text-xs text-body">{it.s}</p></div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          }
          features={
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h2 className="text-xl font-bold">{d.specsTitle}</h2>
                <dl className="mt-4 divide-y divide-line rounded-xl border border-line text-sm">
                  {specs.map(({ label, text }) => (
                    <div key={label} className="flex justify-between gap-4 px-4 py-3"><dt className="text-body">{label}</dt><dd className="font-semibold">{text}</dd></div>
                  ))}
                </dl>
              </div>
              <div>
                <h2 className="text-xl font-bold">{d.featuresTitle}</h2>
                <CircleChecks items={content.features} className="mt-4" />
              </div>
            </div>
          }
          conditions={
            <div className="max-w-2xl">
              <h2 className="text-xl font-bold">{d.conditionsTitle}</h2>
              <CircleChecks items={d.conditions} className="mt-4" />
              <p className="mt-4 text-sm text-body">{d.conditionsNote}</p>
            </div>
          }
        />
      </section>

      <section className="container-x mt-14">
        <SectionTitle title={d.similar} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {getSimilar(v, 4).map((s) => (
            <VehicleCard key={s.id} v={toCardData(s)} locale={locale} labels={labels} variant="details" />
          ))}
        </div>
        <p className="mt-6 text-center">
          <Link href={p(listPath)} className="inline-flex items-center gap-1 text-sm font-semibold hover:underline">
            {dict.common.viewAll}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </p>
      </section>
    </>
  );
}
