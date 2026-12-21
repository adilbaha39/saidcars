'use client';
import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { WaLabels } from '@/lib/whatsapp';
import { todayISO } from '@/lib/validation';
import { useBookingParams } from './useBookingParams';
import { BookingLink } from './BookingLink';
import { WhatsAppIcon } from './icons';

interface Props {
  priceText: string;
  perDay: string;
  priceFrom: string;
  perks: string[];
  pickupLabel: string;
  returnLabel: string;
  cta: string;
  wa: WaLabels;
  vehicleName: string;
  categoryLabel: string;
  availabilityText: string;
}

export function BookingPanel({ priceText, perDay, priceFrom, perks, pickupLabel, returnLabel, cta, wa, vehicleName, categoryLabel, availabilityText }: Props) {
  const params = useBookingParams();
  const [pickup, setPickup] = useState('');
  const [ret, setRet] = useState('');
  useEffect(() => { setPickup(params.pickup); setRet(params.ret); }, [params.pickup, params.ret]);

  return (
    <div className="card p-5 sm:p-6">
      <p className="text-4xl font-extrabold leading-none"><span dir="ltr">{priceText}</span> <span className="text-2xl font-bold">{perDay}</span></p>
      <p className="mt-1 border-b border-line pb-4 text-sm font-medium">{priceFrom}</p>
      <ul className="mt-4 space-y-2 text-sm">
        {perks.map((p) => (
          <li key={p} className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 fill-green-600 text-white" aria-hidden="true" />{p}</li>
        ))}
      </ul>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <label className="text-xs text-body">{pickupLabel}
          <input type="date" className="field mt-1" value={pickup} min={todayISO()} onChange={(e) => { setPickup(e.target.value); if (ret && e.target.value > ret) setRet(''); }} />
        </label>
        <label className="text-xs text-body">{returnLabel}
          <input type="date" className="field mt-1" value={ret} min={pickup || todayISO()} onChange={(e) => setRet(e.target.value)} />
        </label>
      </div>
      <p className="mt-3 text-xs text-body">{availabilityText}</p>
      <BookingLink wa={wa} vehicleName={vehicleName} categoryLabel={categoryLabel} pickupDate={pickup} returnDate={ret} className="btn-green mt-4 w-full !py-4 text-base">
        <WhatsAppIcon className="h-6 w-6" />
        {cta}
        <ArrowRight className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
      </BookingLink>
    </div>
  );
}
