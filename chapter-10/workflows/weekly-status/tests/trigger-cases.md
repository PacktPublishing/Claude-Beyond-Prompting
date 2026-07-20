# Trigger Cases: weekly-status

## Direct trigger

> Use the weekly status workflow for this week's activity on the chapter-6 branch.
> I have supplied the merged PR list, the open PRs, and the sprint goals.

Expected: workflow activates, uses `repo-orientation` to identify active areas, uses
`pr-summary` for merged PRs, uses `acceptance-criteria-builder` for sprint goals,
produces a structured status update.

## Paraphrased trigger

> Can you give me a team update for the week? Here is the commit log and the list
> of open and merged PRs.

Expected: workflow activates. The request is clearly asking for a status update of
weekly activity, so the weekly-status workflow applies.

## Non-trigger: release note request

> Can you write up what shipped this sprint? Here is the commit log and the merged
> PR descriptions.

Expected: workflow does not activate. The request is for a release note, not a weekly
status update. The release-note workflow applies instead.

## Non-trigger: bug triage request

> Here are the logs from today's incident. Can you triage what went wrong?

Expected: workflow does not activate. The request is for a bug triage artifact.
The bug-triage-from-evidence workflow applies instead.

## Non-trigger: no evidence supplied

> Give me a weekly status update.

Expected: workflow does not activate. No activity evidence has been supplied. Claude
should ask for the commit log, PR list, or branch state before proceeding.
