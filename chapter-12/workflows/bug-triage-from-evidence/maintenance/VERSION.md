# Version

Current version: 0.3

Applies to:
Supplied-evidence bug triage for the Todo app.

Assumes:
The user provides logs, symptoms, reproduction notes, or branch context.
The workflow doesn't query live Kamori evidence.
The workflow doesn't edit code or run tests.
The workflow runs the local ticket validator (`check-required-ticket-fields.ts`) to check the generated ticket against `output-contract.md` before human review.
