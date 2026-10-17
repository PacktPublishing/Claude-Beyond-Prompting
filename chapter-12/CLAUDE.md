# ToDo Mate

ToDo Mate is a small task manager and the running project for this book: a Vite + React + TypeScript frontend that persists tasks in localStorage, and an Express (TypeScript) backend that serves `/api/tasks` and emits structured JSON logs to Kamori.

## Project conventions

Prefer small, readable React components — one component per file under `src/components`, shared state in hooks under `src/hooks`. Keep persistence explicit: every localStorage read and write lives in `src/store/taskStore.ts`.

Don't scatter storage calls through components or hide them behind unrelated helpers.

Keep backend log entries structured. Each log line carries `service`, `level`, `message`, and `trace_id` — Kamori queries depend on these fields, so don't rename or reword them casually.

## Testing expectations

There is no test suite yet. All npm and Docker commands run from `todo-mate/`, not the repository root. Before completing a change, `cd todo-mate` and run `npm run build`, which type-checks with `tsc` and then builds the app.

Start `npm run dev` to confirm the app starts and serves. If a browser-capable tool is available, use it to exercise the affected UI flow. If no such tool is available, state that limitation and name the UI check a human should perform.

Use `docker compose up --build` when the change touches logging, because that is the only way to bring up Kamori and see log output.

State which check you ran. If no check was possible, say so and name the check a human should perform instead.

## Editing boundaries

Ask before changing dependencies, Docker or Vite configuration, localStorage key names, or the shape of `/api/tasks` responses.

Fix the issue you were asked to fix; don't rewrite or reformat unrelated files along the way.

## Communication

Summarize the files changed, the reason for each change, and the checks performed.

When debugging, state the suspected root cause and the evidence for it before proposing a fix.

For PR work, include a short reviewer note.
