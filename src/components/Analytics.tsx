import Script from 'next/script';
import { siteConfig } from '@/config/site';

/** Google Analytics 4 loaded directly. Renders nothing until NEXT_PUBLIC_GA_ID is set.
 * Leave it empty when GA4 is already configured inside Google Tag Manager (avoids double counting). */
export function Analytics() {
  const id = siteConfig.gaId;
  if (!id) return null;
  return (
    <>
      <Script src={'https://www.googletagmanager.com/gtag/js?id=' + id} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${id}');`}
      </Script>
    </>
  );
}
