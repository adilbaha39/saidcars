'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe, Menu, X } from 'lucide-react';
import type { Locale } from '@/types';
import { locales, localeNames } from '@/i18n/config';
import { localePath } from '@/lib/format';
import { toInternal } from '@/config/slugs';
import { Logo } from './Logo';
import { WhatsAppIcon } from './icons';

interface Props {
  locale: Locale;
  nav: Record<'home' | 'cars' | 'about' | 'contact' | 'allCars' | 'economy' | 'luxury' | 'tourist', string>;
  labels: { openMenu: string; closeMenu: string; language: string; whatsappBook: string };
  waHref: string;
}

export function Header({ locale, nav, labels, waHref }: Props) {
  const pathname = usePathname() ?? '';
  const raw = pathname.replace(/^\/(fr|en|ar|es)(?=\/|$)/, '').replace(/^\/+|\/+$/g, '');
  let decoded = raw;
  try { decoded = decodeURIComponent(raw); } catch { /* keep raw */ }
  // Works whether the browser path is the public slug or the internal route
  const internal = toInternal(locale, decoded) ?? decoded;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [carsOpen, setCarsOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const carsRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setCarsOpen(false);
    setLangOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (carsRef.current && !carsRef.current.contains(e.target as Node)) setCarsOpen(false);
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCarsOpen(false);
        setLangOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const p = (path: string) => localePath(locale, path);
  const isActive = (path: string) => (path === '' ? internal === '' : internal === path || internal.startsWith(`${path}/`));
  const carsActive = ['cars', 'economy-cars', 'luxury-cars', 'tourist-transport'].some((x) => isActive(x));
  const linkCls = (active: boolean) =>
    `relative py-1 text-sm font-medium after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-ink ${active ? 'after:block' : 'after:hidden'} hover:after:block`;

  const carLinks = [
    { href: p('cars'), label: nav.allCars },
    { href: p('economy-cars'), label: nav.economy },
    { href: p('luxury-cars'), label: nav.luxury },
    { href: p('tourist-transport'), label: nav.tourist },
  ];

  const switchHref = (l: Locale) => localePath(l, internal);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="container-x flex items-center justify-between gap-4 py-2.5">
        <Logo locale={locale} />

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          <Link href={p('')} className={linkCls(isActive(''))} aria-current={isActive('') ? 'page' : undefined}>{nav.home}</Link>
          <div className="relative" ref={carsRef}>
            <button type="button" className={`${linkCls(carsActive)} inline-flex items-center gap-1`} aria-expanded={carsOpen} aria-haspopup="true" onClick={() => setCarsOpen((o) => !o)}>
              {nav.cars}
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </button>
            {carsOpen && (
              <ul className="absolute start-0 top-full z-50 mt-2 w-60 rounded-lg border border-line bg-white py-2 shadow-lg">
                {carLinks.map((l) => (
                  <li key={l.href}><Link href={l.href} className="block px-4 py-2 text-sm hover:bg-soft">{l.label}</Link></li>
                ))}
              </ul>
            )}
          </div>
          <Link href={p('about')} className={linkCls(isActive('about'))} aria-current={isActive('about') ? 'page' : undefined}>{nav.about}</Link>
          <Link href={p('contact')} className={linkCls(isActive('contact'))} aria-current={isActive('contact') ? 'page' : undefined}>{nav.contact}</Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="relative hidden sm:block" ref={langRef}>
            <button type="button" onClick={() => setLangOpen((o) => !o)} aria-expanded={langOpen} aria-haspopup="true" aria-label={labels.language} className="inline-flex items-center gap-1.5 rounded-full bg-soft px-3 py-2 text-sm font-semibold">
              <Globe className="h-4 w-4" aria-hidden="true" />
              <span>{locale.toUpperCase()}</span>
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </button>
            {langOpen && (
              <ul className="absolute end-0 top-full z-50 mt-2 w-40 rounded-lg border border-line bg-white py-2 shadow-lg">
                {locales.map((l) => (
                  <li key={l}>
                    <Link href={switchHref(l)} hrefLang={l} lang={l} className={`block px-4 py-2 text-sm hover:bg-soft ${l === locale ? 'font-bold' : ''}`}>
                      {localeNames[l]}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-green hidden !px-4 text-xs sm:inline-flex lg:text-sm">
            <WhatsAppIcon className="h-5 w-5" />
            <span>{labels.whatsappBook}</span>
          </a>

          <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line lg:hidden" aria-expanded={mobileOpen} aria-controls="mobile-menu" aria-label={mobileOpen ? labels.closeMenu : labels.openMenu} onClick={() => setMobileOpen((o) => !o)}>
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-menu" className="max-h-[calc(100vh-64px)] overflow-y-auto border-t border-line bg-white lg:hidden">
          <nav aria-label="Mobile" className="container-x flex flex-col py-3">
            <Link href={p('')} className="py-3 text-base font-semibold">{nav.home}</Link>
            <p className="pt-3 text-base font-semibold">{nav.cars}</p>
            <ul className="mb-1 ms-3 border-s border-line ps-4">
              {carLinks.map((l) => (
                <li key={l.href}><Link href={l.href} className="block py-2 text-sm text-body">{l.label}</Link></li>
              ))}
            </ul>
            <Link href={p('about')} className="py-3 text-base font-semibold">{nav.about}</Link>
            <Link href={p('contact')} className="py-3 text-base font-semibold">{nav.contact}</Link>
            <ul className="mt-2 flex flex-wrap gap-2 border-t border-line pt-4" aria-label={labels.language}>
              {locales.map((l) => (
                <li key={l}>
                  <Link href={switchHref(l)} hrefLang={l} lang={l} className={`rounded-full border px-4 py-2 text-sm ${l === locale ? 'border-ink bg-ink text-white' : 'border-line'}`}>
                    {localeNames[l]}
                  </Link>
                </li>
              ))}
            </ul>
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-green mt-4 py-3">
              <WhatsAppIcon className="h-5 w-5" />
              {labels.whatsappBook}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
