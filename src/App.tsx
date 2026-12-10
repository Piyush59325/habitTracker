import { useState } from 'react';
import type { Habit, View } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useTheme } from './hooks/useTheme';
import { DEFAULT_HABITS } from './utils/stats';
import { toKey } from './utils/date';
import Header from './components/Header';
import Tabs from './components/Tabs';
import HabitList from './components/HabitList';
import ProgressView from './components/ProgressView';

export default function App() {
  const [habits, setHabits] = useLocalStorage<Habit[]>('habit-tracker:habits', DEFAULT_HABITS);
  const [view, setView] = useState<View>('today');
  const { theme, toggleTheme } = useTheme();

  const addHabit = (name: string) =>
    setHabits(prev => [...prev, { id: crypto.randomUUID(), name, completions: {}, createdAt: new Date().toISOString() }]);

  const toggleHabit = (id: string) => {
    const today = toKey(new Date());
    setHabits(prev =>
      prev.map(h => (h.id === id ? { ...h, completions: { ...h.completions, [today]: !h.completions[today] } } : h))
    );
  };

  const deleteHabit = (id: string) => setHabits(prev => prev.filter(h => h.id !== id));

  return (
    <main className="mx-auto max-w-xl px-4 py-8">
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <Tabs view={view} onChange={setView} />
      {view === 'today' ? (
        <HabitList habits={habits} onAdd={addHabit} onToggle={toggleHabit} onDelete={deleteHabit} />
      ) : (
        <ProgressView habits={habits} />
      )}
    </main>
  );
}
