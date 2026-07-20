# Core Case: weekly-status

## Purpose

This is the primary behavioural test for the weekly-status workflow. Use it to verify
that the workflow produces a correct status update artifact from clean supplied evidence.

## Input

Use the "Clean supplied evidence" fixture from `tests/fixtures.md`.

Two merged PRs (persistence fix, storage refactor), one open PR (due-date feature,
deferred), three sprint goals, audience: team lead.

## Expected behaviour

1. The workflow uses `repo-orientation` to identify active areas: persistence and
   the storage module.
2. The workflow uses `pr-summary` for PR #14 and PR #15 (merged).
3. The workflow uses `acceptance-criteria-builder` to assess the three sprint goals.
4. The status update has a completed section (persistence fix, refactor), an
   in-progress section (due-date feature), and a deferred section (due-date goal).
5. Sprint goals are assessed: persistence fix met, refactor met, due-date deferred.
6. The handoff note names the two merged PRs and three sprint goals as evidence used,
   and notes that PR #17 is carried into the next period.

## Out of scope for this test

- Partial evidence handling (see the "Partial evidence" fixture).
- Requests for deployment, merging, or prioritisation decisions.
- Requests that should route to a different workflow (release-note,
  bug-triage-from-evidence).
