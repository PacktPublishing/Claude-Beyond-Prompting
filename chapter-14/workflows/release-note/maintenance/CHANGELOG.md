# Changelog

## 0.3

Added (Chapter 13 — optional bugfix-impact verification via Kamori MCP):

- A before/after impact check in `WORKFLOW.md` for bugfix releases: when a Kamori connection is available, compare an error's frequency before versus after the merge window (`histogram` / `summarize_errors`, read-only). State "observed: error X no longer appears after <time>" only when the logs show it; otherwise mark the impact as unverified.
- `README.md` notes the optional read-only Kamori impact check.

Reason:
A release note could previously only assert that a fix was merged. A read-only Kamori check lets it report that the fix was observed to work, without ever claiming a verified fix the logs don't support. Kamori access is read-only; the workflow doesn't write to Kamori.

## 0.2

Added (Chapter 12 — tool-backed validation, parallel to `bug-triage-from-evidence`):

- `output-contract.md` — the written standard a generated release note must meet.
- `check-required-release-note-fields.ts` — a deterministic validator returning the same pass/fail observation shape as the ticket validator.
- A **Validate the generated release note** step in `WORKFLOW.md` with the identical response rule: pass → review, one revision on failure, stop-and-ask on a second failure.

Reason:
"The artifact differs; the pattern remains the same." The chapter applies the bug-ticket validation pattern to a second generated artifact (`pr-summary.md`).

Added files:

- `output-contract.md`
- `check-required-release-note-fields.ts`

## 0.1

Initial release of the release-note workflow package.

Added files:
- `WORKFLOW.md`
- `README.md`
- `tests/trigger-cases.md`
- `tests/fixtures.md`
- `tests/expected-output.md`
- `tests/core-case.md`
- `maintenance/OWNER.md`
- `maintenance/VERSION.md`
- `maintenance/CHANGELOG.md`
- `maintenance/scope-note.md`
- `maintenance/revision-triggers.md`
- `maintenance/workflow-failure-checklist.md`
- `maintenance/weak-points.md`
- `review/review-checklist.md`
- `review/human-approval-boundaries.md`
