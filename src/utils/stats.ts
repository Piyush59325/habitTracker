import type { Habit, HabitStats } from '../types';
import { lastNDays, toKey } from './date';

export const DEFAULT_HABITS: Habit[] = ['Coding', 'Workout', 'Meditation'].map((name, i) => ({
  id: `default-${i}`,
  name,
  completions: {},
  createdAt: new Date().toISOString(),
}));

/** Consecutive completed days. Today not being done yet does not break the streak. */
export function getStreak(habit: Habit): number {
  const d = new Date();
  if (!habit.completions[toKey(d)]) d.setDate(d.getDate() - 1);
  let count = 0;
  while (habit.completions[toKey(d)]) {
    count++;
    d.setDate(d.getDate() - 1);
  }
  return count;
}

export function getHabitStats(habits: Habit[]): HabitStats[] {
  const week = lastNDays(7);
  return habits.map(habit => {
    const weekCount = week.filter(d => habit.completions[toKey(d)]).length;
    return { habit, weekCount, weekRate: Math.round((weekCount / 7) * 100), streak: getStreak(habit) };
  });
}

export function buildInsight(stats: HabitStats[]): string {
  if (stats.length === 0) return 'Add a habit to start seeing insights.';
  const total = stats.reduce((sum, s) => sum + s.weekCount, 0);
  if (total === 0) return 'No check-ins this week yet. Complete one habit today to start a streak.';

  const byCount = [...stats].sort((a, b) => b.weekCount - a.weekCount);
  const best = byCount[0];
  const weakest = byCount[byCount.length - 1];
  const longest = [...stats].sort((a, b) => b.streak - a.streak)[0];
  const overall = Math.round((total / (stats.length * 7)) * 100);

  let text = `You completed ${overall}% of your habits this week. "${best.habit.name}" is your strongest at ${best.weekCount}/7 days.`;
  if (stats.length > 1 && weakest.habit.id !== best.habit.id) {
    text += ` "${weakest.habit.name}" needs attention with ${weakest.weekCount}/7.`;
  }
  if (longest.streak >= 2) text += ` Longest current streak: ${longest.streak} days on "${longest.habit.name}".`;
  return text;
}
