'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Filter, LayoutGrid, List, Search, X } from 'lucide-react';
import type { Locale } from '@/types';
import type { Labels, VehicleCardData } from '@/lib/labels';
import { fmt, formatNumber } from '@/lib/format';
import { VehicleCard } from './VehicleCard';

export interface ExplorerCopy {
  filters: string; category: string; allCategories: string; transmission: string; all: string;
  fuel: string; allFuel: string; price: string; apply: string; reset: string; found: string; foundOne: string;
  sortBy: string; sort: { popular: string; priceAsc: string; priceDesc: string; name: string };
  grid: string; list: string; searchLabel: string; searchPlaceholder: string; empty: string; emptyHint: string;
}

type Cat = 'all' | 'economy' | 'luxury';
type Trans = 'all' | 'manual' | 'automatic';
type FuelF = 'all' | 'petrol' | 'diesel' | 'hybrid';
type Sort = 'popular' | 'priceAsc' | 'priceDesc' | 'name';

interface Props {
  vehicles: VehicleCardData[];
  locale: Locale;
  labels: Labels;
  copy: ExplorerCopy;
  waEmptyHref: string;
  waLabel: string;
}

function Radio({ name, checked, onChange, label }: { name: string; checked: boolean; onChange: () => void; label: string }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 py-1.5 text-sm">
      <input type="radio" name={name} checked={checked} onChange={onChange} className="h-4 w-4 accent-black" />
      {label}
    </label>
  );
}

export function CarsExplorer({ vehicles, locale, labels, copy, waEmptyHref, waLabel }: Props) {
  // The price slider moves between the distinct prices (not a linear range), so one very expensive car does not squash the others.
  const steps = useMemo(() => Array.from(new Set(vehicles.map((v) => v.dailyPrice))).sort((a, b) => a - b), [vehicles]);
  const last = Math.max(steps.length - 1, 1);

  const [cat, setCat] = useState<Cat>('all');
  const [trans, setTrans] = useState<Trans>('all');
  const [fuel, setFuel] = useState<FuelF>('all');
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(last);
  const [q, setQ] = useState('');
  const [sort, setSort] = useState<Sort>('popular');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [open, setOpen] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  // Preselect the category coming from the search bar (?category=economy|luxury)
  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get('category');
    if (c === 'economy' || c === 'luxury') setCat(c);
  }, []);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    const list = vehicles.filter(
      (v) =>
        (cat === 'all' || v.category === cat) &&
        (trans === 'all' || v.transmission === trans) &&
        (fuel === 'all' || v.fuel === fuel) &&
        v.dailyPrice >= steps[min] && v.dailyPrice <= steps[Math.min(max, steps.length - 1)] &&
        (!term || v.name.toLowerCase().includes(term)),
    );
    const sorted = [...list];
    if (sort === 'priceAsc') sorted.sort((a, b) => a.dailyPrice - b.dailyPrice);
    else if (sort === 'priceDesc') sorted.sort((a, b) => b.dailyPrice - a.dailyPrice);
    else if (sort === 'name') sorted.sort((a, b) => a.name.localeCompare(b.name, locale));
    else sorted.sort((a, b) => a.popularity - b.popularity);
    return sorted;
  }, [vehicles, steps, cat, trans, fuel, min, max, q, sort, locale]);

  const reset = () => { setCat('all'); setTrans('all'); setFuel('all'); setMin(0); setMax(last); setQ(''); };
  const apply = () => { setOpen(false); resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  const pct = (i: number) => (i / last) * 100;
  const h = 'mt-5 border-t border-line pt-4 text-sm font-bold';

  const filters = (
    <div className="space-y-1">
      <label className="block text-sm font-bold" htmlFor="car-search">{copy.searchLabel}</label>
      <div className="relative">
        <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2" aria-hidden="true" />
        <input id="car-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={copy.searchPlaceholder} className="field !ps-9" maxLength={40} />
      </div>

      <fieldset>
        <legend className={`${h} w-full`}>{copy.category}</legend>
        <Radio name="cat" checked={cat === 'all'} onChange={() => setCat('all')} label={copy.allCategories} />
        <Radio name="cat" checked={cat === 'economy'} onChange={() => setCat('economy')} label={labels.categories.economy} />
        <Radio name="cat" checked={cat === 'luxury'} onChange={() => setCat('luxury')} label={labels.categories.luxury} />
      </fieldset>
      <fieldset>
        <legend className={`${h} w-full`}>{copy.transmission}</legend>
        <Radio name="trans" checked={trans === 'all'} onChange={() => setTrans('all')} label={copy.all} />
        <Radio name="trans" checked={trans === 'automatic'} onChange={() => setTrans('automatic')} label={labels.transmission.automatic} />
        <Radio name="trans" checked={trans === 'manual'} onChange={() => setTrans('manual')} label={labels.transmission.manual} />
      </fieldset>
      <fieldset>
        <legend className={`${h} w-full`}>{copy.fuel}</legend>
        <Radio name="fuel" checked={fuel === 'all'} onChange={() => setFuel('all')} label={copy.allFuel} />
        <Radio name="fuel" checked={fuel === 'petrol'} onChange={() => setFuel('petrol')} label={labels.fuel.petrol} />
        <Radio name="fuel" checked={fuel === 'diesel'} onChange={() => setFuel('diesel')} label={labels.fuel.diesel} />
      </fieldset>
      <fieldset>
        <legend className={`${h} w-full`}>{copy.price}</legend>
        <div dir="ltr" className="mt-4">
          <div className="range-dual">
            <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded bg-line" />
            <div className="absolute top-1/2 h-1 -translate-y-1/2 rounded bg-ink" style={{ left: `${pct(min)}%`, width: `${pct(max) - pct(min)}%` }} />
            <input type="range" min={0} max={last} step={1} value={min} aria-label={`${copy.price} min`} onChange={(e) => setMin(Math.min(Number(e.target.value), max - 1))} />
            <input type="range" min={0} max={last} step={1} value={max} aria-label={`${copy.price} max`} onChange={(e) => setMax(Math.max(Number(e.target.value), min + 1))} />
          </div>
          <div className="mt-3 flex justify-between text-xs font-medium">
            <span>{formatNumber(steps[min], locale)} {labels.currency}</span>
            <span>{formatNumber(steps[Math.min(max, steps.length - 1)], locale)} {labels.currency}</span>
          </div>
        </div>
      </fieldset>
      <div className="flex gap-2 pt-5">
        <button type="button" onClick={apply} className="btn-black flex-1 !rounded-lg py-3"><Filter className="h-4 w-4" aria-hidden="true" />{copy.apply}</button>
        <button type="button" onClick={reset} className="btn-outline !rounded-lg px-3" aria-label={copy.reset} title={copy.reset}><X className="h-4 w-4" /></button>
      </div>
    </div>
  );

  return (
    <div className="container-x mt-8 grid gap-6 lg:grid-cols-[260px_1fr]">
      <aside>
        <button type="button" className="btn-outline w-full justify-between !rounded-lg lg:hidden" aria-expanded={open} aria-controls="filters-panel" onClick={() => setOpen((o) => !o)}>
          <span className="inline-flex items-center gap-2"><Filter className="h-4 w-4" />{copy.filters}</span>
        </button>
        <div id="filters-panel" className={`card mt-3 p-4 lg:mt-0 lg:block ${open ? 'block' : 'hidden'}`}>
          <h2 className="mb-3 hidden items-center gap-2 text-base font-bold lg:flex"><Filter className="h-5 w-5" aria-hidden="true" />{copy.filters}</h2>
          {filters}
        </div>
      </aside>

      <div ref={resultsRef} className="scroll-mt-24">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-medium" role="status" aria-live="polite">
            {fmt(results.length === 1 ? copy.foundOne : copy.found, { n: results.length })}
          </p>
          <div className="flex items-center gap-2">
            <label className="flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm">
              <span className="text-body">{copy.sortBy} :</span>
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="bg-transparent font-medium outline-none">
                <option value="popular">{copy.sort.popular}</option>
                <option value="priceAsc">{copy.sort.priceAsc}</option>
                <option value="priceDesc">{copy.sort.priceDesc}</option>
                <option value="name">{copy.sort.name}</option>
              </select>
            </label>
            <div className="flex overflow-hidden rounded-lg border border-line" role="group">
              <button type="button" onClick={() => setView('grid')} aria-pressed={view === 'grid'} aria-label={copy.grid} className={`p-2.5 ${view === 'grid' ? 'bg-ink text-white' : ''}`}><LayoutGrid className="h-4 w-4" /></button>
              <button type="button" onClick={() => setView('list')} aria-pressed={view === 'list'} aria-label={copy.list} className={`p-2.5 ${view === 'list' ? 'bg-ink text-white' : ''}`}><List className="h-4 w-4" /></button>
            </div>
          </div>
        </div>

        {results.length === 0 ? (
          <div className="card p-8 text-center">
            <p className="font-semibold">{copy.empty}</p>
            <p className="mt-1 text-sm text-body">{copy.emptyHint}</p>
            <div className="mt-4 flex justify-center gap-2">
              <button type="button" onClick={reset} className="btn-outline">{copy.reset}</button>
              <a href={waEmptyHref} target="_blank" rel="noopener noreferrer" className="btn-green">{waLabel}</a>
            </div>
          </div>
        ) : (
          <div className={view === 'grid' ? 'grid gap-5 sm:grid-cols-2 xl:grid-cols-3' : 'grid gap-4'}>
            {results.map((v, i) => (
              <VehicleCard key={v.id} v={v} locale={locale} labels={labels} variant="book" layout={view} priority={i < 3} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
