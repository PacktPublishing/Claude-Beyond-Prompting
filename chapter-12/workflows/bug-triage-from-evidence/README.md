# Bug triage from supplied evidence

Use this workflow when you need Claude to turn supplied bug evidence into a reviewable triage artifact.

Use it when:
The user provides logs, symptoms, reproduction notes, branch context, or Kamori-style evidence fields.

Don't use it when:
The user wants Claude to inspect the repository, query live Kamori data, fix code, assign severity, or write a postmortem.

Skills this workflow uses:

- `repo-orientation`
- `bug-ticket-from-logs`
- `acceptance-criteria-builder`
- `handoff-summary`

Expected output:
A structured bug triage artifact with evidence, unknowns, acceptance criteria, open questions, and handoff notes.

Related files:

- `WORKFLOW.md`
- `output-contract.md` — the standard a generated ticket must meet before human review
- `check-required-ticket-fields.ts` — the deterministic validator that enforces the contract
- `tests/`
- `maintenance/`
- `review/`
