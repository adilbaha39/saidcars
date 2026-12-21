export function SectionTitle({ title, sub, eyebrow }: { title: string; sub?: string; eyebrow?: string }) {
  return (
    <div className="mb-6 text-center">
      {eyebrow && <p className="text-base font-semibold">{eyebrow}</p>}
      <h2 className="mt-1 flex items-center gap-4 text-2xl font-bold sm:text-3xl">
        <span aria-hidden="true" className="hidden h-px flex-1 bg-ink/40 sm:block" />
        <span className="mx-auto sm:mx-0">{title}</span>
        <span aria-hidden="true" className="hidden h-px flex-1 bg-ink/40 sm:block" />
      </h2>
      {sub && <p className="mt-2 text-sm text-body">{sub}</p>}
    </div>
  );
}
