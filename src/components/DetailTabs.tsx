'use client';
import { useState, type ReactNode } from 'react';
import { Cog, ShieldCheck, FileText } from 'lucide-react';

interface Props {
  labels: { description: string; features: string; conditions: string };
  description: ReactNode;
  features: ReactNode;
  conditions: ReactNode;
}

export function DetailTabs({ labels, description, features, conditions }: Props) {
  const [tab, setTab] = useState<'description' | 'features' | 'conditions'>('description');
  const tabs = [
    { id: 'description' as const, label: labels.description, Icon: FileText },
    { id: 'features' as const, label: labels.features, Icon: Cog },
    { id: 'conditions' as const, label: labels.conditions, Icon: ShieldCheck },
  ];
  const content = tab === 'description' ? description : tab === 'features' ? features : conditions;
  return (
    <div>
      <div role="tablist" className="flex gap-1 overflow-x-auto border-b border-line">
        {tabs.map(({ id, label, Icon }) => (
          <button key={id} role="tab" id={`tab-${id}`} aria-selected={tab === id} aria-controls={`panel-${id}`} type="button" onClick={() => setTab(id)} className={`inline-flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold ${tab === id ? 'border-ink' : 'border-transparent text-body'}`}>
            <Icon className="h-4 w-4" aria-hidden="true" />{label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="pt-6">{content}</div>
    </div>
  );
}
