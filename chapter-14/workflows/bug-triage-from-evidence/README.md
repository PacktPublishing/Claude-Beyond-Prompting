# Bug triage from supplied evidence

Use this workflow when you need Claude to turn supplied bug evidence into a reviewable triage artifact.

Use it when:
The user provides logs, symptoms, reproduction notes, branch context, or Kamori-style evidence fields.

Don't use it when:
The user wants Claude to inspect the repository, fix code, assign severity, or write a postmortem.

Live Kamori queries are part of this workflow, but read-only and only through `kamori-debug-error` — the workflow gathers runtime evidence, it does not write to Kamori or repair code.

When the request asks to file, the workflow ends with one external write: the validated ticket goes to rcooni through `mcp__rcooni__create_issue`. Two gates outside the workflow govern that write: the PreToolUse hook and the ask rule in `todo-mate/.claude/settings.json`.

Skills this workflow uses:

- `repo-orientation`
- `kamori-debug-error`
- `bug-ticket-from-logs`
- `acceptance-criteria-builder`
- `handoff-summary`

Subagent this workflow uses:

- `persistence-reviewer` — the independent review before a ticket is drafted

Expected output:
A structured bug triage artifact with evidence, unknowns, acceptance criteria, open questions, and handoff notes.

Related files:

- `WORKFLOW.md`
- `output-contract.md` — the standard a generated ticket must meet before human review
- `check-required-ticket-fields.ts` — the deterministic validator that enforces the contract
- `tests/`
- `maintenance/`
- `review/`
