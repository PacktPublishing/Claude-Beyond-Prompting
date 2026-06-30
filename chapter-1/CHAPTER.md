# Chapter 1: From Prompt to Skills: The Limits of One-off AI Use

## Folder: `chapter-1`

## What's in this `todo-mate` folder

The base TodoMate application. A minimal React + Vite + TypeScript frontend, an Express backend, and Kamori running via Docker Compose. The app crashes immediately on first load — before any task has been added — because `localStorage` is empty and the task list tries to map over `null`.

## Bugs present

1. **Null-map crash** — `loadTasks()` in `src/store/taskStore.ts` returns `null` when `localStorage` is empty instead of `[]`. `TaskList.tsx` calls `.map()` on that value with no null guard, producing: `TypeError: Cannot read properties of null (reading 'map') at TaskList.jsx:18`

## New in this `todo-mate` folder vs Chapter 0

This is the base application. All subsequent chapters build on this folder.

## `todo-mate` File Structure

```
chapter-1/
  todo-mate/
    docker-compose.yml
    Dockerfile.frontend
    Dockerfile.backend
    .env.example
    index.html
    package.json
    tsconfig.json
    vite.config.ts
    src/
      index.css
      main.tsx
      App.tsx
      types.ts
      components/
        TaskForm.tsx
        TaskList.tsx      ← BUG: tasks.map() called on null
        TaskItem.tsx
        TaskFilter.tsx
        EmptyState.tsx
      store/
        taskStore.ts      ← BUG: returns null when localStorage is empty
      hooks/
        useTasks.ts
      utils/
        logger.ts         ← KamoriClient → localhost:3110
    server/
      src/
        index.ts          ← Express /api/tasks + request logging
        logger.ts         ← KamoriClient → localhost:3110
      tsconfig.json
```

## How to run

```bash
docker compose up
```

## Exercise

Open the app at `http://localhost:5173` and open DevTools → Console. The crash appears immediately. Copy the error and paste it into a Claude session opened **outside** the project folder. Try these prompt progressions:

**Listing 1-1 — minimal prompt:**

```
What does this error mean?

TypeError: Cannot read properties of null (reading 'map')
    at TaskList.jsx:18
    at renderWithHooks (...)
```

**Listing 1-2 — structured prompt:** add the app context (`React (Vite) and Express`), describe the symptom, and ask for four specific outputs (likely cause, files to inspect, smallest next step, what to verify before changing anything).

**Listing 1-5 — reusable method:** write a prompt that starts with "Whenever I give you an error, follow this diagnostic process…" and define the steps explicitly.

**Listing 1-6 — template:** extract the stable parts into a template with `[describe current issue]` and `[paste error log]` placeholders. Save it — this pattern becomes your first Skill in Chapter 3.
