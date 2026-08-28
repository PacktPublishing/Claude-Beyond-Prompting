# Version

Current version: 0.4

Applies to:
Supplied-evidence bug triage for the Todo app.

Assumes:
The user provides logs, symptoms, reproduction notes, or branch context.
The workflow may gather live Kamori evidence, but only read-only and only through `kamori-debug-error`.
The workflow doesn't edit code or run tests.
The workflow runs the local ticket validator (`check-required-ticket-fields.ts`) to check the generated ticket against `output-contract.md` before human review.
