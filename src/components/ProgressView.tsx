import { useMemo } from 'react';
import type { Habit } from '../types';
import { lastNDays, toKey } from '../utils/date';
import { buildInsight, getHabitStats } from '../utils/stats';

interface Props {
  habits: Habit[];
}

export default function ProgressView({ habits }: Props) {
  const week = useMemo(() => lastNDays(7), []);
  const stats = useMemo(() => getHabitStats(habits), [habits]);
  const todayKey = toKey(new Date());

  return (
    <section className="space-y-4">
      <div className="glass rounded-3xl border-l-4 !border-l-terracotta p-5">
        <h2 className="mb-1 font-extrabold">This week's insight</h2>
        <p className="text-sm leading-relaxed">{buildInsight(stats)}</p>
      </div>

      {stats.map(({ habit, weekRate, streak }) => (
        <div key={habit.id} className="glass rounded-2xl p-4">
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <p className="truncate font-semibold">{habit.name}</p>
            <p className="shrink-0 text-xs opacity-70">
              {weekRate}% this week, {streak} day streak
            </p>
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {week.map(d => {
              const key = toKey(d);
              const done = !!habit.completions[key];
              return (
                <div key={key} className="text-center">
                  <div
                    title={key}
                    className={`h-8 rounded-lg ${done ? 'bg-sage dark:bg-sage-soft' : 'bg-sage/10 dark:bg-white/10'} ${
                      key === todayKey ? 'ring-2 ring-terracotta' : ''
                    }`}
                  />
                  <span className="mt-1 block text-[11px] opacity-70">
                    {d.toLocaleDateString(undefined, { weekday: 'narrow' })}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {habits.length === 0 && (
        <p className="glass rounded-2xl p-5 text-sm opacity-80">
          Your weekly progress will show here once you add habits on the Today tab.
        </p>
      )}
    </section>
  );
}
