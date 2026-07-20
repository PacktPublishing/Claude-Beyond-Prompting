# `chapter-11/sdk/` — Optional TypeScript Companion

**Last verified against Agent SDK (TypeScript) `@anthropic-ai/claude-agent-sdk@0.3.207` (July 2026).**

This folder is **optional**. Chapter 11 is about the **agentic harness**: the coordination layer
between the foundation model and the working environment. The chapter's key claim is that you can
*drive the same harness from code* — the CLI and the Agent SDK load the **same** project files
(`CLAUDE.md`, `.claude/skills/`, hooks) from the **same** locations.

This `sdk/` track is the "From Markdown to Code" companion. It holds two files:

| File | Chapter twin | What it shows |
| --- | --- | --- |
| `bug-ticket-from-logs.ts` | "From Markdown to Code" (the `query({...})` snippet) + the `bug-ticket-from-logs` skill | The harness **loading this repository's control plane**: `settingSources` loads your `CLAUDE.md` / skills / hooks, `skills: "all"` enables the skill you already wrote. |
| `fix-bug.ts` | The gather → act → verify loop (carried from Ch9/10) | The **same harness** driving the loop against the ToDo Mate app. |

## The two options that do the work (`bug-ticket-from-logs.ts`)

```ts
query({
  prompt: "Turn these logs into a bug ticket",
  options: {
    settingSources: ["user", "project"], // load your CLAUDE.md, skills, hooks
    skills: "all",                        // enable the skills you already wrote
    allowedTools: ["Read"],
  },
});
```

- **`settingSources: ["user", "project"]`** — tells the SDK to load your project's files. `"project"`
  reads from the working directory (`cwd`): its `CLAUDE.md`, `.claude/rules`, `.claude/skills/`, and
  hooks — the exact files the CLI reads when you `cd` into the project and run `claude`.
- **`skills: "all"`** — enables the skills it just loaded. The `bug-ticket-from-logs` skill you wrote
  in Part II runs **unchanged**; you do not re-register or port it.
- **`allowedTools: ["Read"]`** — the harness's permission boundary. Drafting a bug ticket is
  read-only, so no edit or command tools are granted. The model may *propose* actions; the harness
  decides what can run.

**`cwd` = the project root, not the app.** In this companion repository the control-plane files live
at the **chapter root** (`chapter-11/CLAUDE.md`, `chapter-11/.claude/skills/`), and the ToDo Mate app
lives one level down in `todo-mate/`. So `bug-ticket-from-logs.ts` sets `cwd` to `..` (the chapter
root) — that is the directory `settingSources: ["project"]` loads `CLAUDE.md` and `.claude/skills/`
from. `fix-bug.ts`, by contrast, sets `cwd` to `../todo-mate` because it operates **on the app** (it
reads and edits `src/store/taskStore.ts`) and does not use `settingSources`.

## Setup

```bash
cd chapter-11/sdk
npm install
export ANTHROPIC_API_KEY=your-api-key   # the SDK reads this from the environment
```

## Run

```bash
npm run bug-ticket   # loads this repo's CLAUDE.md + skills, drafts a bug ticket (read-only)
npm run fix-bug      # drives the gather -> act -> verify loop against ../todo-mate
```

`bug-ticket-from-logs.ts` supplies the *method* (the skill); you supply the *evidence* — append the
log lines to the prompt, or point the `Read` tool at a log file. `fix-bug.ts` runs with
`permissionMode: "acceptEdits"` so the loop proceeds unattended; the seeded persistence bug must be
present for it to have something to fix.

The inline comments in both files label each line with the Chapter 11 concept it reflects (harness,
control plane, behavior configuration / permissions, result synthesis, supervision).

## Obsolescence

The Agent SDK evolves. If an option name or message shape here no longer matches the current SDK,
trust the [current reference](https://code.claude.com/docs/en/agent-sdk/overview) over this code.
The durable skill is reading the reference and mapping the concept — not memorizing this API surface.
