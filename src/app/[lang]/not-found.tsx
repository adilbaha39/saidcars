'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getDictionary } from '@/i18n';
import { isLocale } from '@/i18n/config';

export default function NotFound() {
  const seg = (usePathname() ?? '').split('/')[1] ?? '';
  const locale = isLocale(seg) ? seg : 'fr';
  const l = getDictionary(locale).legal;
  return (
    <div className="container-x py-24 text-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="mt-3 text-xl font-semibold">{l.notFoundTitle}</p>
      <p className="mt-2 text-body">{l.notFoundText}</p>
      <Link href={`/${locale}`} className="btn-black mt-6">{l.notFoundCta}</Link>
    </div>
  );
}
