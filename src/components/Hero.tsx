import type { ReactNode } from 'react';
import { Img } from './Img';

interface Props {
  image: string;
  imageAlt: string;
  children: ReactNode;
  /** Extra class for the content wrapper (min height etc.) */
  className?: string;
}

/** Text on the start side, large image on the end side with a white fade (as in the reference designs). */
export function Hero({ image, imageAlt, children, className = '' }: Props) {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className={`container-x relative z-10 py-8 lg:py-14 ${className}`}>
        <div className="max-w-[640px]">{children}</div>
      </div>
      <div className="relative aspect-[16/8] w-full lg:absolute lg:inset-y-0 lg:end-0 lg:aspect-auto lg:w-[64%]">
        <Img src={image} alt={imageAlt} fill priority sizes="(min-width:1024px) 64vw, 100vw" className="object-cover object-[65%_center]" />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/0 to-transparent lg:bg-gradient-to-r lg:from-white lg:via-white/50 lg:to-transparent rtl:lg:bg-gradient-to-l" />
      </div>
    </section>
  );
}
