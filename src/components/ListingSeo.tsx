import { JsonLd } from './JsonLd';

interface Rich {
  title: string;
  intro: string[];
  criteria: { h: string; p: string }[];
  faqTitle: string;
  faq: { q: string; a: string }[];
}

/** Crawlable text block for listing pages: intro, selection criteria and FAQ (+ FAQPage schema). */
export function ListingSeo({ rich }: { rich: Rich }) {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: rich.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return (
    <section className="container-x mt-14" aria-labelledby="listing-seo-title">
      <JsonLd data={faqSchema} />
      <div className="max-w-3xl">
        <h2 id="listing-seo-title" className="text-2xl font-bold sm:text-3xl">{rich.title}</h2>
        {rich.intro.map((t) => <p key={t.slice(0, 24)} className="mt-4 leading-relaxed text-body">{t}</p>)}
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {rich.criteria.map((c) => (
          <article key={c.h} className="card p-5">
            <h3 className="font-bold">{c.h}</h3>
            <p className="mt-2 text-sm leading-relaxed text-body">{c.p}</p>
          </article>
        ))}
      </div>
      <div className="mt-10 max-w-3xl">
        <h2 className="text-2xl font-bold">{rich.faqTitle}</h2>
        <div className="mt-4 divide-y divide-line rounded-xl border border-line">
          {rich.faq.map((f) => (
            <details key={f.q} className="p-4">
              <summary className="cursor-pointer list-none font-semibold marker:hidden">{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-body">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
