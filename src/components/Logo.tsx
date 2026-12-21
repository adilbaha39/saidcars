import Link from 'next/link';
import type { Locale } from '@/types';
import { localePath } from '@/lib/format';

export function Logo({ locale, className = '' }: { locale: Locale; className?: string }) {
  return (
    <Link href={localePath(locale)} className={`inline-block leading-none ${className}`} aria-label="SAIDCARS">
      <svg viewBox="0 0 160 22" className="block w-[130px] sm:w-[150px]" aria-hidden="true">
        <path d="M4 20 C14 6 40 2 78 2 C108 2 136 6 156 20 C130 11 104 8 78 8 C48 8 22 11 4 20Z" fill="#0a0a0a" />
      </svg>
      <span className="mt-0.5 block text-[26px] font-extrabold tracking-[0.02em] text-ink sm:text-[30px]" dir="ltr">
        SAIDCARS
      </span>
      <span className="block text-[8px] font-semibold tracking-[0.22em] text-ink sm:text-[9px]" dir="ltr">
        CAR RENTAL IN MARRAKECH
      </span>
    </Link>
  );
}
