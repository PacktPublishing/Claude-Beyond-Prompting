# Chapter 7: A Skill, an Agent, or a Connected Workflow?

## Folder: `chapter-7`

## What's in this folder

This is a conceptual chapter. No new code is added to the ToDo Mate app. The
persistence bug from Chapter 2 remains intentionally present as the working
example for classifying tasks.

The reader should have completed Chapters 1–6 before working through this
chapter. The folder carries forward the full artifact state from Chapter 6:
the refined `bug-ticket-from-logs` skill, all accumulated skills, and the
`workflows/bug-triage-from-evidence` workflow from Chapter 6.

## Bugs present

1. **Persistence bug** (from Chapter 2) — tasks disappear after a page
   refresh. `saveTasks()` writes to `todo-items`; `loadTasks()` reads from
   `tasks`. The keys never match, so nothing survives a reload. (Chapter 9
   diagnoses and fixes this same mismatch.)
2. **Filter state bug** (from Chapter 3) — the active filter resets to `All`
   on every page refresh. Same cause: `saveFilter()` writes to `filter`;
   `loadFilter()` reads from `filter-state`.

Both bugs are intentional. This chapter uses them as classification examples,
not as repair targets.

## New in this folder vs Chapter 6

- `code-listings/code-7-1.md` — the four valid prompt examples from Code 7.1.
- `code-listings/code-7-2.md` — the three skill-level request examples from Code 7.2.
- `code-listings/code-7-3.md` — the Kamori MCP registration command from Code 7.3.
- `todo-mate/src/hooks/useTasks.ts` — the warn message is corrected to
  accurately describe the observable failure: `save verification failed: no
  tasks found in storage after write`. Chapter 6's message ("skipped write
  because serialized task list was empty") was misleading — the write
  happened, but to the wrong key.

## What carries forward from Chapter 6

- `.claude/skills/` — all eight skills (bug-ticket-from-logs, handoff-summary,
  acceptance-criteria-builder, code-review-checklist, commit-message-helper,
  pr-summary, repo-orientation, change-set-summary).
- `workflows/bug-triage-from-evidence/WORKFLOW.md` — the triage workflow
  introduced in Chapter 6. This is the workflow the chapter references
  throughout its classification examples.
- `workflows/release-note/` and `workflows/weekly-status/` — orbit workflows
  from Chapter 6.

## Folder structure

```
chapter-7/
  .claude/
    skills/
      bug-ticket-from-logs/
      handoff-summary/
      acceptance-criteria-builder/
      code-review-checklist/
      commit-message-helper/
      pr-summary/
      repo-orientation/
      change-set-summary/
  code-listings/
    code-7-1.md          ← valid prompt-level requests (Code 7.1)
    code-7-2.md          ← skill-level requests (Code 7.2)
    code-7-3.md          ← Kamori MCP registration command (Code 7.3)
  todo-mate/             ← same app, persistence bug still present
    ...
  workflows/
    bug-triage-from-evidence/
      WORKFLOW.md        ← from Chapter 6, carried forward unchanged
    release-note/
    weekly-status/
```

## How to run

```bash
cd todo-mate
npm install
npm run dev
```

Or with Docker (includes Kamori log server):

```bash
cd todo-mate
docker compose up --build
```

## Chapter exercise

Work through the decision table in Table 7.4. For each row, open the ToDo Mate app,
reproduce the visible failure (add a task, refresh — it is gone), and write
the request that matches that row's work shape:

- **Prompt** — paste the console warning and ask Claude to explain it.
- **Skill** — invoke `bug-ticket-from-logs` with the pasted Kamori rows.
- **Workflow** — ask Claude to follow `bug-triage-from-evidence` with supplied evidence.
- **Agent** — ask Claude to investigate, inspect files, make a fix, and verify.
- **Subagent** — ask for a file-list subtask or a reviewer subtask only.
- **Connected workflow / MCP** — describe what you would ask if Kamori were connected.

Compare the scope of each request. Notice where the stopping point changes.
