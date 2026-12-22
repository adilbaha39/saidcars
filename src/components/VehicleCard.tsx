import Link from 'next/link';
import { ArrowRight, Cog, Fuel, Users, Snowflake } from 'lucide-react';
import type { Locale } from '@/types';
import type { Labels, VehicleCardData } from '@/lib/labels';
import { fmt, formatNumber, localePath } from '@/lib/format';
import { Img } from './Img';
import { BookingLink } from './BookingLink';
import { FavoriteButton } from './FavoriteButton';
import { WhatsAppIcon } from './icons';

interface Props {
  v: VehicleCardData;
  locale: Locale;
  labels: Labels;
  /** book: black WhatsApp button (cars listing). details: black details button + WhatsApp icon. */
  variant?: 'book' | 'details';
  badge?: string;
  layout?: 'grid' | 'list';
  priority?: boolean;
}

export function VehicleCard({ v, locale, labels, variant = 'details', badge, layout = 'grid', priority = false }: Props) {
  const href = localePath(locale, `cars/${v.slug}`);
  const alt = fmt(labels.imageAlt, { name: v.name });
  const price = `${formatNumber(v.dailyPrice, locale)} ${labels.currency}`;
  const catLabel = labels.categories[v.category];

  return (
    <article className={`card overflow-hidden shadow-sm ${layout === 'list' ? 'sm:flex' : 'flex flex-col'}`}>
      <div className={`relative bg-white ${layout === 'list' ? 'aspect-[16/10] sm:aspect-auto sm:w-[320px] sm:shrink-0' : 'aspect-[16/10]'}`}>
        <Link href={href} aria-label={v.name} tabIndex={-1}>
          <Img src={v.image} alt={alt} fill sizes="(min-width:1024px) 300px, (min-width:640px) 45vw, 100vw" className="object-contain p-1" priority={priority} />
        </Link>
        <span className="absolute start-3 top-3 rounded-full bg-white px-3 py-1 text-[11px] font-semibold shadow-sm">{badge ?? catLabel}</span>
        <div className="absolute end-3 top-3">
          <FavoriteButton id={v.id} addLabel={labels.favAdd} removeLabel={labels.favRemove} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-lg font-bold leading-tight">
          <Link href={href} className="hover:underline">{v.name}</Link>
        </h3>
        <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-body">
          <li className="inline-flex items-center gap-1"><Users className="h-3.5 w-3.5" aria-hidden="true" />{v.seats} {labels.seats}</li>
          <li className="inline-flex items-center gap-1"><Cog className="h-3.5 w-3.5" aria-hidden="true" />{labels.transmission[v.transmission]}</li>
          <li className="inline-flex items-center gap-1"><Fuel className="h-3.5 w-3.5" aria-hidden="true" />{labels.fuel[v.fuel]}</li>
          {v.category === 'van' && v.airConditioning && (
            <li className="inline-flex items-center gap-1"><Snowflake className="h-3.5 w-3.5" aria-hidden="true" />{labels.ac}</li>
          )}
        </ul>

        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <div>
            <p className="text-xs text-body">{labels.from}</p>
            <p className="text-base font-bold leading-tight">
              <span dir="ltr">{price}</span> <span className="text-xs font-medium text-body">{labels.perDay}</span>
            </p>
          </div>
          {variant === 'book' ? (
            <BookingLink wa={labels.wa} vehicleName={v.name} categoryLabel={catLabel} className="btn-black !px-3 !py-2 text-xs">
              {labels.bookNow}
              <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
            </BookingLink>
          ) : (
            <div className="flex items-center gap-2">
              <BookingLink wa={labels.wa} vehicleName={v.name} categoryLabel={catLabel} ariaLabel={`${labels.whatsappBook} – ${v.name}`} className="flex h-9 w-9 items-center justify-center rounded-full bg-whatsapp text-white hover:bg-whatsapp-dark">
                <WhatsAppIcon className="h-5 w-5" />
              </BookingLink>
              <Link href={href} className="btn-black !px-3 !py-2 text-xs">
                {labels.viewDetails}
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
