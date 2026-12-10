import type { View } from '../types';

interface Props {
  view: View;
  onChange: (v: View) => void;
}

const TABS: { id: View; label: string }[] = [
  { id: 'today', label: 'Today' },
  { id: 'progress', label: 'Progress' },
];

export default function Tabs({ view, onChange }: Props) {
  return (
    <div className="glass mb-5 flex gap-1 rounded-2xl p-1" role="tablist">
      {TABS.map(t => (
        <button
          key={t.id}
          role="tab"
          aria-selected={view === t.id}
          onClick={() => onChange(t.id)}
          className={`flex-1 rounded-xl py-2 text-sm font-semibold transition ${
            view === t.id ? 'bg-sage text-cream shadow' : 'hover:bg-white/40 dark:hover:bg-white/10'
          }`}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
