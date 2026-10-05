## Testing expectations

There is no test suite yet. All npm and Docker commands run from `todo-mate/`, not the repository root. Before completing a change, `cd todo-mate` and run `npm run build`, which type-checks with `tsc` and then builds the app.

Start `npm run dev` to confirm the app starts and serves. If a browser-capable tool is available, use it to exercise the affected UI flow. If no such tool is available, state that limitation and name the UI check a human should perform.

Use `docker compose up --build` when the change touches logging, because that is the only way to bring up Kamori and see log output.

State which check you ran. If no check was possible, say so and name the check a human should perform instead.
