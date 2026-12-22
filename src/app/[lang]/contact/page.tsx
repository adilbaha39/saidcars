import type { Metadata } from 'next';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { Handshake } from 'lucide-react';
import { resolve } from '@/lib/page';
import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/config/site';
import { makeLabels } from '@/lib/labels';
import { breadcrumbSchema } from '@/lib/schema';
import { getAllVehicles, vehicleName } from '@/lib/vehicles';
import { Hero } from '@/components/Hero';
import { heroImageFor } from '@/lib/hero';
import { Img } from '@/components/Img';
import { JsonLd } from '@/components/JsonLd';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { CircleChecks } from '@/components/CheckList';
import { ContactForm } from '@/components/ContactForm';

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  const { locale, dict } = resolve(params.lang);
  return buildMetadata({ locale, path: 'contact', ...dict.meta.contact });
}

export default function ContactPage({ params }: { params: { lang: string } }) {
  const { locale, dict } = resolve(params.lang);
  const c = dict.contact;
  const labels = makeLabels(dict);

  const info = [
    { Icon: Phone, t: c.phone, v: siteConfig.phoneDisplay, s: c.phoneNote, dir: 'ltr' as const },
    { Icon: Mail, t: c.emailLabel, v: siteConfig.email, s: c.emailNote },
    { Icon: MapPin, t: c.addressLabel, v: c.addressValue, s: c.addressNote },
    { Icon: Clock, t: c.hoursLabel, v: c.hoursValue, s: c.hoursNote },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: dict.common.home, path: '' }, { name: c.title, path: 'contact' }], locale)} />
      <Hero image={heroImageFor(locale)} imageAlt="SAIDCARS" className="lg:min-h-[330px]">
        <p className="flex items-center gap-3 text-sm font-bold tracking-wide">{c.eyebrow}<span aria-hidden="true" className="hidden h-px w-24 bg-ink/50 sm:block" /></p>
        <h1 className="h-title mt-2">{c.title}</h1>
        <p className="mt-4 max-w-md text-base text-body sm:text-lg">{c.sub}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <WhatsAppButton message={dict.wa.generic} label={c.whatsapp} arrow />
          <a href={`mailto:${siteConfig.email}`} className="btn-outline"><Mail className="h-4 w-4" aria-hidden="true" />{c.email}</a>
        </div>
      </Hero>

      <section className="container-x mt-6">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {info.map(({ Icon, t, v, s, dir }) => (
            <li key={t} className="card flex items-center gap-4 p-4">
              <Icon className="h-9 w-9 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-sm font-bold">{t}</p>
                <p className="truncate text-sm font-semibold" dir={dir}>{v}</p>
                <p className="text-xs text-body">{s}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-x mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <div className="relative aspect-[16/8] overflow-hidden rounded-2xl">
            <Img src="/images/hero/saidcars-marrakech-contact.webp" alt="Marrakech" fill sizes="(min-width:1024px) 500px, 100vw" className="object-cover" />
            <p className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-black/60 px-4 py-3 text-sm font-semibold text-white"><MapPin className="h-4 w-4" aria-hidden="true" />{c.imageCaption}</p>
          </div>
          <h2 className="mt-6 text-2xl font-bold">{c.whyTitle}</h2>
          <CircleChecks items={c.why} className="mt-4" />
          <div className="mt-6 flex items-center gap-4 rounded-xl bg-soft p-5">
            <Handshake className="h-12 w-12 shrink-0" strokeWidth={1.3} aria-hidden="true" />
            <div><p className="font-bold">{c.satisfaction.t}</p><p className="text-sm text-body">{c.satisfaction.s}</p></div>
          </div>
        </div>

        <ContactForm
          copy={c.form}
          wa={labels.wa}
          categories={[
            { value: 'economy', label: dict.categoriesPlural.economy },
            { value: 'luxury', label: dict.categoriesPlural.luxury },
            { value: 'van', label: dict.categoriesPlural.van },
          ]}
          vehicles={getAllVehicles().map((v) => ({ value: v.id, label: vehicleName(v), category: v.category }))}
          locations={[
            { value: 'airport', label: dict.locations.airport },
            { value: 'city', label: dict.locations.city },
            { value: 'hotel', label: dict.locations.hotel },
            { value: 'other', label: dict.locations.other },
          ]}
        />
      </section>
    </>
  );
}
