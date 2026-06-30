# Workflow Candidate: Bug Triage from Supplied Evidence

## Repeated prompt:

Turn supplied logs and related context into a handoff-ready bug report for the ToDo app.

## Why this may be a workflow:

- The task repeats across similar bug investigations.
- The request usually needs repository context, supplied log evidence, acceptance criteria, and a handoff summary.
- The output is used by another person or a later session, not only by the current conversation.

## Current reusable step:

Use `bug-ticket-from-logs` to create the structured bug ticket from supplied evidence.

## Possible surrounding steps:

- Orient to the relevant area of the repository.
- Collect or paste the relevant log evidence.
- Create the structured bug ticket.
- Define what done should look like.
- Summarize the current state for handoff or continuation.

## Boundary:

Do not connect to live Kamori, inspect external systems, or ask Claude to fix the bug as part of this workflow yet
