import type { Metadata } from 'next';
import { resolve } from '@/lib/page';
import { buildMetadata } from '@/lib/seo';

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  const { locale, dict } = resolve(params.lang);
  return buildMetadata({ locale, path: 'legal/terms', ...dict.meta.terms });
}

export default function TermsPage({ params }: { params: { lang: string } }) {
  const { dict } = resolve(params.lang);
  return (
    <div className="container-x max-w-3xl py-12">
      <h1 className="text-3xl font-bold">{dict.legal.termsTitle}</h1>
      {dict.legal.terms.map((t) => (
        <p key={t.slice(0, 20)} className="mt-4 leading-relaxed text-body">{t}</p>
      ))}
    </div>
  );
}
