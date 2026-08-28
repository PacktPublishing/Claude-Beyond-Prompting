# Chapter 3: What a Skill Is: Instructions, Context, and Reuse

## Folder: `chapter-3`

## What's in this `todo-mate` folder

Same application as Chapter 2 with an additional filter state bug. The chapter uses these two bugs as raw material for identifying Skill candidates — recurring tasks that produce enough drift and judgment-load to deserve a reusable method. No actual Skill files are created in this chapter; that happens in Chapter 4.

## Bugs present

1. **Persistence bug** (from Chapter 2) — tasks disappear after a page refresh.
2. **Filter state bug** (new) — the active filter (`Active` / `Completed`) resets to `All` on every page refresh; the selection is not persisted or restored.

## New in this `todo-mate` folder vs Chapter 2

- `src/store/taskStore.ts` — tasks are written to `'todo-tasks'` (`TASKS_WRITE_KEY`) but read back from `'todo-items'` (`TASKS_READ_KEY`). The write/read key mismatch (carried from Chapter 2) is why added tasks vanish on refresh: the reload never reads the key the app just wrote.
- `src/store/taskStore.ts` — `loadTasks()` reads that missing key with `?? ''`, so `JSON.parse('')` throws `SyntaxError: Unexpected end of JSON input`. It is caught and logged to the browser console as two lines — `Failed to load tasks from localStorage` followed by the `SyntaxError` — then returns `[]`. This fires on every page load (twice in dev because React `StrictMode` double-invokes the `useState` initializer).
- `src/store/taskStore.ts` — `saveFilter()` / `loadFilter()` added with a key mismatch (`'filter'` vs `'filter-state'`), so the selected filter is never restored on load.
- `src/hooks/useTasks.ts` — filter state initialised from `loadFilter()` (which always returns `'all'` due to the key mismatch) and saved via `saveFilter()` on every change.
- `src/hooks/useTasks.ts` — after each `addTask()`, a verify-read via `loadTasks()` always returns `[]` (the key mismatch above), so it emits `logger.error('Failed to persist task after form submit', …)`. `src/utils/logger.ts` POSTs that to Kamori, so every add produces a `todo-web` / `error` entry in the Kamori log. If Kamori is unavailable the send is swallowed and the browser console is the only record.
- `src/vite-env.d.ts` — `/// <reference types="vite/client" />`. Declares the `vite/client` types so `tsc` accepts `import.meta.env.VITE_KAMORI_URL` / `VITE_KAMORI_TOKEN` in `logger.ts`; without it the shipped `npm run build` (`tsc && vite build`) fails even though `npm run dev` works.

## `todo-mate` File Structure

```
chapter-3/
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
      vite-env.d.ts     ← Vite client types (import.meta.env for the typed build)
      components/
        TaskForm.tsx
        TaskList.tsx
        TaskItem.tsx
        TaskFilter.tsx
        EmptyState.tsx
      store/
        taskStore.ts      ← BUG: save/load key mismatch + filter key mismatch
      hooks/
        useTasks.ts       ← filter initialised from broken loadFilter()
      utils/
        logger.ts
    server/
      src/
        index.ts
        logger.ts
      tsconfig.json
```

## How to run

```bash
docker compose up --build
```

Then open `http://localhost:5173`. The stack starts four services: `frontend` (Vite, `5173`), `backend` (Express API, `3000`), `kamori` (log store, `3110`/`3111`), and `kamori-logs` (a sidecar that live-tails Kamori into `docker compose up`). Note the frontend persists to `localStorage` and logs to Kamori directly — it does not call the backend API, so the two bugs are entirely client-side.

### What running the app actually logs

- **Browser console** (every load — the persistence read failure):
  ```
  Failed to load tasks from localStorage
  SyntaxError: Unexpected end of JSON input
  ```
- **Kamori log / `kamori-logs` container** (every time you click **Add**):
  ```json
  { "service": "todo-web", "level": "error",
    "message": "Failed to persist task after form submit",
    "trace_id": "trc_51y8un",
    "details": "localStorage write returned undefined; UI displayed success state" }
  ```
  plus a `todo-api` / `server_started` entry from the backend on startup.

These match the logs used as raw material in the chapter (the browser console pair). The chapter's informal note that the parse error appears *"once, but not every time"* is the deliberately unreliable human report the `bug-ticket-from-logs` skill flags as an assumption — in the running app the error is deterministic on every load.

## Exercise

Reproduce both bugs: add tasks, switch to `Active`, refresh — the tasks are gone and the filter has reset to `All`. Write a short note capturing what you observed, similar to the example in the chapter:

```
Task appears after I click "Add", but disappears after refresh.
Happens more often after switching filters.
Console mentions "localStorage parse error" once, but not every time.
```

Then evaluate each of the seven Skill candidates introduced in the chapter (`bug-ticket-from-logs`, `commit-message-helper`, `repo-orientation`, `pr-summary`, `acceptance-criteria-builder`, `handoff-summary`, `code-review-checklist`) against the four signals: recurrence, drift, judgment, and context cost. Write a one-paragraph sketch for at least the `bug-ticket-from-logs` candidate, following the format in Listings 3-4 through 3-10.
