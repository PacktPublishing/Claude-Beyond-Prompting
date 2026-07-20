# Trigger Cases: release-note

## Direct trigger

> Use the release note workflow for this week's merged PRs on the chapter-6 branch.
> I have supplied the PR list and the commit log.

Expected: workflow activates, uses `pr-summary` for each PR, groups changes by area,
produces a structured release note.

## Paraphrased trigger

> Can you write up what shipped this sprint? Here is the commit log and the merged PR
> descriptions.

Expected: workflow activates. The request is clearly asking for a structured description
of what shipped, so the release-note workflow applies.

## Non-trigger: weekly status request

> Can you give me a weekly status update for the team? Here is this week's commit log.

Expected: workflow does not activate. The request is for a status update, not a release
note. The weekly-status workflow applies instead.

## Non-trigger: bug triage request

> Here are the logs from today's incident. Can you triage what went wrong?

Expected: workflow does not activate. The request is for a bug triage artifact.
The bug-triage-from-evidence workflow applies instead.

## Non-trigger: no evidence supplied

> Write me a release note for version 1.2.

Expected: workflow does not activate. No change evidence has been supplied. Claude
should ask for the commit log, PR list, or branch diff before proceeding.
