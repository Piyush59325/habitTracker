import { useState } from 'react';

interface Props {
  onAdd: (name: string) => void;
}

export default function HabitForm({ onAdd }: Props) {
  const [name, setName] = useState('');

  const submit = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setName('');
  };

  return (
    <div className="glass mb-4 flex gap-2 rounded-2xl p-2">
      <input
        value={name}
        onChange={e => setName(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && submit()}
        placeholder="New habit, e.g. Read 20 pages"
        aria-label="New habit name"
        maxLength={60}
        className="min-w-0 flex-1 rounded-xl bg-transparent px-3 py-2 placeholder:text-current placeholder:opacity-50"
      />
      <button onClick={submit} className="rounded-xl bg-sage px-4 py-2 text-sm font-semibold text-cream transition hover:opacity-90 dark:bg-sage-soft dark:text-ink">
        Add habit
      </button>
    </div>
  );
}
