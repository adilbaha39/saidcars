import { NextResponse, type NextRequest } from 'next/server';
import { defaultLocale, isLocale } from '@/i18n/config';
import { toInternal, toPublic } from '@/config/slugs';

/**
 * 1. Paths without a language prefix go to the default language (French).
 * 2. Localized keyword slugs are rewritten to the internal route (URL stays the same).
 * 3. Internal route names (e.g. /fr/cars) are redirected (308) to the keyword URL to avoid duplicates.
 */
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const parts = pathname.split('/').filter(Boolean);
  const first = parts[0] ?? '';

  if (!isLocale(first)) {
    const url = req.nextUrl.clone();
    url.pathname = `/${defaultLocale}${pathname === '/' ? '' : pathname}`;
    return NextResponse.redirect(url, 308);
  }

  const rest = parts.slice(1).join('/');
  if (!rest) return NextResponse.next();

  let decoded = rest;
  try { decoded = decodeURIComponent(rest); } catch { /* keep raw */ }

  const internal = toInternal(first, decoded);
  if (internal !== null) {
    const url = req.nextUrl.clone();
    url.pathname = `/${first}/${internal}`;
    return NextResponse.rewrite(url);
  }

  const pub = toPublic(first, decoded);
  if (pub !== decoded) {
    const url = req.nextUrl.clone();
    url.pathname = `/${first}/${pub}`;
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next|api|images|favicon.svg|robots.txt|sitemap.xml|.*\\..*).*)'],
};
