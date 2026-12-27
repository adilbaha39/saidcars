import Link from 'next/link';
import type { Locale } from '@/types';
import { localePath } from '@/lib/format';
import { Img } from './Img';

export function Logo({ locale, className = '' }: { locale: Locale; className?: string }) {
  return (
    <Link href={localePath(locale)} className={`inline-block leading-none ${className}`} aria-label="SAIDCARS">
      <Img src="/images/logo/saidcars-logo.webp" alt="" width={1906} height={786} priority className="block h-auto w-[150px] sm:w-[190px]" />
    </Link>
  );
}
