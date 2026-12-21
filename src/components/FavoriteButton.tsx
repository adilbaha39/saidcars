'use client';
import { Heart } from 'lucide-react';
import { useEffect, useState } from 'react';

const KEY = 'saidcars:favorites';

function read(): string[] {
  try {
    const raw = window.localStorage.getItem(KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function FavoriteButton({ id, addLabel, removeLabel }: { id: string; addLabel: string; removeLabel: string }) {
  const [fav, setFav] = useState(false);
  useEffect(() => setFav(read().includes(id)), [id]);

  const toggle = () => {
    const list = read();
    const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* storage unavailable: keep in-memory state only */
    }
    setFav(next.includes(id));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={fav}
      aria-label={fav ? removeLabel : addLabel}
      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-ink shadow-sm transition-colors hover:bg-white"
    >
      <Heart className={`h-4 w-4 ${fav ? 'fill-red-500 text-red-500' : ''}`} aria-hidden="true" />
    </button>
  );
}
