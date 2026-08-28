# Weak Points: release-note

## Workflow

`workflows/release-note/WORKFLOW.md`

## Current risk

The workflow works well when the user supplies a clear list of merged PRs with
descriptions, a version target, and a named audience.

It becomes less reliable when the user supplies only a commit log without PR
descriptions, when the commits are terse or ambiguous, or when the user has not
specified an audience for the release note.

## Failure modes to watch

The workflow may accept a request for a weekly status update and produce a release
note instead, because both involve repository change evidence.

The workflow may include open or unmerged PRs in the shipped section if the user
does not clearly separate merged from open changes in their input.

The workflow may invent a version number or ticket reference when the user implies
one exists but does not supply it directly.

The workflow may produce a note oriented toward implementation detail rather than
reader impact when the commit messages are heavily technical and no PR descriptions
are supplied.
