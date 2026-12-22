'use client';
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Img } from './Img';

interface Props {
  images: string[];
  alts: string[];
  prev: string;
  next: string;
  thumbLabels: string[];
}

export function Gallery({ images, alts, prev, next, thumbLabels }: Props) {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((c) => (c + d + images.length) % images.length);

  return (
    <div onKeyDown={(e) => { if (e.key === 'ArrowLeft') go(document.dir === 'rtl' ? 1 : -1); if (e.key === 'ArrowRight') go(document.dir === 'rtl' ? -1 : 1); }}>
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-white">
        <Img key={images[i] + i} src={images[i]} alt={alts[i]} fill priority sizes="(min-width:1024px) 640px, 100vw" className="object-contain" />
        {images.length > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label={prev} className="absolute start-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow"><ChevronLeft className="h-5 w-5 rtl:rotate-180" /></button>
            <button type="button" onClick={() => go(1)} aria-label={next} className="absolute end-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow"><ChevronRight className="h-5 w-5 rtl:rotate-180" /></button>
          </>
        )}
      </div>
      {images.length > 1 && (
        <ul className="mt-3 grid grid-cols-5 gap-2">
          {images.map((src, idx) => (
            <li key={src + idx}>
              <button type="button" onClick={() => setI(idx)} aria-label={thumbLabels[idx]} aria-current={idx === i} className={`relative block aspect-[4/3] w-full overflow-hidden rounded-md border-2 ${idx === i ? 'border-ink' : 'border-transparent'}`}>
                <Img src={src} alt="" fill sizes="120px" className="bg-white object-contain" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
