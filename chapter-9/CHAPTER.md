# Chapter 9: The Agentic Loop in Practice

## Folder: `chapter-9`

## What's in this folder

This chapter has **no new skill and no new workflow**. It is a **behavioural** chapter:
it traces a single bug investigation through the agentic loop — **gather → act → verify** —
using ToDo Mate as the subject. The deliverable the reader interacts with is the running
app plus the structured Kamori log trace it emits; the nine code listings (`code-9.1`–`code-9.9`)
are snapshots of the prompt, the searches, the persistence file, and the trace at each step of
the investigation.

The reader should have completed Chapters 1–8 before working through this chapter.

## How to run

From `chapter-9/todo-mate`:

```
docker compose up --build
```

Then open the ToDo Mate application at http://localhost:5173. Watch the terminal running
`docker compose up`; each action prints a structured line under `kamori-logs` in the Compose
output. Those lines are the evidence the chapter's investigation reads (**Code 9.6**).

## Bug present (intentional — the subject of the investigation)

ToDo Mate ships in the **pre-investigation (buggy) state** shown in **Code 9.5**, so the reader
can reproduce the report ("tasks disappear after a refresh") and follow the loop.
`src/store/taskStore.ts` carries **two** stacked persistence defects:

1. **Key mismatch.** `saveTasks` writes under `"todo-items"`; `loadTasks` reads from `"tasks"`.
   After a refresh the read hits an empty key and the task list comes back empty — the task
   "disappears." This is the defect the reader fixes in **Code 9.7** (read via the shared
   `STORAGE_KEY`).
2. **Property mismatch.** `loadTasks` maps `item.title`, but `saveTasks` serialises tasks whose
   text lives on `item.text`. Once the key is unified (Code 9.7), tasks load but every label
   renders blank because `text` is `undefined`. This is the second defect, revealed in
   **Code 9.8** and fixed in **Code 9.9** (map `item.text`).

The two defects are stacked deliberately: the first fix (Code 9.7) does not close the
investigation, which is what forces the loop back to **gather** for a second pass — the whole
point of the chapter.

## Kamori evidence the app emits (Code 9.6)

The frontend logs structured events to Kamori at the persistence boundary. Creating a task then
refreshing produces this sequence (shown in full, in real Kamori JSON, in `code-listings/code-9.6.md`):

```
task_created        task_id=<uuid>   title="Buy milk"
storage_write       key="todo-items"  item_count=1  status="success"
page_refresh
storage_read        key="tasks"       item_count=0  status="success"
task_list_rendered  item_count=0
```

The write succeeds under `todo-items`; the later read checks `tasks` and returns nothing. The
log records what happened; it does not interpret it. (Querying Kamori through MCP is deferred to
a later chapter — here Kamori is only a source of evidence.)

Log format: **Kamori** (`service` / `level` / `message` / `trace_id` / …fields, `received_at`
added on ingest), never logfmt. `trace_id` is stamped immediately after `message`. In print,
every `trace_id` uses the canonical value `trc_51y8un`.

## Changed from Chapter 8 (todo-mate)

- **Bug swapped.** Chapter 8's *skipped-write* bug (`saveTasks` guarded by a "serialized list
  empty" check, `STORAGE_KEY = 'todo-tasks'`) is removed. `taskStore.ts` is rewritten so the
  write always records `item_count=1`; the persistence defect now lives entirely in
  `taskStore.ts` as the **key + property mismatch** of Code 9.5. `useTasks.ts` now calls
  `saveTasks(next)` with the current list.
- **Logging switched to structured Kamori events.** The frontend's `[todo:…]` message strings on
  the persistence path are replaced with the event names the investigation reads:
  `task_created` (`useTasks.ts`), `storage_write` / `storage_read` (`taskStore.ts`),
  `page_refresh` (`useTasks.ts`), `task_list_rendered` (`App.tsx`). The `logger` infrastructure
  (`src/utils/logger.ts`) is unchanged — only the call sites changed.
- **Version** bumped to `v1.0.0-chapter-9`.

Everything else in `todo-mate/` (Docker, `server/`, components, configs) is carried from Chapter 8
unchanged. The `server/` backend already emits event-style logs and is not part of the
localStorage bug, so it is untouched.

## Code listings

| Listing | File / subject | Role |
| --- | --- | --- |
| Code 9.1 | prompt (a simple question) | asks Claude for a conclusion before evidence exists |
| Code 9.2 | prompt (the investigation prompt) | the real starting input: "investigate … do not change any code yet" |
| Code 9.3 | `rg "localStorage" src` | the search that narrows the investigation to the persistence code |
| Code 9.4 | `rg` result | the two files it surfaces: `taskStore.ts` + `useTasks.ts` |
| Code 9.5 | `src/store/taskStore.ts` (shipped state) | both seeded defects — write `todo-items`, read `tasks`, map `item.title` |
| Code 9.6 | Kamori trace | the runtime evidence the app emits |
| Code 9.7 | `src/store/taskStore.ts` (fix 1) | read via shared `STORAGE_KEY` — closes the key mismatch |
| Code 9.8 | `loadTasks` (excerpt) | the surviving property-mapping defect (`item.title`) |
| Code 9.9 | `loadTasks` (fix 2) | map `item.text` — closes the investigation |

> Code 9.5 and Code 9.7–9.9 are **excerpts** of the persistence path. The shipped
> `taskStore.ts` reproduces their buggy lines verbatim and adds the `storage_write` /
> `storage_read` Kamori calls that produce Code 9.6 (the listings omit the logging lines for
> focus). See the production notes.

## Carried forward (unchanged from Chapter 8)

- `.claude/skills/` — all **8** skills (byte-identical to Chapter 8): `acceptance-criteria-builder`,
  `bug-ticket-from-logs`, `change-set-summary`, `code-review-checklist`, `commit-message-helper`,
  `handoff-summary`, `pr-summary`, `repo-orientation`. Not exercised by this chapter, carried so
  the branch is a complete cumulative snapshot.
- `workflows/` — all **8** workflow packages (byte-identical to Chapter 8): `bug-repro-guide`,
  `bug-triage-from-evidence`, `regression-checklist`, `release-note`, `release-risk-check`,
  `test-plan-generator`, `weekly-status`, `workflow-audit-checklist`.

## Companion SDK

`sdk/fix-bug.ts` (inside this chapter folder) drives this same gather → act → verify loop from
code via `query({ prompt, options })`. It sets `cwd` to `../todo-mate` so the agent reads and
edits `src/store/taskStore.ts` — the seeded bug. Its `allowedTools` map one-to-one onto the loop
movements (Gather → `Grep`/`Glob`/`Read`; Act → `Edit`; Verify → `Bash`), and the inline comments
label each line with the chapter concept and code listing it reflects. Run it with `npm run fix-bug`
from `chapter-9/sdk/` (needs `ANTHROPIC_API_KEY`). It is the optional TypeScript companion track
introduced from Part III; the seeded bug must be present for the loop to have something to fix.
