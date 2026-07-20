# Changelog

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
