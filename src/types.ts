export interface Habit {
  id: string;
  name: string;
  /** Map of YYYY-MM-DD -> completed */
  completions: Record<string, boolean>;
  createdAt: string;
}

export type View = 'today' | 'progress';
export type Theme = 'light' | 'dark';

export interface HabitStats {
  habit: Habit;
  weekCount: number;
  weekRate: number;
  streak: number;
}
