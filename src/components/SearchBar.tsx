'use client';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { Bus, Calendar, Car, ChevronDown, MapPin, Search } from 'lucide-react';
import { todayISO } from '@/lib/validation';

interface Option { value: string; label: string }

interface Props {
  /** Destination URL path (already localized), e.g. /fr/cars */
  action: string;
  typeLabel: string;
  typeOptions: Option[];
  typeIcon?: 'car' | 'bus';
  defaultType?: string;
  pickupLabel: string;
  returnLabel: string;
  locationLabel: string;
  locationOptions: Option[];
  submitLabel: string;
}

export function SearchBar({ action, typeLabel, typeOptions, typeIcon = 'car', defaultType = '', pickupLabel, returnLabel, locationLabel, locationOptions, submitLabel }: Props) {
  const router = useRouter();
  const TypeIcon = typeIcon === 'bus' ? Bus : Car;
  const [type, setType] = useState(defaultType);
  const [pickup, setPickup] = useState('');
  const [ret, setRet] = useState('');
  const [location, setLocation] = useState(locationOptions[0]?.value ?? '');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const q = new URLSearchParams();
    if (type) q.set('category', type);
    if (pickup) q.set('pickup', pickup);
    if (ret) q.set('return', ret);
    if (location) q.set('location', location);
    const qs = q.toString();
    router.push(qs ? `${action}?${qs}` : action);
  };

  const wrap = 'flex items-center gap-3 px-4 py-3 lg:border-s lg:border-line lg:first:border-s-0';
  const lab = 'block text-[11px] text-body';
  const ctl = 'w-full appearance-none bg-transparent pe-5 text-sm font-semibold outline-none';

  return (
    <form onSubmit={submit} className="container-x relative z-20 -mt-2 lg:-mt-6">
      <div className="grid gap-1 rounded-2xl border border-line bg-white p-2 shadow-md lg:grid-cols-[1fr_1fr_1fr_1fr_auto] lg:items-center">
        <label className={wrap}>
          <TypeIcon className="h-6 w-6 shrink-0" strokeWidth={1.6} aria-hidden="true" />
          <span className="relative min-w-0 flex-1">
            <span className={lab}>{typeLabel}</span>
            <select value={type} onChange={(e) => setType(e.target.value)} className={ctl}>
              {typeOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <ChevronDown className="pointer-events-none absolute end-0 bottom-1 h-4 w-4" aria-hidden="true" />
          </span>
        </label>
        <label className={wrap}>
          <Calendar className="h-6 w-6 shrink-0" strokeWidth={1.6} aria-hidden="true" />
          <span className="min-w-0 flex-1">
            <span className={lab}>{pickupLabel}</span>
            <input type="date" value={pickup} min={todayISO()} onChange={(e) => { setPickup(e.target.value); if (ret && e.target.value > ret) setRet(''); }} className={ctl} />
          </span>
        </label>
        <label className={wrap}>
          <Calendar className="h-6 w-6 shrink-0" strokeWidth={1.6} aria-hidden="true" />
          <span className="min-w-0 flex-1">
            <span className={lab}>{returnLabel}</span>
            <input type="date" value={ret} min={pickup || todayISO()} onChange={(e) => setRet(e.target.value)} className={ctl} />
          </span>
        </label>
        <label className={wrap}>
          <MapPin className="h-6 w-6 shrink-0" strokeWidth={1.6} aria-hidden="true" />
          <span className="relative min-w-0 flex-1">
            <span className={lab}>{locationLabel}</span>
            <select value={location} onChange={(e) => setLocation(e.target.value)} className={ctl}>
              {locationOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <ChevronDown className="pointer-events-none absolute end-0 bottom-1 h-4 w-4" aria-hidden="true" />
          </span>
        </label>
        <button type="submit" className="btn-black m-1 gap-2 !rounded-xl px-8 py-4 text-sm lg:ms-2">
          <Search className="h-5 w-5" aria-hidden="true" />
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
