import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Calendar, Car, Gem, Handshake, Headset, Heart, MapPin, MessageSquare, ShieldCheck, Tag, Sparkles, Globe } from 'lucide-react';
import { resolve } from '@/lib/page';
import { buildMetadata } from '@/lib/seo';
import { localePath } from '@/lib/format';

import { breadcrumbSchema } from '@/lib/schema';
import { Hero } from '@/components/Hero';
import { heroImageFor } from '@/lib/hero';
import { Img } from '@/components/Img';
import { JsonLd } from '@/components/JsonLd';
import { WhatsAppButton } from '@/components/WhatsAppButton';

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  const { locale, dict } = resolve(params.lang);
  return buildMetadata({ locale, path: 'about', ...dict.meta.about });
}

export default function AboutPage({ params }: { params: { lang: string } }) {
  const { locale, dict } = resolve(params.lang);
  const a = dict.about;
  const p = (x: string) => localePath(locale, x);
  const cardIcons = [ShieldCheck, Headset, Car, Tag];
  const factIcons = [MapPin, Globe, MessageSquare, Calendar];
  const valueIcons = [Gem, Handshake, Sparkles, Heart];

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: dict.common.home, path: '' }, { name: a.title, path: 'about' }], locale)} />
      <Hero image={heroImageFor(locale)} imageAlt="SAIDCARS" className="lg:min-h-[260px]">
        <p className="flex items-center gap-3 text-sm font-bold tracking-wide">{a.eyebrow}<span aria-hidden="true" className="hidden h-px w-24 bg-ink/50 sm:block" /></p>
        <h1 className="h-title mt-2">{a.title}</h1>
        <p className="mt-4 max-w-md text-lg text-body">{a.sub}</p>
        <span aria-hidden="true" className="mt-5 block h-0.5 w-24 bg-ink" />
      </Hero>

      <section className="container-x mt-10 grid items-center gap-8 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold">{a.whoTitle}</h2>
          <p className="mt-4 leading-relaxed text-body">{a.p1}</p>
          <p className="mt-3 leading-relaxed text-body">{a.p2}</p>
          <Link href={p('cars')} className="btn-black mt-6 !px-6">{a.cta}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /></Link>
        </div>
        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
          <Img src="/images/hero/saidcars-marrakech-about.webp" alt="Marrakech" fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover" />
          <p className="absolute bottom-4 end-5 text-2xl font-bold italic text-white drop-shadow sm:text-3xl">{a.imageCaption}</p>
        </div>
      </section>

      <section className="container-x mt-8">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {a.cards.map((c, i) => {
            const Icon = cardIcons[i];
            return (
              <li key={c.t} className="card flex items-center gap-3 p-4">
                <Icon className="h-9 w-9 shrink-0" strokeWidth={1.4} aria-hidden="true" />
                <div><p className="text-sm font-bold">{c.t}</p><p className="text-xs text-body">{c.s}</p></div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="container-x mt-5">
        <ul className="grid gap-4 rounded-xl bg-soft p-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {a.facts.map((f, i) => {
            const Icon = factIcons[i];
            return (
              <li key={f.t} className={`flex items-center gap-4 lg:justify-center ${i > 0 ? 'lg:border-s lg:border-line' : ''}`}>
                <Icon className="h-9 w-9 shrink-0" strokeWidth={1.4} aria-hidden="true" />
                <div><p className="text-xl font-extrabold">{f.t}</p><p className="text-xs text-body">{f.s}</p></div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="container-x mt-10 grid items-center gap-8 lg:grid-cols-[1fr_1.1fr]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
          <Img src="/images/hero/saidcars-dashboard.webp" alt="" fill sizes="(min-width:1024px) 560px, 100vw" className="object-cover" />
        </div>
        <div>
          <p className="flex items-center gap-3 text-sm font-bold tracking-wide">{a.missionEyebrow}<span aria-hidden="true" className="hidden h-px w-24 bg-ink/50 sm:block" /></p>
          <h2 className="mt-1 text-3xl font-bold">{a.missionTitle}</h2>
          <p className="mt-3 leading-relaxed text-body">{a.missionText}</p>
          <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {a.values.map((t, i) => {
              const Icon = valueIcons[i];
              return (
                <li key={t} className="flex flex-col items-center gap-2 text-center text-sm font-semibold">
                  <Icon className="h-9 w-9" strokeWidth={1.4} aria-hidden="true" />{t}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="container-x mt-12">
        <h2 className="text-2xl font-bold">{a.servicesTitle}</h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {a.services.map((s, i) => (
            <li key={s.t} className="card p-5">
              <h3 className="font-bold">{s.t}</h3>
              <p className="mt-1 text-sm text-body">{s.s}</p>
              <Link href={p(['economy-cars', 'luxury-cars', 'tourist-transport'][i])} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold hover:underline">
                {dict.common.learnMore}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-x mt-12">
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-soft p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-2xl font-bold">{a.ctaTitle}</h2>
            <p className="mt-1 text-body">{a.ctaText}</p>
          </div>
          <WhatsAppButton message={dict.wa.generic} label={dict.common.whatsappBook} arrow size="lg" />
        </div>
      </section>
    </>
  );
}
