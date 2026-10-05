# Chapter 11: Claude Code and the New Working Environment

## Folder: `chapter-11`

## What's in this folder

This chapter has **no new skill and no new workflow**. Its main artifact is a project-level
**`CLAUDE.md`** — ToDo Mate's standing operating contract for Claude Code — built section by section
from **Code 11.1–11.5**. The chapter's frame is architectural: it separates the **foundation model**,
the **agentic harness** (Claude Code), and the **working environment** (the repository + its live
state), with **human governance** around them. `CLAUDE.md` is the control plane's operating contract.

The `sdk/` track gains a second companion, **`bug-ticket-from-logs.ts`**, the "From Markdown to Code"
example: the same harness driven from code, loading *this repository's* `CLAUDE.md` and skills via
`settingSources` + `skills`.

The reader should have completed Chapters 1–10 before working through this chapter.

## How to run

All npm and Docker commands run from `todo-mate/` (that is where `package.json` and
`docker-compose.yml` live), not the chapter root:

```
cd todo-mate
docker compose up --build
```

Then open the ToDo Mate application at http://localhost:5173. When you run Claude Code from the
chapter root (`cd chapter-11 && claude`), the harness loads `chapter-11/CLAUDE.md` and
`chapter-11/.claude/` into every session before any prompt.

## The main artifact — `CLAUDE.md`

`CLAUDE.md` lives at the **chapter (project) root**, a sibling of `.claude/` and `todo-mate/` — it is
a Claude Code control-plane artifact, not app code, so it does not live inside `todo-mate/`. It is the
**verbatim** concatenation of the five listings (verified byte-for-byte against
`code-listings/code-11.1.md … code-11.5.md`):

| Listing | Section | What it encodes (the rule the code cannot explain) |
| --- | --- | --- |
| Code 11.1 | `# ToDo Mate` | Names the load-bearing parts: Vite/React/TS frontend, localStorage persistence, Express backend, Kamori logging. |
| Code 11.2 | `## Project conventions` | Component/hook layout; **all** localStorage access lives in `src/store/taskStore.ts`; structured Kamori log fields (`service`, `level`, `message`, `trace_id`) must not be renamed. |
| Code 11.3 | `## Testing expectations` | No test suite yet; all npm/Docker commands run from `todo-mate/`: `cd todo-mate` then `npm run build`, exercise with `npm run dev` (and a browser-capable tool when the UI changes), or `docker compose up --build` when the change touches logging; state the check, or name the human check if none was possible. |
| Code 11.4 | `## Editing boundaries` | Ask before touching dependencies, Docker/Vite config, localStorage key names, or `/api/tasks` shape; fix only what was asked. |
| Code 11.5 | `## Communication` | Handoff: files changed + why + checks run; state suspected root cause before a fix; reviewer note for PRs. |

> **Path note (P1).** The listings use app-root-relative paths (`src/components`, `src/hooks`,
> `src/store/taskStore.ts`). In this companion repo the app is nested under `todo-mate/`, so those
> paths resolve under `todo-mate/`. Content is kept **1:1** with the listings (the source of truth);
> the paths read naturally because ToDo Mate is "the running project for this book." See production
> notes for the optional manuscript clarification.

## Companion SDK — "From Markdown to Code"

The chapter shows the CLI and the SDK loading the **same** filesystem artifacts. `sdk/`:

- **`bug-ticket-from-logs.ts`** (new) — reproduces the chapter's `query({...})` snippet 1:1:
  `settingSources: ["user", "project"]` loads `CLAUDE.md` / skills / hooks, `skills: "all"` enables
  the `bug-ticket-from-logs` skill you already wrote, `allowedTools: ["Read"]` is the read-only
  permission boundary. Its `cwd` is the **chapter root** (where `CLAUDE.md` + `.claude/skills/` live).
- **`fix-bug.ts`** (carried from Ch9/10) — the gather → act → verify loop against the app; `cwd` is
  `../todo-mate`. Header reframed to Chapter 11's "same harness, driven from code" lens; loop code
  unchanged.

Run with `npm run bug-ticket` / `npm run fix-bug` from `chapter-11/sdk/` (needs `ANTHROPIC_API_KEY`).
See `sdk/README.md` for how the track loads this repository's `CLAUDE.md` and skills.

## The bug is unchanged (carried from Ch9/10)

ToDo Mate still ships in the seeded buggy state (key + property mismatch in `src/store/taskStore.ts`)
so `fix-bug.ts` has something to fix and the CLAUDE.md storage/logging rules have a concrete failure
mode to protect against. The chapter does not fix it in prose.

## Carried forward (unchanged from Chapter 10)

- `.claude/skills/` — all 8 skills, byte-identical. The chapter names the `bug-ticket-from-logs`
  skill (the SDK example loads it via `skills: "all"`); all 8 are carried so the branch is a complete
  cumulative snapshot.
- `workflows/` — all 8 workflow packages, byte-identical. No workflow is invoked this chapter.
- `todo-mate/` — the whole app, byte-identical **except** `package.json` (version →
  `v1.0.0-chapter-11`). Seeded bug, Kamori logging, and `rg "localStorage" src` → two files unchanged.

## Changed from Chapter 10

- **`CLAUDE.md`** — the chapter's main artifact (Code 11.1–11.5 concatenated 1:1). Present at the
  chapter root.
- **`code-listings/`** — Chapter 10's `code-10.1` dropped; `code-11.1`–`code-11.5` added.
- **`sdk/bug-ticket-from-logs.ts`** — new companion (the `query({...})` snippet, runnable).
- **`sdk/fix-bug.ts`** — carried; header reframed to Chapter 11 + path strings updated; loop code
  identical to Ch10.
- **`sdk/{package.json, README.md}`** — `bug-ticket` script added; version → `1.0.0-chapter-11`;
  README rewritten to cover both companions and the `settingSources`/`skills` loading.
- **`todo-mate/package.json`** — version → `v1.0.0-chapter-11`.
- **`CHAPTER.md`** — this file, authored fresh.

## Not created (mentioned only as previews)

The chapter mentions `.claude/rules`, hooks, commands, subagents, and MCP as control-plane elements,
but defers their configuration to later chapters (hooks/MCP → Ch14) and supplies **no listing** for
them. None is created here — doing so would be inventing unrequested content. `CLAUDE.md` is the only
control-plane artifact the chapter actually builds.
