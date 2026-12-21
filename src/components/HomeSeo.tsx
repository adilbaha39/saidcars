import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Locale } from '@/types';
import type { Dictionary } from '@/i18n';
import { localePath } from '@/lib/format';
import { JsonLd } from './JsonLd';

/** Rich, crawlable text block for the home page (title, intro, vehicle types, steps, airport, FAQ). */
export function HomeSeo({ locale, rich }: { locale: Locale; rich: Dictionary['home']['rich'] }) {
  const p = (x: string) => localePath(locale, x);
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: rich.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  return (
    <section className="container-x mt-16" aria-labelledby="home-seo-title">
      <JsonLd data={faqSchema} />
      <div className="max-w-3xl">
        <h2 id="home-seo-title" className="text-2xl font-bold sm:text-3xl">{rich.title}</h2>
        {rich.intro.map((t) => (
          <p key={t.slice(0, 24)} className="mt-4 leading-relaxed text-body">{t}</p>
        ))}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {rich.blocks.map((b) => (
          <article key={b.h} className="card flex flex-col p-5">
            <h3 className="text-lg font-bold leading-snug">{b.h}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-body">{b.p}</p>
            <Link href={p(b.link)} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold hover:underline">
              {b.cta}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold">{rich.stepsTitle}</h2>
          <ol className="mt-4 space-y-4">
            {rich.steps.map((s, i) => (
              <li key={s.t} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-bold text-white">{i + 1}</span>
                <div><h3 className="font-bold">{s.t}</h3><p className="text-sm text-body">{s.s}</p></div>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-2xl bg-soft p-6">
          <h2 className="text-xl font-bold">{rich.airport.h}</h2>
          <p className="mt-3 text-sm leading-relaxed text-body">{rich.airport.p}</p>
          <Link href={`${p('contact')}?location=airport`} className="btn-black mt-5 !px-6">
            {rich.airport.cta}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="mt-12 max-w-3xl">
        <h2 className="text-2xl font-bold">{rich.faqTitle}</h2>
        <div className="mt-4 divide-y divide-line rounded-xl border border-line">
          {rich.faq.map((f) => (
            <details key={f.q} className="group p-4">
              <summary className="cursor-pointer list-none font-semibold marker:hidden">{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-body">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
