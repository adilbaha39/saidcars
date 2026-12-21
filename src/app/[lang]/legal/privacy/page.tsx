import type { Metadata } from 'next';
import { resolve } from '@/lib/page';
import { buildMetadata } from '@/lib/seo';
import { fmt } from '@/lib/format';
import { siteConfig } from '@/config/site';

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  const { locale, dict } = resolve(params.lang);
  return buildMetadata({ locale, path: 'legal/privacy', ...dict.meta.privacy });
}

export default function PrivacyPage({ params }: { params: { lang: string } }) {
  const { dict } = resolve(params.lang);
  return (
    <div className="container-x max-w-3xl py-12">
      <h1 className="text-3xl font-bold">{dict.legal.privacyTitle}</h1>
      {dict.legal.privacy.map((t) => (
        <p key={t.slice(0, 20)} className="mt-4 leading-relaxed text-body">{fmt(t, { email: siteConfig.email })}</p>
      ))}
    </div>
  );
}
