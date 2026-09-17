# Bug triage from supplied evidence

Use this workflow when you need Claude to turn supplied bug evidence into a reviewable triage artifact.

Use it when:
The user provides logs, symptoms, reproduction notes, branch context, or Kamori-style evidence fields.

Don't use it when:
The user wants Claude to inspect the repository beyond the failure area, query live Kamori data, fix code, assign severity, or write a postmortem. `maintenance/scope-note.md` holds the authoritative boundary.

A short repo-orientation pass scoped to the failure area is part of the workflow.

Skills this workflow uses:

- `repo-orientation`
- `bug-ticket-from-logs`
- `acceptance-criteria-builder`
- `handoff-summary`

Expected output:
A structured bug triage artifact with evidence, unknowns, acceptance criteria, open questions, and handoff notes.

Related files:

- `WORKFLOW.md`
- `tests/`
- `maintenance/`
- `review/`
