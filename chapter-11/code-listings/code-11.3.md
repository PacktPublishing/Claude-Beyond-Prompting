## Testing expectations

There is no test suite yet. Before completing a change, run `npm run build` (type-checks with tsc) and exercise the affected flow with `npm run dev`, or `docker compose up --build` when the change touches the backend or logging.

State which check you ran. If no check was possible, say so and name the check a human should perform instead.
