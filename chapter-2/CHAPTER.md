# Chapter 2: What Agentic Engineering Actually Means

## Folder: `chapter-2`

## What's in this `todo-mate` folder

Same application as Chapter 1, with the null-map crash fixed and the persistence bug introduced. Tasks appear to save correctly — the UI confirms the add — but they are gone after a page refresh. This bug is the running example for the chapter's conceptual discussions about models, tools, agents, subagents, memory, and access.

## Bugs present

1. **Persistence bug** — tasks disappear after a page refresh. `taskStore.ts` saves under one localStorage key but reads from another. The root cause is intentionally left unexplained here; it is fully diagnosed by the agentic loop in Chapter 9.

## New in this `todo-mate` folder vs Chapter 1

- `src/components/TaskList.tsx` — null-map bug from Chapter 1 is fixed (`tasks ?? []`)
- `src/store/taskStore.ts` — persistence bug introduced (save/load key mismatch)
- `src/utils/logger.ts` — logs a Kamori-format error event when the persist call fails

## File Structure

```
chapter-2/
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
      TaskList.tsx      ← fixed: null guard added
      TaskItem.tsx
      TaskFilter.tsx
      EmptyState.tsx
    store/
      taskStore.ts      ← BUG: save/load key mismatch
    hooks/
      useTasks.ts
    utils/
      logger.ts         ← logs persist failure to Kamori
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

Add a task, confirm it appears in the list, then refresh the page. Observe that it is gone. Paste the Kamori log line below into a Claude session and use it as the evidence for discussing what an agentic loop would need to investigate this bug — what context it would gather, what action it would take, and what it would observe.

```JSON
{
  "service": "todo-web",
  "level": "error",
  "message": "Failed to persist task after form submit",
  "trace_id": "trc_51y8un",
  "details": "localStorage write returned undefined; UI displayed success state",
  "received_at": "2025-09-28T02:00:42.418Z"
}
```

Work through the model / tool / agent distinction from the chapter: what could a plain chat model tell you from this log alone? What would it need a tool for? At what point does the work become a loop?
