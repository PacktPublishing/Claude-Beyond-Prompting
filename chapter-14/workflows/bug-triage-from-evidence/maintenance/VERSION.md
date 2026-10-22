# Version

Current version: 0.5

Applies to:
Supplied-evidence bug triage for the Todo app.

Assumes:
The user provides logs, symptoms, reproduction notes, or branch context.
The workflow may gather live Kamori evidence, but only read-only and only through `kamori-debug-error`.
The workflow doesn't edit code or run tests.
The workflow runs the local ticket validator (`check-required-ticket-fields.ts`) to check the generated ticket against `output-contract.md` before human review.
The workflow hands the proposed finding to the `persistence-reviewer` subagent before drafting.
The workflow's only external write is filing the validated ticket through `mcp__rcooni__create_issue`, behind the PreToolUse hook and human approval, and only when the request asks for it.
