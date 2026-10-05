## Project conventions

Prefer small, readable React components — one component per file under `src/components`, shared state in hooks under `src/hooks`. Keep persistence explicit: every localStorage read and write lives in `src/store/taskStore.ts`.

Don't scatter storage calls through components or hide them behind unrelated helpers.

Keep backend log entries structured. Each log line carries `service`, `level`, `message`, and `trace_id` — Kamori queries depend on these fields, so don't rename or reword them casually.
