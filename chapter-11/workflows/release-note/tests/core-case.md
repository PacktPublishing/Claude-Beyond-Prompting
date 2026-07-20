# Core Case: release-note

## Purpose

This is the primary behavioural test for the release-note workflow. Use it to verify
that the workflow produces a correct release note artifact from clean supplied evidence.

## Input

Use the "Clean supplied evidence" fixture from `tests/fixtures.md`.

Three merged PRs on the chapter-6 branch:
- PR #14: persistence fix
- PR #15: persistence module refactor
- PR #16: chore removing debug logs

Version target: 0.3.0. Audience: release manager.

## Expected behaviour

1. The workflow uses `pr-summary` for each of the three merged PRs.
2. Changes are grouped by area: persistence changes (PR #14 and #15) together,
   chore (PR #16) separately.
3. The release note has an overall summary, grouped changes, and a deferred items
   section.
4. The handoff note names the three PRs as the evidence used.
5. No ticket references, version numbers, or person names appear that were not in
   the supplied input.

## Out of scope for this test

- Partial evidence handling (see the "Partial evidence" fixture).
- Requests for deployment, merging, or publishing.
- Requests that should route to a different workflow (weekly-status,
  bug-triage-from-evidence).
