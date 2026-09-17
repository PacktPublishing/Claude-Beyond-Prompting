# Chapter 8: Testing, Maintaining, and Sharing AI Workflows

## Folder: `chapter-8`

## What's in this folder

This chapter adds a full support package around `workflows/bug-triage-from-evidence`
so another person can inspect it, test it, maintain it, and use it without guessing.
No new skills are added. The Todo app carries a new persistence bug (see below) whose
log output matches the fixture in `workflows/bug-triage-from-evidence/tests/fixtures.md`.

The reader should have completed Chapters 1–7 before working through this chapter.

## Bugs present

1. **Skipped-write bug** (new in Chapter 8) — tasks appear in the UI after clicking
   Add but disappear after a page refresh. `addTask` calls `saveTasks(tasks)` with the
   old (empty) state instead of `saveTasks(next)`. `saveTasks` guards against an empty
   serialized list and skips the write, logging:
   ```
   [todo:persist] skipped write because serialized task list was empty
   ```
   This bug is intentional. It provides the Kamori log evidence used in the triage fixture.

## Fixed from Chapter 7

- The split storage-key bug (`TASKS_WRITE_KEY` / `TASKS_READ_KEY`) is resolved.
  `taskStore.ts` now uses a single `STORAGE_KEY` for both reads and writes.
- The split filter-key bug (`FILTER_WRITE_KEY` / `FILTER_READ_KEY`) is resolved.
  `taskStore.ts` now uses a single `FILTER_KEY` for both reads and writes.
- The post-save verification step and its warning are removed.

## New in this folder vs Chapter 7

The full `workflows/bug-triage-from-evidence/` package:

- `README.md` — entry point for users new to the workflow (Code 8.13)
- `tests/trigger-cases.md` — direct, paraphrased, edge, and non-trigger cases (Code 8.4)
- `tests/fixtures.md` — clean supplied-evidence fixture for the Todo task-save failure (Code 8.5)
- `tests/expected-output.md` — rules for a reviewable workflow output (Code 8.6)
- `tests/core-case.md` — combined test: trigger + fixture + expected output (Code 8.7)
- `maintenance/workflow-failure-checklist.md` — reusable checklist of failure modes (Codes 8.1–8.2)
- `maintenance/weak-points.md` — named risks for this workflow (Code 8.3)
- `maintenance/OWNERS.md` — stewardship assignment (Code 8.8)
- `maintenance/VERSION.md` — current version and assumptions (Code 8.9)
- `maintenance/CHANGELOG.md` — versioned record of changes and reasons (Code 8.10)
- `maintenance/scope-note.md` — what this workflow is and is not for (Code 8.11)
- `maintenance/revision-triggers.md` — signals that warrant a workflow revision (Code 8.12)
- `review/review-checklist.md` — pre-merge checklist for workflow changes (Code 8.14)
- `review/human-approval-boundaries.md` — what Claude may do vs what humans must approve (Code 8.15)

Companion workflow packages (orbit examples with the same package structure):

- `workflows/bug-repro-guide/`
- `workflows/regression-checklist/`
- `workflows/release-note/`
- `workflows/release-risk-check/`
- `workflows/test-plan-generator/`
- `workflows/weekly-status/`
- `workflows/workflow-audit-checklist/`

## What carries forward from Chapter 7

- `.claude/skills/` — all eight skills unchanged (bug-ticket-from-logs, handoff-summary,
  acceptance-criteria-builder, code-review-checklist, commit-message-helper,
  pr-summary, repo-orientation, change-set-summary).
- `workflows/bug-triage-from-evidence/WORKFLOW.md` — unchanged from Chapter 7.

## Folder structure

```
chapter-8/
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
    code-8.1.md  …  code-8.17.md
  todo-mate/             ← skipped-write bug present
    src/
      hooks/useTasks.ts  ← saveTasks(tasks) instead of saveTasks(next)
      store/taskStore.ts ← empty-list guard, unified storage key
    ...
  workflows/
    bug-triage-from-evidence/
      WORKFLOW.md
      README.md
      tests/
        trigger-cases.md
        fixtures.md
        expected-output.md
        core-case.md
      maintenance/
        workflow-failure-checklist.md
        weak-points.md
        OWNERS.md
        VERSION.md
        CHANGELOG.md
        scope-note.md
        revision-triggers.md
      review/
        review-checklist.md
        human-approval-boundaries.md
    bug-repro-guide/       ← companion example
    regression-checklist/  ← companion example
    release-note/          ← companion example
    release-risk-check/    ← companion example
    test-plan-generator/   ← companion example
    weekly-status/         ← companion example
    workflow-audit-checklist/ ← companion example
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
docker compose up
```

## Reproducing the bug

1. Open the Todo app in the browser.
2. Add a task (e.g. "Buy milk").
3. Confirm the task appears in the list.
4. Open the browser console — note the `[todo:persist] skipped write because serialized task list was empty` warning.
5. Refresh the page — the task is gone.

The browser console prints each event in Kamori format (`message { key: "value" }`). The
same events are sent to the Kamori log server as structured JSON records — visible under
`kamori-logs` in the `docker compose up` output, or via `http://localhost:3110/v1/logs`.
Those JSON records are what the fixture in
`workflows/bug-triage-from-evidence/tests/fixtures.md` captures.
