# Release Note from Merged Changes

Use this workflow when a set of merged PRs or commits needs to become a structured
release note for a reviewer, release manager, or stakeholder audience.

Use it when:
The user provides a commit log, merged PR list, branch diff, or a manually assembled
list of changes and asks for a release note, release summary, or structured description
of what shipped.

Don't use it when:
The user wants a weekly status update, a bug triage note, a handoff summary, or when
no change evidence has been supplied.

For a bugfix release, when a Kamori connection is available, the workflow may verify
impact with read-only Kamori queries (`histogram` / `summarize_errors`) — reporting a
fix as observed only when the logs show it, never from the diff alone.

Skills this workflow uses:

- `pr-summary`
- `commit-message-helper`

Expected output:
A structured release note with an overall summary, changes grouped by area, and a
section for deferred or incomplete items. Includes a handoff note describing what
evidence was used and what is still missing.

Related files:

- `WORKFLOW.md`
- `output-contract.md` — the standard a generated release note must meet before human review
- `check-required-release-note-fields.ts` — the deterministic validator that enforces the contract
- `tests/`
- `maintenance/`
- `review/`
