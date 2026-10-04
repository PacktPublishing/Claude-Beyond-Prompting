# Chapter 10: Chat Assistant, IDE Agent, Background Agent

## Folder: `chapter-10`

## What's in this folder

This chapter has **no new skill and no new workflow**. Like Chapter 9 it is a **conceptual**
chapter: instead of tracing the agentic loop through one investigation, it maps the **three
execution environments** the same loop can run in —

1. the **chat window** (works only from evidence you supply or pre-connected, scoped sources),
2. the **IDE / terminal** (repository-aware; gather, act, and verify happen directly on the project),
3. the **background agent** (a headless surface you *build*; you delegate the task and review the
   result later).

The deliverable the reader interacts with is unchanged: the running ToDo Mate app, the same seeded
persistence bug, and the same Kamori trace. The single code listing (`code-10.1`) is the *minimal
evidence package* a chat window works from. The `sdk/` companion is the concrete **background /
headless surface** — the same loop, started from code with no interactive session.

The reader should have completed Chapters 1–9 before working through this chapter.

## How to run

From this folder:

```
docker compose up --build
```

Then open the ToDo Mate application at http://localhost:5173. Watch the terminal running
`docker compose up`; each action prints a structured Kamori line under `kamori-logs` in the Compose
output. Those lines are the evidence the chapter's environments read.

## The three environments (the chapter's spine)

| Environment | Where evidence comes from | Who acts / verifies | Supervision |
| --- | --- | --- | --- |
| **Chat window** | Only what you paste, or a pre-connected scoped source. The assistant does **not** explore on its own. | You run commands and paste results back. | Live, every step. |
| **IDE / terminal** | The assistant explores the repository directly (`rg`, read files, run commands). | The assistant gathers, edits, and runs checks itself. | Live, but the assistant drives the loop. |
| **Background agent** | Repository-level, like the IDE. | The agent investigates, changes, validates, and returns a result (e.g. a pull request) unattended. | Delayed — you review the outcome. |

The chapter's payoff is a **task-first framework**: classify the work by the environment it needs
(does it need active exploration? can it run without your live involvement?), *then* pick the tool.
Product names (Copilot, Codex, Cursor, Claude Code) are "moving targets" — every product is
expanding into adjacent surfaces, so you organize around the framework, not the product.

## The bug is unchanged (carried from Chapter 9)

ToDo Mate ships in the **same pre-investigation (buggy) state** as Chapter 9 — the key + property
mismatch in `src/store/taskStore.ts`:

1. **Key mismatch.** `saveTasks` writes under `"todo-items"`; `loadTasks` reads from `"tasks"`.
   The task "disappears" after a refresh.
2. **Property mismatch.** `loadTasks` maps `item.title` but the stored text lives on `item.text`;
   once the key is unified, tasks load but every label renders blank.

Chapter 10 does not fix this bug in prose. It uses it to show how the **same** investigation feels
different in each environment: it begins in the chat window (limited evidence), moves into the IDE
(where the repository can be explored and the root cause found), and its cleanup tasks suit
background execution.

## Code listing

| Listing | Subject | Role |
| --- | --- | --- |
| Code 10.1 | Minimal evidence package | The user report plus a single Kamori console line — all the chat window has to reason from. |

**Code 10.1 uses the app's real Kamori console output.** ToDo Mate's frontend logs in Kamori format
(`message { key: "value" }`, see `src/utils/logger.ts`), so saving a task prints:

```
storage_write { key: "todo-items", item_count: 1, status: "success" }
```

This is the whole point of "The Limits of the Chat Window": the pasted evidence shows the **write
succeeded** but omits the later `storage_read key="tasks"` line that would reveal the mismatch. The
chat assistant can rank hypotheses but cannot gather that missing line itself — only the IDE /
background surfaces can. (The manuscript currently prints `Saved item successfully.` for Code 10.1;
the shipped app never emits that string. See the production notes — the manuscript line should be
changed to the Kamori console line above.)

## Companion SDK — the background surface

`sdk/fix-bug.ts` is the **same** `query({ prompt, options })` loop from Chapter 9, recast as this
chapter's **background / headless surface**. Nothing about the loop changes; what changes is that a
script starts it and no one is present while it runs. Its inline comments now map each line to a
Chapter 10 concept (scoped access, delegated execution, the shifted review model). Run it with
`npm run fix-bug` from `chapter-10/sdk/` (needs `ANTHROPIC_API_KEY`). The seeded bug must be present
for the loop to have something to fix.

## Carried forward (unchanged from Chapter 9)

- `.claude/skills/` — all 8 skills, byte-identical. The chapter names the `bug-ticket-from-logs`
  skill and the `bug-triage-from-evidence` workflow as examples of chat-window-friendly work; both
  are carried. The `bug-triage-from-evidence` workflow depends on `acceptance-criteria-builder`,
  `bug-ticket-from-logs`, `handoff-summary`, and `repo-orientation` — all present in the 8, so the
  "a workflow needs all its skills" rule is satisfied.
- `workflows/` — all 8 workflow packages carried forward. 7 are byte-identical to Chapter 9;
  `bug-triage-from-evidence` has doc-only edits in its supporting files (`README.md`, `maintenance/`,
  `review/`, `tests/`) — its `WORKFLOW.md` and `VERSION.md` (0.3) are unchanged, so the workflow's
  behavior and its skill dependencies are identical.
- `todo-mate/` — the whole app, byte-identical **except** `package.json` (version bumped to
  `v1.0.0-chapter-10`) and one-line comments in `src/store/taskStore.ts` and `src/App.tsx` (stale
  "Code 9.3" references removed). The seeded bug, the Kamori logging, and `rg "localStorage" src`
  returning two files are all unchanged.

## Changed from Chapter 9

- **`code-listings/`** — Chapter 9's `code-9.1`–`code-9.6` dropped; `code-10.1` added.
- **`todo-mate/package.json`** — version → `v1.0.0-chapter-10` (per-chapter snapshot convention).
- **`todo-mate/src/store/taskStore.ts`** and **`src/App.tsx`** — comment-only: removed stale
  "Code 9.3" listing references; bug and logic unchanged.
- **`sdk/`** — the loop code body is identical; the header comment, inline concept labels,
  `README.md`, and `package.json` description/version are reframed from Chapter 9's "code twin of the
  loop" to Chapter 10's "headless surface a background agent is built on."
- **`CHAPTER.md`** — this file, authored fresh.
