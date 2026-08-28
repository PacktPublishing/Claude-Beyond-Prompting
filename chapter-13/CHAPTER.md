# Chapter 13: Connecting to External Systems with MCP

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
  (`src/utils/trace.ts`) that is threaded through every event of that action and
  **forwarded to the backend** in the `x-trace-id` header (`src/utils/api.ts`,
  read by the backend middleware). One Add therefore produces a single
  `trace_id` spanning `todo-web` and `todo-api`, so Kamori's `trace_logs` can
  reconstruct the whole chain. (In earlier chapters the `trace_id` was generated
  per event and did not correlate anything.)
- **Fault-revealing fields on the storage events.** `storage_write` carries
  `write_key` and `item_count`; `storage_read` carries `read_key`, `raw_count`,
  and `mapped_text_missing`. The differing `write_key`/`read_key` exposes fault 1;
  once the key is aligned, `mapped_text_missing` exposes fault 2.

Events emitted: `todo-web` — `page_refresh`, `task_created`, `storage_write`,
`storage_read`, `task_list_rendered`; `todo-api` — `server_started`,
`request_received`, `task_created`, `tasks_listed`, `task_delete_not_found`,
`task_deleted`. A logger passed an explicit `trace_id` uses it; otherwise one is
generated.

### What the running app actually logs (captured live)

Add "Buy milk" (one action, `trace_id: trc_2971b5`):

```json
{ "service": "todo-web", "message": "task_created",  "trace_id": "trc_2971b5", "title": "Buy milk" }
{ "service": "todo-web", "message": "storage_write", "trace_id": "trc_2971b5", "write_key": "todo-items", "item_count": 1, "status": "success" }
{ "service": "todo-api", "message": "request_received","trace_id": "trc_2971b5", "method": "POST", "path": "/api/tasks" }
{ "service": "todo-api", "message": "task_created",   "trace_id": "trc_2971b5", "title": "Buy milk" }
```

Refresh (as shipped) — the read looks in the wrong key:

```json
{ "service": "todo-web", "message": "storage_read", "read_key": "tasks", "raw_count": 0, "mapped_text_missing": 0, "status": "empty" }
```

Refresh (after the key mismatch is fixed) — the second fault appears:

```json
{ "service": "todo-web", "message": "storage_read", "read_key": "todo-items", "raw_count": 1, "mapped_text_missing": 1, "status": "success" }
```

## Connecting Kamori through MCP

The Docker stack already runs Kamori and exposes its MCP server on
`http://localhost:3111/mcp`. Register it as a project-scoped connection (writes
`.mcp.json`, see Code 13.1):

```bash
claude mcp add --scope project --transport http kamori http://localhost:3111/mcp
```

Kamori's MCP server exposes **13 read-only tools**: `query_logs`, `search_logs`,
`list_services`, `summarize_errors`, `tail_logs`, `get_log`, `alert_summary`,
`watch_logs`, `anomaly_hint`, `query_field`, `histogram`, `trace_logs`,
`query_sql`. The investigation in this chapter uses `list_services`,
`search_logs`, `trace_logs`, and `get_log`. The `kamori-debug-error` Skill in
`.claude/skills/` packages the recurring investigation method over these tools.

### From Markdown to Code

A connection is not unique to the CLI either. In the Markdown path you declare
Kamori once in `.mcp.json` and the CLI manages the client for you. The Agent SDK
opens the same connection from code, and the rest of the loop is unchanged — only
the sources available to *gather* grew. One option does the work: `mcpServers`
names the server and its transport, and the SDK manages the MCP client inside the
host while Kamori keeps running as an external service. The investigation now reads
the repository *and* queries live runtime evidence, then correlates the two —
localizing both of Bug 3's faults, the key mismatch and the `mapped_text_missing`
blank render, from the connected evidence.

Reaching another system is not the same as changing one. The Kamori tools are
read-only, so the run stays observational: `allowedTools` grants the repository
tools plus the `mcp__kamori__*` tools and nothing else, and `permissionMode` denies
the rest — the Chapter 12 boundary, carried forward.

```ts
query({
  prompt: "Investigate why a completed task disappears after a reload",
  options: {
    mcpServers: { kamori: { type: "http", url, headers } }, // connect the outside world
    allowedTools: ["Read", "Grep", "mcp__kamori__search_logs", "mcp__kamori__trace_logs"],
    permissionMode: "dontAsk",                               // read Kamori, don't change it
  },
});
```

Local or remote is only deployment: point the same option at
`http://localhost:3111/mcp` or at a shared server — the shape and the tool names
are identical. See `sdk/kamori-investigation.ts`.

## `chapter-13` file structure

```
chapter-13/
  .mcp.json                 ← project-scoped Kamori MCP connection (new)
  CLAUDE.md
  .claude/
    skills/
      kamori-debug-error/   ← new: reusable investigation over the Kamori tools
      bug-ticket-from-logs/ …and the Chapter 4–12 skills
  workflows/
    bug-triage-from-evidence/ …carried from Chapter 12
    release-note/
  sdk/                      …carried from Chapter 12
  todo-mate/
    docker-compose.yml      (kamori exposes MCP on :3111)
    src/
      store/taskStore.ts    ← the two persistence faults + extended storage logs
      utils/trace.ts        ← new: per-action correlation id
      utils/api.ts          ← new: forwards trace_id to the backend (x-trace-id)
      utils/logger.ts       (explicit trace_id wins, else generated)
      hooks/useTasks.ts     (threads one trace_id per action)
      …
    server/
      src/index.ts          ← reads x-trace-id, logs under the same trace
      src/logger.ts
  code-listings/            code-13.1 … code-13.8
```

## How to run

```bash
cd todo-mate
docker compose up --build
```

Open `http://localhost:5173`. Four services start: `frontend` (`5173`), `backend`
(`3000`), `kamori` (`3110` ingest, `3111` MCP), and the `kamori-logs` sidecar
that live-tails Kamori into the Compose output. Then register the MCP connection
(above) and approve `kamori` with `/mcp` inside Claude Code.

## Exercise

Reproduce the bug and investigate it through the connection:

1. Add a task, note it appears, then refresh — it is gone.
2. `claude mcp add --scope project --transport http kamori http://localhost:3111/mcp`, then approve it in `/mcp`.
3. Ask Claude Code to investigate *without changing code first*, e.g.
   "Tasks disappear after a refresh. Using Kamori, find what the storage read
   actually did on the last page load."
4. Watch it use `search_logs` / `trace_logs` to localize the key mismatch, then —
   after the obvious key fix — use `mapped_text_missing` to find the second fault
   (Code 13.4–13.7).
5. Try the same request through the `kamori-debug-error` Skill (Code 13.8) and
   compare the direct investigation with the packaged method.

Everything the connection reaches is observational; a fix or a filed ticket is a
consequential next step governed by the Chapter 12 boundaries.
