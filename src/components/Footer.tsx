import Link from 'next/link';
import { ChevronRight, Facebook, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import type { Locale } from '@/types';
import type { Dictionary } from '@/i18n';
import { siteConfig } from '@/config/site';
import { fmt, localePath } from '@/lib/format';
import { Logo } from './Logo';
import { TikTokIcon } from './icons';

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const f = dict.footer;
  const p = (path: string) => localePath(locale, path);
  const quick = [
    { href: p(''), label: dict.nav.home },
    { href: p('cars'), label: dict.nav.cars },
    { href: p('about'), label: dict.nav.about },
    { href: p('contact'), label: dict.nav.contact },
  ];
  const services = [
    { href: p('cars'), label: f.svcRental },
    { href: p('tourist-transport'), label: f.svcAirport },
    { href: p('contact'), label: f.svcLong },
    { href: p('luxury-cars'), label: f.svcVip },
  ];
  const social = [
    { url: siteConfig.social.facebook, Icon: Facebook, name: 'Facebook' },
    { url: siteConfig.social.instagram, Icon: Instagram, name: 'Instagram' },
    { url: siteConfig.social.youtube, Icon: Youtube, name: 'YouTube' },
    { url: siteConfig.social.tiktok, Icon: TikTokIcon, name: 'TikTok' },
  ].filter((s) => s.url);

  const col = 'text-sm font-bold';
  const li = 'inline-flex items-center gap-1.5 py-1 text-xs text-body hover:text-ink hover:underline';

  return (
    <footer className="mt-16 border-t border-line bg-white">
      <div className="container-x grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr_1fr]">
        <div><Logo locale={locale} /></div>
        <nav aria-label={f.quickLinks}>
          <h2 className={col}>{f.quickLinks}</h2>
          <ul className="mt-2">
            {quick.map((l) => (
              <li key={l.label}><Link href={l.href} className={li}><ChevronRight className="h-3 w-3 rtl:rotate-180" aria-hidden="true" />{l.label}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label={f.services}>
          <h2 className={col}>{f.services}</h2>
          <ul className="mt-2">
            {services.map((l) => (
              <li key={l.label}><Link href={l.href} className={li}><ChevronRight className="h-3 w-3 rtl:rotate-180" aria-hidden="true" />{l.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className={col}>{f.contact}</h2>
          <ul className="mt-2 space-y-2 text-xs text-body">
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 shrink-0" aria-hidden="true" /><span dir="ltr">{siteConfig.phoneDisplay}</span></li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />{f.address}</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 shrink-0" aria-hidden="true" /><a href={`mailto:${siteConfig.email}`} className="hover:underline">{siteConfig.email}</a></li>
          </ul>
        </div>
        {social.length > 0 && (
          <div>
            <h2 className={col}>{f.follow}</h2>
            <ul className="mt-3 flex gap-4">
              {social.map(({ url, Icon, name }) => (
                <li key={name}>
                  <a href={url} target="_blank" rel="noopener noreferrer" aria-label={name} className="text-ink hover:opacity-70"><Icon className="h-5 w-5" /></a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-2 py-4 text-[11px] text-body sm:flex-row sm:items-center sm:justify-between">
          <p><strong className="text-ink">{fmt(f.rights, { year: new Date().getFullYear() })}</strong> | {f.tagline}</p>
          <ul className="flex flex-wrap gap-x-3 gap-y-1">
            <li><Link href={p('legal/privacy')} className="hover:underline">{f.privacy}</Link></li>
            <li><Link href={p('legal/terms')} className="hover:underline">{f.terms}</Link></li>
            <li><Link href={p('site-map')} className="hover:underline">{f.siteMap}</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
