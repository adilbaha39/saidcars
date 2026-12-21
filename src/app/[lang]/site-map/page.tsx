import type { Metadata } from 'next';
import Link from 'next/link';
import { resolve } from '@/lib/page';
import { buildMetadata } from '@/lib/seo';
import { localePath } from '@/lib/format';
import { getAllVehicles, vehicleName } from '@/lib/vehicles';

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  const { locale, dict } = resolve(params.lang);
  return buildMetadata({ locale, path: 'site-map', ...dict.meta.siteMap });
}

export default function SiteMapPage({ params }: { params: { lang: string } }) {
  const { locale, dict } = resolve(params.lang);
  const p = (x: string) => localePath(locale, x);
  const pages = [
    { href: p(''), label: dict.nav.home },
    { href: p('cars'), label: dict.nav.cars },
    { href: p('economy-cars'), label: dict.nav.economy },
    { href: p('luxury-cars'), label: dict.nav.luxury },
    { href: p('tourist-transport'), label: dict.nav.tourist },
    { href: p('about'), label: dict.nav.about },
    { href: p('contact'), label: dict.nav.contact },
    { href: p('legal/privacy'), label: dict.footer.privacy },
    { href: p('legal/terms'), label: dict.footer.terms },
  ];
  return (
    <div className="container-x py-12">
      <h1 className="text-3xl font-bold">{dict.legal.siteMapTitle}</h1>
      <ul className="mt-6 space-y-2">
        {pages.map((x) => <li key={x.href}><Link href={x.href} className="font-semibold hover:underline">{x.label}</Link></li>)}
      </ul>
      <h2 className="mt-8 text-xl font-bold">{dict.nav.allCars}</h2>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {getAllVehicles().map((v) => <li key={v.id}><Link href={p(`cars/${v.slug}`)} className="text-sm hover:underline">{vehicleName(v)}</Link></li>)}
      </ul>
    </div>
  );
}
