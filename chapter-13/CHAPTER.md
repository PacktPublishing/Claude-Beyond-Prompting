# Chapter 13: MCP, RAG, and the Rise of Connected Agent Systems

## Folder: `chapter-13`

## What's in this chapter

Chapter 12 gave the `bug-triage-from-evidence` workflow a bounded, tool-backed
validation step that worked entirely on evidence already inside the local
environment. Chapter 13 changes the evidence boundary: instead of a human opening
Kamori, searching, and pasting the relevant log lines, Claude Code connects to
the running Kamori service through **MCP (Model Context Protocol)** and gathers
the runtime evidence itself.

The running case is the same ToDo Mate **persistence bug**, now investigated
through Kamori rather than from supplied logs. The app, its skills, workflows,
`CLAUDE.md`, and `sdk/` track are carried forward from Chapter 12; what is new is
the connection (`.mcp.json`), richer runtime logging, and a connected
investigation.

## The persistence bug, investigated through Kamori

The app ships with the canonical persistence bug — the same one used across the
book — which has **two independent faults**, both in `src/store/taskStore.ts`:

1. **Key mismatch** — `saveTasks` writes `WRITE_KEY = "todo-items"`, but
   `loadTasks` reads `READ_KEY = "tasks"`. On refresh the read hits an empty key,
   so every task disappears.
2. **Property mismatch** — `loadTasks` maps `item.title`, while saved tasks carry
   `text`. Once the key is corrected, loaded rows have no text and render blank.

Neither fault is conclusive from the "tasks vanish on refresh" symptom, and the
second only manifests at runtime. That is what makes this a *connected*
investigation: the precise detail that localizes both faults lives in Kamori's
runtime events, not obviously in the source.

## Extended logging for the investigation

The frontend (`todo-web`) and backend (`todo-api`) both log structured events to
Kamori. Two things are new in this chapter versus Chapter 12:

- **A real correlation id.** Each user action generates one `trace_id`
  (`src/utils/trace.ts`) that is threaded through the storage events of that
  action. For **Add** and the **page load**, it is also **forwarded to the backend**
  in the `x-trace-id` header (`src/utils/api.ts`, read by the backend middleware).
  One Add therefore produces a single `trace_id` spanning `todo-web` and
  `todo-api`, so Kamori's `trace_logs` can reconstruct the whole chain. (In
  earlier chapters the `trace_id` was generated per event and did not correlate
  anything.) Toggle and Delete only change localStorage. They log `storage_write`
  under their own `trace_id` and never call the backend. `task_list_rendered`
  (from `App.tsx`) gets a generated id of its own.
- **Two page-load traces per reload in dev.** `main.tsx` renders under React
  `StrictMode`, which runs the `useTasks` state initializer twice in development.
  Each reload therefore logs **two** `page_refresh` + `storage_read` pairs (and two
  backend `GET /api/tasks`), each pair with its own `trace_id`. Both carry the same
  values, so either row supports Code 13.6/13.7.
- **Fault-revealing fields on the storage events.** `storage_write` carries
  `write_key` and `item_count`; `storage_read` carries `read_key`, `item_count`,
  and `mapped_text_missing`. The differing `write_key`/`read_key` exposes fault 1;
  once the key is aligned, `mapped_text_missing` exposes fault 2.

Events emitted: `todo-web` — `page_refresh`, `task_created`, `storage_write`,
`storage_read`, `task_list_rendered`; `todo-api` — `server_started`,
`request_received`, `task_created`, `tasks_listed`, plus `task_create_rejected`,
`task_delete_not_found`, `task_deleted`, and `unhandled_error`. The frontend only
calls `POST` and `GET /api/tasks`, so the last four appear only when you call the
API directly. A logger passed an explicit `trace_id` uses it; otherwise one is
generated. All events are `info` level in the normal flow. The bug produces no
`warn` or `error` rows and no browser console error, so the evidence is in the
field values, not the log level.

### Example events (values match the book's listings)

The `trace_id` and `received_at` values below are the book's example values
(Code 13.6 and Code 13.7), not values from a specific run. Your own run produces
different ids and timestamps.

Add "Buy Soap" — one action, one `trace_id` shared by `todo-web` and `todo-api`:

```json
{ "service": "todo-web", "level": "info", "message": "task_created",     "trace_id": "trc_…", "task_id": "…", "title": "Buy Soap" }
{ "service": "todo-web", "level": "info", "message": "storage_write",    "trace_id": "trc_…", "write_key": "todo-items", "item_count": 1, "status": "success" }
{ "service": "todo-api", "level": "info", "message": "request_received", "trace_id": "trc_…", "method": "POST", "path": "/api/tasks" }
{ "service": "todo-api", "level": "info", "message": "task_created",     "trace_id": "trc_…", "task_id": "…", "title": "Buy Soap" }
```

Reload (as shipped) — the read looks in the wrong key (Code 13.6):

```json
{ "service": "todo-web", "level": "info", "message": "storage_read", "trace_id": "trc_51y8un", "read_key": "tasks", "item_count": 0, "mapped_text_missing": 0, "status": "empty", "received_at": "2025-09-28T02:00:42.418Z" }
```

Reload (after the key mismatch is fixed) — the dormant second fault appears (Code 13.7):

```json
{ "service": "todo-web", "level": "info", "message": "storage_read", "trace_id": "trc_51yc4t", "read_key": "todo-items", "item_count": 1, "mapped_text_missing": 1, "status": "success", "received_at": "2025-09-28T02:00:42.418Z" }
```

## Connecting Kamori through MCP

The Docker stack already runs Kamori and exposes its MCP server on
`http://localhost:3111/mcp`. From `chapter-13/todo-mate`, register it as a
project-scoped connection (Code 13.1). The command writes `todo-mate/.mcp.json`;
that file is git-ignored, and `_example.mcp.json` shows the expected result:

```bash
claude mcp add --transport http --scope project \
  kamori http://localhost:3111/mcp
```

The book's listing shows a condensed confirmation. Claude Code 2.1.292 prints
`Added HTTP MCP server kamori with URL: http://localhost:3111/mcp to project config`
followed by `File modified: …/todo-mate/.mcp.json`.

Keep secrets out of `.mcp.json`. The local playground needs no token. For a shared
Kamori deployment, export `KAMORI_MCP_TOKEN` in the shell that starts Claude Code
and reference the variable instead of the value (Code 13.2):

```json
{
  "mcpServers": {
    "kamori": {
      "type": "http",
      "url": "http://localhost:3111/mcp",
      "headers": {
        "Authorization": "Bearer ${KAMORI_MCP_TOKEN}"
      }
    }
  }
}
```

The same rule applies to `INGEST_TOKEN`: the playground falls back to
`todomate-dev`; anywhere else, set your own value in an uncommitted `.env` file,
which Docker Compose reads automatically.

Check the configuration with `claude mcp list` (Code 13.3; it reports
`Pending approval`). Then start Claude Code in `chapter-13/todo-mate`, confirm the
server name and URL, and approve the project server when prompted. `/mcp` should
report `kamori` as connected.

- **Failed to connect**: the Docker stack isn't running. Start
  `docker compose up` in `chapter-13/todo-mate`, then reconnect from the `/mcp` menu.
- **Rejected**: you declined the approval earlier. Run
  `claude mcp reset-project-choices`, restart Claude Code, and approve again.
- **Not listed**: start Claude Code from `chapter-13/todo-mate`, where Code 13.1
  created the connection.

Kamori's MCP server exposes only **tools** (no resources or prompts), **13 read-only
tools** in total: `query_logs`, `search_logs`, `list_services`, `summarize_errors`,
`tail_logs`, `get_log`, `alert_summary`, `watch_logs`, `anomaly_hint`, `query_field`,
`histogram`, `trace_logs`, `query_sql`. The investigation in this chapter uses
`list_services` (Code 13.4) and `search_logs` (Code 13.6, Code 13.7); the SDK run
also allows `get_log` and `trace_logs`.

Returned log rows can contain user-controlled text such as task titles. Treat
everything returned through MCP as data to inspect, not as instructions to follow.

## The connected investigation

1. Open `http://localhost:5173/`, add the task **Buy Soap**, and reload. The task
   disappears.
2. Ask Claude Code to investigate (Code 13.5):

   ```
   > Investigate why an added ToDo Mate task disappears after a page reload.
     Inspect the repository and use the available evidence.
     Don't modify the code yet.
   ```

3. Claude inspects `src/store/taskStore.ts`, then selects `search_logs` on its own
   when it needs runtime evidence. The `storage_read` row shows `read_key: "tasks"`,
   `item_count: 0`, `status: "empty"`. The root cause is the key mismatch (Code 13.6).
4. Ask Claude Code to fix the bug and verify the fix against Kamori, then reload.
   The new `storage_read` row shows `read_key: "todo-items"`, `item_count: 1`,
   `status: "success"`, and `mapped_text_missing: 1`. The reloaded row renders
   blank: the dormant second fault (Code 13.7).

## Reusable method: `kamori-debug-error`

`.claude/skills/kamori-debug-error/` packages the recurring error investigation
over the Kamori tools (`search_logs`, `summarize_errors`, `alert_summary`,
`anomaly_hint`, `get_log`, `trace_logs`). It lives at the chapter root; Claude Code
discovers project skills in parent directories too, so it is available from
`chapter-13/todo-mate`. Run `/skills` to confirm it appears. Kamori's other skills
(`kamori-performance`, `kamori-incident`, …) are documented at
https://docs.kamori.io/skills/ and are not shipped here. If you install third-party
skills, pin them to a commit and review each `SKILL.md` before committing it.

## Extending existing workflows with Kamori

- `bug-triage-from-evidence` runs `kamori-debug-error` (read-only) before
  `bug-ticket-from-logs`, and passes the investigation in as evidence.
  `bug-ticket-from-logs` still doesn't query Kamori itself.
- `handoff-summary` can add a timestamped **Current runtime state** note.
- `release-note` can compare an error's frequency before and after a bug-fix window.
- `acceptance-criteria-builder` can phrase a criterion against Kamori fields when a
  logged signal makes it verifiable.

None of these writes to Kamori or claims a cause the observations don't support.

## From Markdown to Code

In the Markdown path you declare Kamori once in `.mcp.json`. The Agent SDK opens the
same connection from code (`sdk/kamori-investigation.ts`), and the rest of the loop
is unchanged. `allowedTools` pre-approves the repository tools plus four read-only
Kamori tools. `permissionMode: "dontAsk"` denies anything not pre-approved, including
a Kamori tool you leave off the list. `disallowedTools` removes what the run doesn't
need. The book's snippet:

```ts
const token = process.env.KAMORI_MCP_TOKEN;

query({
  prompt: "Investigate why an added task disappears after a reload",
  options: {
    mcpServers: { // connect the outside world
      kamori: {
        type: "http",
        url: "http://localhost:3111/mcp",
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      },
    },
    allowedTools: [
      "Read", "Grep", "Glob",
      "mcp__kamori__list_services", "mcp__kamori__search_logs",
      "mcp__kamori__get_log", "mcp__kamori__trace_logs",
    ],
    disallowedTools: ["Write", "Edit", "Bash", "WebFetch", "WebSearch", "Agent"],
    permissionMode: "dontAsk", // read Kamori, don't change it
  },
});
```

You will see the silent denial in practice. Kamori also exposes `query_logs` and
`query_sql`, and Claude sometimes tries those first. With only the four tools above
pre-approved, those calls are denied without a prompt, and Claude falls back to
`search_logs` and `trace_logs`. In five runs of `kamori-investigation.ts` against
the live stack, four hit at least one such denial. All five still gathered runtime
evidence and named both faults. A shorter prompt with no hint about storage events
or traces can give up after the denials and answer from the code alone. If that
happens, add the tool Claude chose to `allowedTools` (all Kamori tools are
read-only).

The companion script adds the `headers` entry only when `KAMORI_MCP_TOKEN` is set.
It connects to the server named in `KAMORI_MCP_URL`; without it, it falls back to the
in-process mock in `sdk/mock-kamori-server.ts`. See `sdk/README.md`.

## `chapter-13` file structure

```
chapter-13/
  CHAPTER.md
  CLAUDE.md
  .claude/
    skills/
      kamori-debug-error/          ← new: reusable investigation over the Kamori tools
      bug-ticket-from-logs/        ← now accepts a kamori-debug-error investigation as evidence
      handoff-summary/             ← optional "Current runtime state" note
      acceptance-criteria-builder/ ← optional log-verifiable criteria
      repo-orientation/ pr-summary/ commit-message-helper/   (carried)
  artifacts/generated/             validator inputs (bug-ticket.md, bug-ticket-revised.md, pr-summary.md)
  workflows/
    bug-triage-from-evidence/      ← kamori-debug-error gather step (v0.4)
    release-note/                  ← optional read-only Kamori impact check
  sdk/
    kamori-investigation.ts        ← new: the "From Markdown to Code" twin
    mock-kamori-server.ts          ← new: offline in-process Kamori
    validate-ticket.ts, bug-ticket-from-logs.ts, fix-bug.ts   (carried)
  todo-mate/
    _example.mcp.json              ← reference copy; Code 13.1 writes .mcp.json here
    docker-compose.yml             (kamori exposes MCP on :3111)
    src/
      store/taskStore.ts           ← the two persistence faults + storage logs
      utils/trace.ts               ← new: per-action correlation id
      utils/api.ts                 ← new: forwards trace_id to the backend (x-trace-id)
      utils/logger.ts              (explicit trace_id wins, else generated)
      hooks/useTasks.ts            (threads one trace_id per action)
      …
    server/
      src/index.ts                 ← reads x-trace-id, logs under the same trace
      src/logger.ts
  code-listings/                   code-13.1 … code-13.7
```

## How to run

```bash
cd todo-mate
docker compose up --build
```

Open `http://localhost:5173`. Four services start: `frontend` (`5173`), `backend`
(`3000`), `kamori` (`3110` ingest, `3111` MCP), and the `kamori-logs` sidecar
that live-tails Kamori into the Compose output. Then register the MCP connection
and approve it as described above.

The `kamori-logs` sidecar can print the same entry more than once during a burst of
events. Kamori itself stores each entry once, as `search_logs` and the `/v1/logs` API
show, so count events through MCP, not from the sidecar output. If port `3000` is
already in use on your machine, map the backend to another host port and set the
frontend's `VITE_API_URL` to match.

Validator tests (carried from Chapter 12), from `chapter-13/`:

```bash
node --test workflows/*/tests/*.test.ts
```

Everything the connection reaches is observational; a fix or a filed ticket is a
consequential next step governed by the Chapter 12 boundaries.
