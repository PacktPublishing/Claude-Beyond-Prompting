# Chapter 5: Designing Skills That Actually Help

## Folder: `chapter-5`

## What's in this `todo-mate` folder

Same application bugs as Chapter 4. The focus is on refining `bug-ticket-from-logs` so it triggers reliably, stays within its boundary, and handles variation without drifting. The Skill gains a use case section, an `Always / Ask first / Never` scope block, matching and non-trigger examples, and a supporting reference file for evidence rules.

## Bugs present

1. **Persistence bug** (from Chapter 2) — tasks disappear after a page refresh.
2. **Filter state bug** (from Chapter 3) — the active filter resets to `All` on every page refresh.

## New in this `todo-mate` folder vs Chapter 4

- `.claude/skills/bug-ticket-from-logs/SKILL.md` — v2: tighter frontmatter description, `## Use case`, `## Scope` with `Always / Ask first / Never`, `## Matching requests`, `## Nearby requests that do not belong here`.
- `.claude/skills/bug-ticket-from-logs/references/evidence-rules.md` — evidence handling rules moved out of the main Skill body into a supporting file.

## Folder Structure

```
chapter-5/
  .claude/
    skills/
      bug-ticket-from-logs/
        SKILL.md                  ← v2: use case + scope + examples
        templates/
          bug-ticket.md
        references/
          evidence-rules.md       ← NEW
      commit-message-helper/
        SKILL.md
        references/
          commit-message-examples.md
      repo-orientation/
        SKILL.md
        references/
          repo-overview-template.md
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

## How to run

```bash
docker compose up
```

## Exercise

Run the three variation checks from Section 5.5 in separate Claude Code sessions:

**Direct trigger** — paste the Kamori log and ask: `Turn these logs into a bug ticket.` Confirm that Claude loads the Skill, reads `references/evidence-rules.md`, reads the template, and produces a structured ticket.

**Paraphrased trigger** — ask: `Can you draft a GitHub issue from this stack trace and trace ID?` with the same log. Confirm the Skill still loads and the output follows the template.

**Non-trigger** — ask: `Explain what this localStorage error means.` Confirm the Skill does not load and Claude answers directly.

After each test, fill in the variation note template (Listing 5-25): record what you expected, what you observed, and — if anything differed — name the single smallest change to make. Do not edit the Skill until you have written the note.
