# Habit Tracker

I built this because I wanted a habit tracker that doesn't make me create an account first. Open it, add a few habits, and tick them off each day. Everything is saved in your browser, so there's no backend and no sign-up.

It's made with React, TypeScript, Vite and Tailwind CSS.

**Live demo:https://habit-tracker-ziqx.vercel.app/

## What it does

- Add, complete and delete daily habits. It starts with Coding, Workout and Meditation so it isn't empty on the first visit.
- Keeps track of your streaks.
- Has a Progress tab with a 7-day view and a short written insight, like which habit you're best at this week and which one needs more attention.
- Looks frosted-glass soft, and has a dark mode that remembers your choice.
- Saves your data between visits using a small `useLocalStorage` hook I wrote.

## Running it locally

You'll need Node.js 18 or newer.

```bash
npm install
npm run dev
```

Then open the link it prints, usually http://localhost:5173.

To make a production build, run `npm run build`.

## How it's organized

```
src/
  components/   Header, Tabs, HabitForm, HabitItem, HabitList, ProgressView
  hooks/        useLocalStorage, useTheme
  utils/        date helpers and the streak and insight logic
  types.ts
```

I kept the streak and insight logic out of the components so the UI stays simple and the logic is easy to test.

