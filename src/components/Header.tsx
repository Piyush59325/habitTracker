import type { Theme } from '../types';

interface Props {
  theme: Theme;
  onToggleTheme: () => void;
}

export default function Header({ theme, onToggleTheme }: Props) {
  const date = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
  return (
    <header className="mb-6 flex items-start justify-between gap-4">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Habit Tracker</h1>
        <p className="mt-1 text-sm opacity-70">{date}</p>
      </div>
      <button
        onClick={onToggleTheme}
        aria-label="Toggle dark mode"
        className="glass rounded-full px-4 py-2 text-sm font-semibold transition hover:bg-white/70 dark:hover:bg-white/10"
      >
        {theme === 'dark' ? 'Light' : 'Dark'}
      </button>
    </header>
  );
}
