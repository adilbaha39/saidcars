import type { ReactNode } from 'react';
import { Img } from './Img';

export function PromoBanner({ title, text, image, children }: { title: string; text: string; image: string; children: ReactNode }) {
  return (
    <section className="container-x mt-12">
      <div className="card relative overflow-hidden">
        <div className="absolute inset-y-0 end-0 hidden w-[65%] sm:block">
          <Img src={image} alt="" fill sizes="65vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/30 to-transparent rtl:bg-gradient-to-l" />
        </div>
        <div className="relative max-w-xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
          <p className="mt-2 text-sm text-body sm:text-base">{text}</p>
          <div className="mt-5">{children}</div>
        </div>
      </div>
    </section>
  );
}
