# Weak Points: weekly-status

## Workflow

`workflows/weekly-status/WORKFLOW.md`

## Current risk

The workflow works well when the user supplies a clear list of merged and open PRs,
sprint goals with acceptance criteria, and a named audience.

It becomes less reliable when only a commit log is supplied without PR descriptions
or sprint goals, when the time window is ambiguous, or when the user has not
specified an audience.

## Failure modes to watch

The workflow may accept a request for a release note and produce a weekly status
update instead, because both involve repository change evidence. The trigger
conditions should distinguish these clearly.

The workflow may present open PRs as completed work if the user does not clearly
label merged versus open PRs in their input.

The workflow may make prioritisation suggestions or recommend what to work on next,
which is outside its scope.

The workflow may produce a status update covering multiple weeks or sprints when the
user provides a broad commit log without a time boundary, without first confirming
the intended scope.
