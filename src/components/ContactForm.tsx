'use client';
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { track } from '@/lib/track';
import { ArrowRight, Calendar, Car, MapPin, MessageSquare, Mail, User } from 'lucide-react';
import type { WaLabels } from '@/lib/whatsapp';
import { buildBookingMessage, buildWhatsAppUrl } from '@/lib/whatsapp';
import { validateBooking, todayISO, type BookingErrors, type BookingFormValues } from '@/lib/validation';
import { WhatsAppIcon } from './icons';

interface Option { value: string; label: string }
interface VehicleOpt { value: string; label: string; category: string }

export interface FormCopy {
  title: string; intro: string; name: string; email: string; pickup: string; return: string; category: string;
  chooseCategory: string; vehicle: string; anyVehicle: string; pickupLocation: string; returnLocation: string;
  chooseLocation: string; message: string; placeholder: string; submit: string; note: string; opened: string;
  fallback: string; errorsTitle: string; errors: Record<string, string>;
}

interface Props {
  copy: FormCopy;
  wa: WaLabels;
  categories: Option[];
  vehicles: VehicleOpt[];
  locations: Option[];
}

const initial: BookingFormValues = { name: '', email: '', pickup: '', ret: '', category: '', vehicle: '', pickupLocation: '', returnLocation: '', message: '' };

export function ContactForm({ copy, wa, categories, vehicles, locations }: Props) {
  const [v, setV] = useState<BookingFormValues>(initial);
  const [errors, setErrors] = useState<BookingErrors>({});
  const [openedUrl, setOpenedUrl] = useState('');

  // Prefill from the search bar (?category=&pickup=&return=&location=)
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const date = (k: string) => (/^\d{4}-\d{2}-\d{2}$/.test(q.get(k) ?? '') ? (q.get(k) as string) : '');
    const cat = q.get('category') ?? '';
    const loc = q.get('location') ?? '';
    setV((s) => ({
      ...s,
      pickup: date('pickup') || s.pickup,
      ret: date('return') || s.ret,
      category: categories.some((c) => c.value === cat) ? cat : s.category,
      pickupLocation: locations.some((l) => l.value === loc) ? loc : s.pickupLocation,
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const set = <K extends keyof BookingFormValues>(k: K, val: BookingFormValues[K]) => setV((s) => ({ ...s, [k]: val }));
  const vehicleChoices = useMemo(() => vehicles.filter((x) => !v.category || x.category === v.category), [vehicles, v.category]);
  const catLabel = categories.find((c) => c.value === v.category)?.label;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validateBooking(v, categories.map((c) => c.value));
    setErrors(errs);
    if (Object.keys(errs).length) {
      requestAnimationFrame(() => document.getElementById('form-errors')?.focus());
      return;
    }
    track('form_submit', { form_name: 'booking', car_name: v.vehicle });
    const vehicleLabel = vehicles.find((x) => x.value === v.vehicle)?.label;
    const url = buildWhatsAppUrl(
      buildBookingMessage(wa, {
        name: v.name, email: v.email, vehicle: vehicleLabel, category: catLabel,
        pickupDate: v.pickup, returnDate: v.ret, pickupLocation: v.pickupLocation,
        returnLocation: v.returnLocation || v.pickupLocation, notes: v.message,
      }),
    );
    setOpenedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const box = 'relative';
  const icon = 'pointer-events-none absolute start-3 top-3.5 h-5 w-5';
  const lab = 'mb-1 block text-xs font-medium text-body';
  const err = (k: keyof BookingErrors) => (errors[k] ? <p className="mt-1 text-xs text-red-600">{copy.errors[errors[k] as string]}</p> : null);
  const errList = Object.values(errors) as string[];

  return (
    <form onSubmit={onSubmit} noValidate className="card p-5 sm:p-8">
      <h2 className="text-2xl font-bold sm:text-3xl">{copy.title}</h2>
      <p className="mt-2 text-sm text-body">{copy.intro}</p>

      {errList.length > 0 && (
        <div id="form-errors" tabIndex={-1} role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          <p className="font-semibold">{copy.errorsTitle}</p>
          <ul className="mt-1 list-disc ps-5">{errList.map((k) => <li key={k}>{copy.errors[k]}</li>)}</ul>
        </div>
      )}

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className={box}>
          <label className={lab} htmlFor="f-name">{copy.name} *</label>
          <User className={`${icon} !top-9`} aria-hidden="true" />
          <input id="f-name" className="field !ps-10" value={v.name} maxLength={80} autoComplete="name" onChange={(e) => set('name', e.target.value)} aria-invalid={!!errors.name} />
          {err('name')}
        </div>
        <div className={box}>
          <label className={lab} htmlFor="f-email">{copy.email} *</label>
          <Mail className={`${icon} !top-9`} aria-hidden="true" />
          <input id="f-email" type="email" className="field !ps-10" value={v.email} maxLength={120} autoComplete="email" onChange={(e) => set('email', e.target.value)} aria-invalid={!!errors.email} />
          {err('email')}
        </div>
        <div className={box}>
          <label className={lab} htmlFor="f-pickup">{copy.pickup} *</label>
          <Calendar className={`${icon} !top-9`} aria-hidden="true" />
          <input id="f-pickup" type="date" className="field !ps-10" value={v.pickup} min={todayISO()} onChange={(e) => { set('pickup', e.target.value); if (v.ret && e.target.value > v.ret) set('ret', ''); }} aria-invalid={!!errors.pickup} />
          {err('pickup')}
        </div>
        <div className={box}>
          <label className={lab} htmlFor="f-return">{copy.return} *</label>
          <Calendar className={`${icon} !top-9`} aria-hidden="true" />
          <input id="f-return" type="date" className="field !ps-10" value={v.ret} min={v.pickup || todayISO()} onChange={(e) => set('ret', e.target.value)} aria-invalid={!!errors.return} />
          {err('return')}
        </div>
        <div className={`${box} sm:col-span-2`}>
          <label className={lab} htmlFor="f-cat">{copy.category} *</label>
          <Car className={`${icon} !top-9`} aria-hidden="true" />
          <select id="f-cat" className="field !ps-10" value={v.category} onChange={(e) => { set('category', e.target.value); set('vehicle', ''); }} aria-invalid={!!errors.category}>
            <option value="">{copy.chooseCategory}</option>
            {categories.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
          </select>
          {err('category')}
        </div>
        <div className="sm:col-span-2">
          <label className={lab} htmlFor="f-vehicle">{copy.vehicle}</label>
          <select id="f-vehicle" className="field" value={v.vehicle} onChange={(e) => set('vehicle', e.target.value)}>
            <option value="">{copy.anyVehicle}</option>
            {vehicleChoices.map((x) => <option key={x.value} value={x.value}>{x.label}</option>)}
          </select>
        </div>
        <div className={box}>
          <label className={lab} htmlFor="f-ploc">{copy.pickupLocation} *</label>
          <MapPin className={`${icon} !top-9`} aria-hidden="true" />
          <select id="f-ploc" className="field !ps-10" value={v.pickupLocation} onChange={(e) => set('pickupLocation', e.target.value)} aria-invalid={!!errors.pickupLocation}>
            <option value="">{copy.chooseLocation}</option>
            {locations.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}
          </select>
          {err('pickupLocation')}
        </div>
        <div className={box}>
          <label className={lab} htmlFor="f-rloc">{copy.returnLocation}</label>
          <MapPin className={`${icon} !top-9`} aria-hidden="true" />
          <select id="f-rloc" className="field !ps-10" value={v.returnLocation} onChange={(e) => set('returnLocation', e.target.value)}>
            <option value="">{copy.chooseLocation}</option>
            {locations.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}
          </select>
        </div>
        <div className={`${box} sm:col-span-2`}>
          <label className={lab} htmlFor="f-msg">{copy.message}</label>
          <MessageSquare className={`${icon} !top-9`} aria-hidden="true" />
          <textarea id="f-msg" rows={4} maxLength={600} className="field !ps-10" placeholder={copy.placeholder} value={v.message} onChange={(e) => set('message', e.target.value)} aria-invalid={!!errors.message} />
          {err('message')}
        </div>
      </div>

      <button type="submit" className="btn-green mt-5 w-full !py-4 text-base">
        <WhatsAppIcon className="h-6 w-6" />
        {copy.submit}
        <ArrowRight className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
      </button>
      <p className="mt-3 text-xs text-body">{copy.note}</p>

      {openedUrl && (
        <p className="mt-3 rounded-lg bg-soft p-3 text-sm" role="status">
          {copy.opened}{' '}
          <a href={openedUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline">{copy.fallback}</a>
        </p>
      )}
    </form>
  );
}
