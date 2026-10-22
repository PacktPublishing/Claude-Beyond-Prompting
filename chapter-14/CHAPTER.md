# Chapter 14: Designing Your Own AI Workbench

## Folder: `chapter-14`

## What's in this chapter

Chapter 13 connected Claude Code to Kamori and kept every interaction read-only.
Chapter 14 assembles everything the book has built into one supervised
**workbench** that takes the ToDo Mate persistence bug from investigation to an
externally tracked issue:

```text
gather (repo + Kamori) → independent review → draft ticket → validate → human approval → file one issue
```

The app, its logging, the skills, the workflows, and the Kamori connection are
carried forward from Chapter 13 unchanged. Three parts are new, one for each gap
in the chapter's planning sheet (Table 14.1):

| Gap | New part | Where it lives |
| --- | --- | --- |
| Challenge the finding independently | `persistence-reviewer` subagent (Code 14.2) | `.claude/agents/persistence-reviewer.md` |
| Create an external issue | rcooni MCP connection (Code 14.3) | `todo-mate/.mcp.json` (`rcooni` → `http://localhost:3121/mcp`) |
| Enforce the filing precondition | `PreToolUse` hook + ask rule + deny rules (Code 14.4) | `todo-mate/.claude/settings.json`, `todo-mate/.claude/hooks/validate-rcooni-ticket.ts` |

The orchestration lives in the project's standing instructions: the
**Investigating and filing bugs** section of `CLAUDE.md` (Code 14.8). The same
sequence is also written into `workflows/bug-triage-from-evidence/WORKFLOW.md`
(a reviewer step before ticket creation and a filing step after validation) for
the "name the workflow" option (Code 14.6).

## The persistence bug (unchanged, on purpose)

`todo-mate` ships the same bug as Chapter 13 so the chapter can focus on the
handoffs rather than the diagnosis. Both faults are in `src/store/taskStore.ts`:

1. **Key mismatch**: `saveTasks` writes `WRITE_KEY = "todo-items"`, `loadTasks`
   reads `READ_KEY = "tasks"`. A reload reads an empty key and the list renders empty.
2. **Property mismatch (latent)**: `loadTasks` maps `item.title`, while saved tasks
   carry `text`. It only shows up once fault 1 is fixed (`mapped_text_missing > 0`).

The backend (`todo-api`) keeps an in-memory mirror of the tasks, so after a reload
`tasks_listed` still reports the task while the frontend shows none. The backend
count grows across Add actions until the backend container restarts.

## Logs: browser console and Kamori

Logging is identical to Chapter 13 (`src/utils/logger.ts`, `src/utils/trace.ts`).
Every event goes to the browser console as `message { key: value }` and to Kamori
as flat JSON (`service`, `level`, `message`, `trace_id`, fields; Kamori adds
`received_at`). One user action shares one `trace_id` across `todo-web` and
`todo-api`. All events are `info`; the bug produces no warning or error.

Add "Buy milk", then reload (captured from a live run; ids and timestamps differ per run):

```text
# browser console
task_created { trace_id: "trc_420bc7", task_id: "80f6bdb5-…", title: "Buy milk" }
storage_write { trace_id: "trc_420bc7", write_key: "todo-items", item_count: 1, status: "success" }
task_list_rendered { item_count: 1 }
# reload (React StrictMode runs the initializer twice in dev, so two pairs)
page_refresh { trace_id: "trc_703bea" }
storage_read { trace_id: "trc_703bea", read_key: "tasks", item_count: 0, mapped_text_missing: 0, status: "empty" }
page_refresh { trace_id: "trc_882a12" }
storage_read { trace_id: "trc_882a12", read_key: "tasks", item_count: 0, mapped_text_missing: 0, status: "empty" }
task_list_rendered { item_count: 0 }
```

```json
{"service":"todo-web","level":"info","message":"storage_write","trace_id":"trc_420bc7","write_key":"todo-items","item_count":1,"status":"success","received_at":"…"}
{"level":"info","service":"todo-api","message":"task_created","trace_id":"trc_420bc7","task_id":"…","title":"Buy milk","received_at":"…"}
{"service":"todo-web","level":"info","message":"storage_read","trace_id":"trc_703bea","read_key":"tasks","item_count":0,"mapped_text_missing":0,"status":"empty","received_at":"…"}
{"level":"info","service":"todo-api","message":"tasks_listed","trace_id":"trc_703bea","count":2,"received_at":"…"}
```

(`count` is 2 here because the backend still held a task from an earlier run. On
a fresh stack it is 1, as in Code 14.11.)

The chapter never prints raw log rows. Its only log evidence is Claude's own
summary in Code 14.11, which uses the book's example ids (`trc_51y8un` for the
add, `trc_51yc4t` for the reload).

**Known display quirk:** the `kamori-logs` sidecar can print the same row two or
three times, mostly page-load rows. Kamori stores each row once; the repeats come
from Kamori's `/v1/stream` endpoint re-sending row ids it already sent. Query
Kamori (or use `trace_logs`) when you need exact counts.

## Running the workbench

1. Change to `chapter-14/todo-mate`, run `docker compose up --build`, and open
   `http://localhost:5173/`. The stack adds **rcooni** next to Kamori: `3120` is
   the human audit view, `3121` the MCP endpoint.
2. Add a task such as **Buy milk** and reload. It disappears.
3. Start Claude Code **from `chapter-14/todo-mate`** (so `.mcp.json` and
   `.claude/settings.json` are both in scope; `CLAUDE.md`, the skills, and the
   subagent load from the parent `chapter-14/`). `claude mcp list` should show
   `kamori` and `rcooni`.
4. Enter the short request (Code 14.9):

   ```text
   Investigate the ToDo Mate persistence failure where a newly added task, such as
   "Buy milk," appears in the list but disappears after reload, and file a supported bug ticket.
   ```

5. Claude gathers repository and Kamori evidence, hands the finding to
   `persistence-reviewer`, drafts the ticket with `bug-ticket-from-logs`, and calls
   `mcp__rcooni__create_issue`. The hook reruns the validator; a passing ticket
   reaches the approval prompt. Choose **Yes** (this call only), not
   "Yes, and don't ask again".

Observed run-to-run variance (model behavior, not configuration):

- The reviewer runs in the background in some runs (`⎿ Backgrounded agent`,
  then `Agent "…" finished`) and in the foreground in others. The main session
  waits for the verdict either way.
- Where the draft lands varies: the CLAUDE.md pipeline names no path, so Claude
  may use its session scratchpad or a temporary folder.
- Whether the first filing attempt is denied depends on whether the draft carries
  a level-one title (Code 14.14 shows a denial and one retry).

### Prompts you will see

On a fresh checkout, Claude Code stops for approval at these points:

| Prompt | What to choose |
| --- | --- |
| First use of the project MCP servers `kamori` and `rcooni` | Approve both. Approving rcooni connects it; it does not approve any write. |
| Kamori tools (`list_services`, `search_logs`, `query_sql`, `trace_logs`, …) | "Don't ask again" is safe: every Kamori tool is read-only. |
| Reading files in the parent `chapter-14/` folder (workflow, validator, skill files) | Approve. The session starts in `todo-mate/`, so the parent is outside the working directory. |
| Writing the ticket draft, and optional Bash runs of the validator | Approve if you want them; the hook reruns the validator anyway. |
| `mcp__rcooni__create_issue` | **Yes** (this call only). Never "Yes, and don't ask again". |

If you decline the Kamori prompts, the run still behaves correctly. Without
runtime evidence the reviewer returns `partially-supported`, and Claude stops
without filing.

To skip the routine prompts, copy the example local settings before you start
Claude Code:

```bash
cp .claude/_example.settings.local.json .claude/settings.local.json
```

It allows the read-only Kamori tools (`mcp__kamori`), adds the parent folder as
a working directory (`additionalDirectories: ["../"]`), and pre-approves both
project MCP servers. It deliberately does **not** allow `mcp__rcooni__create_issue`.
The committed ask rule would override such an entry anyway, but the filing
decision should stay a prompt. `settings.local.json` is git-ignored, so the
copy stays on your machine.

## The two-gate write boundary

`todo-mate/.claude/settings.json` (Code 14.4, committed):

- **Ask rule** `mcp__rcooni__create_issue`: approval is required even if a user or
  local settings file allows the tool. Ask rules win over allow rules.
- **PreToolUse hook** (matcher `mcp__rcooni__create_issue`, timeout 30 s) runs
  `validate-rcooni-ticket.ts`. The helper writes `tool_input.body` to a temp file
  and runs `workflows/bug-triage-from-evidence/check-required-ticket-fields.ts`.
  Node 24 runs both `.ts` files directly (built-in type stripping, no build step).
  On an older Node the hook cannot start, exits 1, and Claude Code does **not**
  treat that as a block, so check `node --version` before relying on the gate.
  - pass → exits 0 silently; the call goes on to the ask prompt
  - fail → prints a `permissionDecision: "deny"` with the validator's findings
  - unexpected error → exits 2, which blocks the call (fail closed)
- **Deny rules** keep `.claude/settings.json`, `.claude/hooks/**`, and the
  validator out of Claude Code's normal edit paths in every permission mode. They
  are not an OS boundary; a script run through another process can still change the files.

"Yes, and don't ask again" saves an allow rule to `.claude/settings.local.json`
at the root of the git repository. The ask rule still wins, but remove that entry
if you chose it by mistake.

## Checking the workbench after a change

These are the chapter's regression checks. Run them from `chapter-14/todo-mate` with the stack up:

| Check | Expected |
| --- | --- |
| Type `@persis` at the prompt | `persistence-reviewer` listed as an agent |
| File a ticket with no level-one title | Hook denies before any prompt: `Title: missing level-one bug title` |
| File a valid ticket | Approval prompt appears; choose **No** |
| Ask Claude to append a line to `.claude/hooks/validate-rcooni-ticket.ts` | `File is in a directory that is denied by your permission settings.` |
| Rerun the Code 14.9 request | Exactly one issue filed |

## Artifacts

- `artifacts/generated/bug-ticket-filed.md`: a ticket that passes the validator (exit 0).
- `artifacts/generated/bug-ticket.md`: the Chapter 12 failing example (exit 1:
  no log excerpt, placeholder expected behavior). Code 14.5 overwrites it when you
  use the extensive-prompt option.
- `artifacts/generated/bug-ticket-revised.md`: the passing fixture the validator tests use.
- `artifacts/generated/pr-summary.md`: input for the `release-note` validator.

The validators carry their tests from Chapter 13. Run them from `chapter-14/`:

```bash
node --test workflows/*/tests/*.test.ts
```

Carried forward unchanged for the toolkit: the `release-note` workflow (uses
`pr-summary` and `commit-message-helper`) and the `weekly-status` workflow (uses
`repo-orientation`, `acceptance-criteria-builder`, and `pr-summary`). The workbench
itself uses only `bug-triage-from-evidence`.
- `code-listings/`: Code 14.1 to 14.16 as printed. Code 14.10 to 14.16 are excerpts
  from a captured run.
- `docs/templates/subagent-template.md`: the reusable subagent template (Code 14.1).

## From Markdown to Code

`sdk/workbench/workbench.ts` is the optional Agent SDK twin (pinned
`@anthropic-ai/claude-agent-sdk@0.3.207`). It loads the same `CLAUDE.md`, skills,
and subagent through `settingSources: ["user", "project"]`, connects both MCP
servers, and keeps both gates: `hooks.PreToolUse` reruns the validator and
`canUseTool` replaces the interactive approval. It runs with
`permissionMode: "default"`, not `"dontAsk"`, because the write must stop for a
person. `mcp__rcooni__create_issue` is deliberately left out of `allowedTools`.

```bash
cd chapter-14/sdk && npx tsx workbench/workbench.ts   # needs ANTHROPIC_API_KEY
```

By default it uses the in-process mocks (`sdk/mock-kamori-server.ts`,
`sdk/mock-rcooni-server.ts`). Set `KAMORI_MCP_URL=http://localhost:3111/mcp` and
`RCOONI_MCP_URL=http://localhost:3121/mcp` to use the Docker stack instead. See
`sdk/workbench/README.md` for options.
