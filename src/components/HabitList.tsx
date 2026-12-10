import type { Habit } from '../types';
import { toKey } from '../utils/date';
import HabitForm from './HabitForm';
import HabitItem from './HabitItem';

interface Props {
  habits: Habit[];
  onAdd: (name: string) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function HabitList({ habits, onAdd, onToggle, onDelete }: Props) {
  const today = toKey(new Date());
  const doneCount = habits.filter(h => h.completions[today]).length;
  const pct = habits.length ? Math.round((doneCount / habits.length) * 100) : 0;

  return (
    <section>
      <div className="glass mb-4 rounded-3xl p-5">
        <div className="flex items-end justify-between">
          <span className="text-sm font-semibold">
            {habits.length ? `${doneCount} of ${habits.length} done` : 'Nothing planned yet'}
          </span>
          <span className="text-2xl font-extrabold">{pct}%</span>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-sage/15 dark:bg-white/10">
          <div className="h-full rounded-full bg-sage transition-all dark:bg-sage-soft" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <HabitForm onAdd={onAdd} />

      {habits.length === 0 && (
        <p className="glass rounded-2xl p-5 text-sm opacity-80">
          Type a habit above and press Add habit. No account needed, your habits stay in this browser.
        </p>
      )}

      <ul className="space-y-3">
        {habits.map(h => (
          <HabitItem key={h.id} habit={h} onToggle={onToggle} onDelete={onDelete} />
        ))}
      </ul>
    </section>
  );
}
