# Chapter 9: The Agentic Loop in Practice

## Folder: `chapter-9`

## What's in this folder

This chapter has no new skill and no new workflow. It is a **behavioural** chapter:
it traces a single bug investigation through the agentic loop — **gather → act → verify** —
using ToDo Mate as the subject. The deliverable the reader interacts with is the running
app plus the structured Kamori log trace it emits; the six code listings (`code-9.1`–`code-9.6`)
are snapshots of the persistence file at each step of the investigation.

The reader should have completed Chapters 1–8 before working through this chapter.

## How to run

From this folder:

```
docker compose up --build
```

Then open the ToDo Mate application at http://localhost:5173. Watch the terminal running
`docker compose up`; each action prints a structured line under `kamori-logs` in the Compose
output. Those lines are the evidence the chapter's investigation reads (Code 9.3).

## Bug present (intentional — the subject of the investigation)

ToDo Mate ships in the **pre-investigation (buggy) state** shown in **Code 9.2**, so the reader
can reproduce the report ("the app sometimes doesn't save my tasks") and follow the loop.
`src/store/taskStore.ts` carries **two** stacked persistence defects:

1. **Key mismatch.** `saveTasks` writes under `"todo-items"`; `loadTasks` reads from `"tasks"`.
   After a refresh the read hits an empty key and the task list comes back empty — the task
   "disappears." This is the defect the reader fixes in **Code 9.4** (read via the shared
   `STORAGE_KEY`).
2. **Property mismatch.** `loadTasks` maps `item.title`, but `saveTasks` serialises tasks whose
   text lives on `item.text`. Once the key is unified (Code 9.4), tasks load but every label
   renders blank because `text` is `undefined`. This is the second defect, revealed in
   **Code 9.5** and fixed in **Code 9.6** (map `item.text`).

The two defects are stacked deliberately: the first fix (Code 9.4) does not close the
investigation, which is what forces the loop back to **gather** for a second pass — the whole
point of the chapter.

## Kamori evidence the app emits (Code 9.3)

The frontend logs structured events to Kamori at the persistence boundary. Creating a task then
refreshing produces this sequence (the key lines the chapter reasons about):

```
task_created        task_id=<uuid>  title="Buy milk"
storage_write       key="todo-items"  item_count=1  status="success"
page_refresh
storage_read        key="tasks"       item_count=0  status="success"
task_list_rendered  item_count=0
```

The write succeeds under `todo-items`; the later read checks `tasks` and returns nothing. The
log records what happened; it does not interpret it. (Querying Kamori through MCP is deferred to
a later chapter — here Kamori is only a source of evidence.)

## Changed from Chapter 8 (todo-mate)

- **Bug swapped.** Chapter 8's *skipped-write* bug is removed. `useTasks.ts` now calls
  `saveTasks(next)` (the correct, current state) so a write genuinely records `item_count=1`.
  The persistence defect now lives entirely in `taskStore.ts` as the key + property mismatch
  of Code 9.2.
- **Logging switched to structured Kamori events.** The frontend's `[todo:…]` message strings on
  the persistence path are replaced with the event names the investigation reads:
  `task_created`, `storage_write`, `page_refresh`, `storage_read`, `task_list_rendered`. The
  `logger` infrastructure (`src/utils/logger.ts`) is unchanged — only the call sites changed.
- **Version** bumped to `v1.0.0-chapter-9`.

Everything else in `todo-mate/` (Docker, `server/`, components, configs) is carried from Chapter 8
unchanged. The `server/` backend already emits event-style logs and is not part of the
localStorage bug, so it is untouched.

## Code listings

| Listing | File / subject | Role |
| --- | --- | --- |
| Code 9.1 | `rg "localStorage" src` | the search that narrows the investigation to `taskStore.ts` + `useTasks.ts` |
| Code 9.2 | `src/store/taskStore.ts` (shipped state) | both seeded defects — write `todo-items`, read `tasks`, map `item.title` |
| Code 9.3 | Kamori trace | the runtime evidence the app emits |
| Code 9.4 | `src/store/taskStore.ts` (fix 1) | read via shared `STORAGE_KEY` — closes the key mismatch |
| Code 9.5 | `loadTasks` (excerpt) | the surviving property-mapping defect (`item.title`) |
| Code 9.6 | `loadTasks` (fix 2) | map `item.text` — closes the investigation |

> The listings are **excerpts** of the persistence path. The shipped `taskStore.ts` reproduces
> their buggy lines verbatim and adds the `storage_write` / `storage_read` Kamori calls that
> produce Code 9.3 (the listings omit the logging lines for focus). See the production notes.

## Carried forward (unchanged from Chapter 8)

- `.claude/skills/` — all 8 skills (byte-identical to Chapter 8). Not exercised by this chapter,
  carried so the branch is a complete cumulative snapshot.
- `workflows/` — all 8 workflow packages (byte-identical to Chapter 8).

## Companion SDK

`sdk/fix-bug.ts` (inside this chapter folder) drives this same gather → act → verify loop from
code via `query({ prompt, options })`. It sets `cwd` to `../todo-mate` so the agent reads and
edits `src/store/taskStore.ts` — the seeded bug. Run it with `npm run fix-bug` from
`chapter-9/sdk/` (needs `ANTHROPIC_API_KEY`). It is the optional TypeScript companion track
introduced from Part III; the seeded bug must be present for the loop to have something to fix.
