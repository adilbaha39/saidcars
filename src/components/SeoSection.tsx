export function SeoSection({ title, paragraphs }: { title: string; paragraphs: string[] }) {
  return (
    <section className="container-x mt-14">
      <div className="max-w-3xl">
        <h2 className="text-xl font-bold sm:text-2xl">{title}</h2>
        {paragraphs.map((t) => (
          <p key={t.slice(0, 24)} className="mt-3 text-sm leading-relaxed text-body sm:text-base">{t}</p>
        ))}
      </div>
    </section>
  );
}
