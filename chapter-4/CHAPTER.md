# Chapter 4: Your First Skill

## Folder: `chapter-4`

## What's in this chapter

The `todo-mate` app carries the same application bugs as Chapter 3. The significant addition is the `.claude/skills/` directory (at the chapter root, beside `todo-mate/`) containing the first working Skills. `bug-ticket-from-logs` is the spine Skill built step by step in the chapter. `commit-message-helper` and `repo-orientation` are the two orbit Skills refined at the end. Four further orbit Skills (`pr-summary`, `acceptance-criteria-builder`, `handoff-summary`, `code-review-checklist`) are included as sketches: each has a frontmatter description and a short instruction body, not the full method.

## Bugs present

1. **Persistence bug** (from Chapter 2) — tasks disappear after a page refresh.
2. **Filter state bug** (from Chapter 3) — the active filter resets to `All` on every page refresh.

## New in this chapter vs Chapter 3

- `.claude/skills/bug-ticket-from-logs/SKILL.md` — v1: frontmatter trigger, 8-step method, Kamori evidence handling, guardrails.
- `.claude/skills/bug-ticket-from-logs/templates/bug-ticket.md` — output template.
- `.claude/skills/commit-message-helper/SKILL.md` — orbit Skill.
- `.claude/skills/repo-orientation/SKILL.md` — orbit Skill.
- `.claude/skills/pr-summary/SKILL.md` — orbit Skill sketch.
- `.claude/skills/acceptance-criteria-builder/SKILL.md` — orbit Skill sketch.
- `.claude/skills/handoff-summary/SKILL.md` — orbit Skill sketch.
- `.claude/skills/code-review-checklist/SKILL.md` — orbit Skill sketch.

## File Structure

The `.claude/` folder sits at the chapter root, a sibling of `todo-mate/` (same convention as Chapters 5–8). It is read by Claude Code on your machine — the running app never uses it, so it is not part of the Docker image.

```
chapter-4/
  .claude/
    skills/
      bug-ticket-from-logs/
        SKILL.md
        templates/
          bug-ticket.md
      commit-message-helper/
        SKILL.md
      repo-orientation/
        SKILL.md
      pr-summary/
        SKILL.md
      acceptance-criteria-builder/
        SKILL.md
      handoff-summary/
        SKILL.md
      code-review-checklist/
        SKILL.md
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
      ...
    server/
      ...
```

## Where the evidence appears

The persistence bug produces evidence in two separate places, and they carry different messages:

- **Kamori (`kamori-logs` container)** — the frontend logger (`src/utils/logger.ts`) posts a structured `todo-web` entry when the post-submit verification fails: `Failed to persist task after form submit` with `details: "localStorage write returned undefined; UI displayed success state"`. This is the evidence used in the chapter (Code 4.27). Kamori adds `received_at`; the client stamps `trace_id` (`trc_` + 6 chars).
- **Browser DevTools console** — `loadTasks()` reads the `todo-items` key, which is empty because `saveTasks()` writes to `todo-tasks`, so `JSON.parse('')` throws and the store logs `Failed to load tasks from localStorage` (plus a `SyntaxError`) on every load and on every add. The `Failed to persist...` message never reaches the console; it goes only to Kamori.

## How to run

```bash
docker compose up --build
```

## Exercise

Start Claude Code from the project folder and run `/skills` to confirm the Skills are visible. Then test `bug-ticket-from-logs` with three requests in separate sessions:

**Direct trigger** — paste a Kamori log line and ask: `Turn these logs into a bug ticket.`

**Paraphrased trigger** — paste the same log and ask: `Can you make a GitHub issue from this error output?` — the Skill should still load.

**Non-trigger** — paste `saveTask` from `src/store/taskStore.ts` and ask: `Explain what this function does.` — the Skill must not load.

For each test confirm whether `Skill(bug-ticket-from-logs)` appears in Claude's output. Record what you observe using the variation note template from Listing 5-25 (a preview of Chapter 5's testing approach).
