# Chapter 3: What a Skill Is: Instructions, Context, and Reuse

## Folder: `chapter-3`

## What's in this `todo-mate` folder

Same application as Chapter 2 with an additional filter state bug. The chapter uses these two bugs as raw material for identifying Skill candidates — recurring tasks that produce enough drift and judgment-load to deserve a reusable method. No actual Skill files are created in this chapter; that happens in Chapter 4.

## Bugs present

1. **Persistence bug** (from Chapter 2) — tasks disappear after a page refresh.
2. **Filter state bug** (new) — the active filter (`Active` / `Completed`) resets to `All` on every page refresh; the selection is not persisted or restored.

## New in this `todo-mate` folder vs Chapter 2

- `src/store/taskStore.ts` — `loadTasks()` changed from a null guard to `?? ''`, so when the read key `'todo-items'` is missing from localStorage, `JSON.parse('')` throws `SyntaxError: Unexpected end of JSON input`, logged to the browser console as `Failed to load tasks from localStorage`. This fires on every page load.
- `src/store/taskStore.ts` — `saveFilter()` / `loadFilter()` added with a key mismatch (`'filter'` vs `'filter-state'`), so the selected filter is never restored on load.
- `src/hooks/useTasks.ts` — filter state initialised from `loadFilter()` (which always returns `'all'` due to the key mismatch) and saved via `saveFilter()` on every change.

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
docker compose up
```

## Exercise

Reproduce both bugs: add tasks, switch to `Active`, refresh — the tasks are gone and the filter has reset to `All`. Write a short note capturing what you observed, similar to the example in the chapter:

```
Task appears after I click "Add", but disappears after refresh.
Happens more often after switching filters.
Console mentions "localStorage parse error" once, but not every time.
```

Then evaluate each of the seven Skill candidates introduced in the chapter (`bug-ticket-from-logs`, `commit-message-helper`, `repo-orientation`, `pr-summary`, `acceptance-criteria-builder`, `handoff-summary`, `code-review-checklist`) against the four signals: recurrence, drift, judgment, and context cost. Write a one-paragraph sketch for at least the `bug-ticket-from-logs` candidate, following the format in Listings 3-4 through 3-10.
