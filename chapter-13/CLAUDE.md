# TodoMate

TodoMate is a small task manager and the running project for this book: a Vite + React + TypeScript frontend that persists tasks in localStorage, and an Express (TypeScript) backend that serves `/api/tasks` and emits structured JSON logs to Kamori.

## Project conventions

Prefer small, readable React components — one component per file under `src/components`, shared state in hooks under `src/hooks`. Keep persistence explicit: every localStorage read and write lives in `src/store/taskStore.ts`.

Don't scatter storage calls through components or hide them behind unrelated helpers.

Keep log entries structured. Each line carries `service`, `level`, `message`, and a `trace_id`; task and storage events add fields like `write_key`, `read_key`, `raw_count`, and `mapped_text_missing` — Kamori queries depend on these, so don't rename or reword them casually. A single user action shares one `trace_id` across `todo-web` and `todo-api` (the frontend forwards it in the `x-trace-id` header), so `trace_logs` can reconstruct the whole chain.

Kamori runs locally in the Docker stack and exposes its MCP server on `http://localhost:3111/mcp`; the project declares that connection in `.mcp.json`. Treat Kamori as a read-only evidence source — query it, never write to it.

## Testing expectations

There is no test suite yet. Before completing a change, run `npm run build` (type-checks with tsc) and exercise the affected flow with `npm run dev`, or `docker compose up --build` when the change touches the backend or logging.

State which check you ran. If no check was possible, say so and name the check a human should perform instead.

## Editing boundaries

Ask before changing dependencies, Docker or Vite configuration, localStorage key names, or the shape of `/api/tasks` responses.

Fix the issue you were asked to fix; don't rewrite or reformat unrelated files along the way.

## Communication

Summarize the files changed, the reason for each change, and the checks performed.

When debugging, state the suspected root cause and the evidence for it before proposing a fix.

For PR work, include a short reviewer note.
