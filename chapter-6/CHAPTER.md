# Chapter 6: From Personal Prompt to Reusable Workflow

## Folder: `chapter-6`

## What's in this `chapter-6` folder

The same ToDo Mate application and the same finished Skill library as Chapter 5. The focus of this chapter is not the Skill — it is the **workflow** that sits around it. You turn a repeated personal prompt pattern ("take supplied evidence and produce a handoff-ready bug report") into a reusable, transferable workflow artifact at `workflows/bug-triage-from-evidence/WORKFLOW.md`.

`bug-ticket-from-logs` remains the **spine skill**, unchanged from Chapter 5. It becomes one step inside a larger process. The orbit skills `repo-orientation`, `acceptance-criteria-builder`, and `handoff-summary` support the surrounding steps without dominating them.

## Bugs present

Same application bugs as Chapter 5 (the app is carried forward, version-bumped to `v1.0.0-chapter-6`):

1. **Persistence bug** (from Chapter 2) — tasks disappear after a page refresh. Root cause in `src/store/taskStore.ts`: the write key (`todo-tasks`) and read key (`todo-items`) do not match, and `useTasks.ts` logs `[todo:persist] skipped write because serialized task list was empty`. This is the bug the chapter uses as evidence for the triage workflow.
2. **Filter state bug** (from Chapter 3) — the active filter resets on refresh. Root cause: filter write key (`filter`) and read key (`filter-state`) also do not match.

The chapter only investigates the persistence bug; it stops at a triage artifact and does **not** fix it.

## New in this chapter vs Chapter 5

- **`workflows/` directory (NEW)** — a plain-Markdown convention for process artifacts that both a human and Claude can read. There is no `/workflows` command and no automatic loading; you point Claude at a `WORKFLOW.md` path by name.
  - `workflows/bug-triage-from-evidence/WORKFLOW.md` — the spine workflow built across Listings 6.2–6.19. Composes `repo-orientation` → `bug-ticket-from-logs` → `acceptance-criteria-builder` → `handoff-summary`.
  - `workflows/release-note/WORKFLOW.md` — companion workflow. Composes `pr-summary` + `commit-message-helper`.
  - `workflows/weekly-status/WORKFLOW.md` — companion workflow. Composes `repo-orientation` + `pr-summary` + `acceptance-criteria-builder`.
- **`change-set-summary` Skill (NEW in the library)** — added to `.claude/skills/` alongside the seven carried Skills. Not referenced by any Chapter 6 workflow or by the chapter prose; it is part of the growing shared library.

## Folder Structure

```
chapter-6/
  CHAPTER.md
  .claude/
    skills/
      bug-ticket-from-logs/      ← spine skill (carried from Ch5, unchanged)
        SKILL.md
        references/evidence-rules.md
        templates/bug-ticket.md
      repo-orientation/          ← orbit skill (carried)
        SKILL.md
        references/repo-overview-template.md
      acceptance-criteria-builder/  ← orbit skill (carried)
        SKILL.md
        references/ac-rules.md
        templates/acceptance-criteria.md
      handoff-summary/           ← orbit skill (carried)
        SKILL.md
        references/handoff-rules.md
        templates/handoff-summary.md
      pr-summary/                ← used by companion workflows (carried)
        SKILL.md
        references/pr-summary-rules.md
        templates/pr-summary.md
      commit-message-helper/     ← used by release-note (carried)
        SKILL.md
        references/commit-message-examples.md
      code-review-checklist/     ← carried library skill (not used in Ch6)
        SKILL.md
        references/review-rules.md
        templates/code-review-checklist.md
      change-set-summary/        ← NEW library skill (not used in Ch6)
        SKILL.md
        references/change-set-rules.md
        templates/change-set-summary.md
  workflows/
    bug-triage-from-evidence/
      WORKFLOW.md                ← spine workflow (Listings 6.2–6.19)
    release-note/
      WORKFLOW.md                ← companion workflow
    weekly-status/
      WORKFLOW.md                ← companion workflow
  todo-mate/
    docker-compose.yml
    Dockerfile.frontend
    Dockerfile.backend
    .env.example
    .gitignore
    index.html
    package.json
    tsconfig.json
    vite.config.ts
    index.html
    src/
      App.tsx
      main.tsx
      index.css
      types.ts
      components/  (EmptyState, TaskFilter, TaskForm, TaskItem, TaskList)
      hooks/useTasks.ts
      store/taskStore.ts
      utils/logger.ts
    server/
      src/index.ts
      src/logger.ts
      tsconfig.json
```

## How to run

```bash
docker compose up --build
```

Open the ToDo Mate application at http://localhost:5173. Watch the terminal running `docker compose up` — add a task and a log line appears under `kamori-logs` in the Docker Compose output. Copy it and paste it into a Claude session as evidence.

## Exercise

Invoke the bug-triage workflow by name and confirm it composes the four Skills as one process instead of four separate requests:

```
Read `workflows/bug-triage-from-evidence/WORKFLOW.md` and use it for this issue.

Evidence:
A task appears to save in the ToDo Mate application, but disappears after refresh.
The current branch is `chapter-6`.

Reproduction note:
1. Add a new task called "Buy milk".
2. Click Save.
3. The task appears in the visible list.
4. Refresh the page.
5. The task is gone.

Console excerpt:
[todo:save] submit received { title: "Buy milk" }
[todo:save] task added to visible state { id: "b7b4cd3c-5541-4b56-8742-9c3dbfca29b2" }
[todo:persist] save requested
[todo:persist] skipped write because serialized task list was empty
[todo:init] loaded tasks from localStorage { count: 0 }

Create the triage artifact and handoff note. Do not edit files or fix the bug yet.
```

Confirm the response runs `repo-orientation` → `bug-ticket-from-logs` → `acceptance-criteria-builder` → `handoff-summary` and stops after the handoff-ready triage artifact, with no source files edited and no fix attempted. Then open `workflows/release-note/WORKFLOW.md` and `workflows/weekly-status/WORKFLOW.md` and read their `## Purpose` sections to see the same four-part structure applied to lighter orbit workflows.
