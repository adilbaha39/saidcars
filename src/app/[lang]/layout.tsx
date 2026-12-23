import type { Metadata, Viewport } from 'next';
import { Montserrat, Noto_Sans_Arabic } from 'next/font/google';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import '../globals.css';
import { siteConfig } from '@/config/site';
import { isLocale, localeDir, locales } from '@/i18n/config';
import { getDictionary } from '@/i18n';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { organizationSchema } from '@/lib/schema';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { JsonLd } from '@/components/JsonLd';
import { Analytics } from '@/components/Analytics';
import { GoogleTagManager } from '@/components/GoogleTagManager';
import { TrackClicks } from '@/components/TrackClicks';

const montserrat = Montserrat({ subsets: ['latin', 'latin-ext'], variable: '--font-montserrat', display: 'swap' });
const arabic = Noto_Sans_Arabic({ subsets: ['arabic'], variable: '--font-arabic', display: 'swap' });

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#ffffff' };

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  icons: { icon: [{ url: '/favicon.png', type: 'image/png', sizes: '256x256' }] },
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default function LocaleLayout({ children, params }: { children: ReactNode; params: { lang: string } }) {
  if (!isLocale(params.lang)) notFound();
  const locale = params.lang;
  const dict = getDictionary(locale);
  const waGeneric = buildWhatsAppUrl(dict.wa.generic);

  return (
    <html lang={locale} dir={localeDir[locale]} className={`${montserrat.variable} ${arabic.variable}`}>
      <body>
        <GoogleTagManager />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-2 focus:top-2 focus:z-[60] focus:rounded focus:bg-white focus:px-3 focus:py-2">
          {dict.common.skip}
        </a>
        <Header
          locale={locale}
          nav={dict.nav}
          labels={{ openMenu: dict.common.openMenu, closeMenu: dict.common.closeMenu, language: dict.common.language, whatsappBook: dict.common.whatsappBook }}
          waHref={waGeneric}
        />
        <main id="main">{children}</main>
        <Footer locale={locale} dict={dict} />
        <FloatingWhatsApp message={dict.wa.generic} label={dict.common.whatsappFloat} />
        <JsonLd data={organizationSchema(locale)} />
        <Analytics />
        <TrackClicks />
      </body>
    </html>
  );
}
