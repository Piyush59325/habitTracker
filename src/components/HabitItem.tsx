import type { Habit } from '../types';
import { getStreak } from '../utils/stats';
import { toKey } from '../utils/date';

interface Props {
  habit: Habit;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function HabitItem({ habit, onToggle, onDelete }: Props) {
  const done = !!habit.completions[toKey(new Date())];
  const streak = getStreak(habit);

  return (
    <li className="glass flex items-center gap-3 rounded-2xl p-4">
      <button
        onClick={() => onToggle(habit.id)}
        aria-pressed={done}
        aria-label={`Mark ${habit.name} ${done ? 'not done' : 'done'}`}
        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 transition ${
          done
            ? 'border-sage bg-sage text-cream dark:border-sage-soft dark:bg-sage-soft dark:text-ink'
            : 'border-sage/50 dark:border-sage-soft/60'
        }`}
      >
        {done ? '✓' : ''}
      </button>
      <div className="min-w-0 flex-1">
        <p className={`truncate font-semibold ${done ? 'line-through opacity-60' : ''}`}>{habit.name}</p>
        <p className="text-xs font-semibold text-terracotta">
          {streak} day streak
        </p>
      </div>
      <button
        onClick={() => onDelete(habit.id)}
        aria-label={`Delete ${habit.name}`}
        className="rounded-lg px-2 py-1 text-xs font-semibold opacity-60 transition hover:text-terracotta hover:opacity-100"
      >
        Delete
      </button>
    </li>
  );
}
