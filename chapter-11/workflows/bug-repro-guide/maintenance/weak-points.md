# Weak Points: bug-repro-guide

## Workflow
`workflows/bug-repro-guide/WORKFLOW.md`

## Current risk
The workflow works well when the user supplies a clear bug report with steps, console
output, and environment details.

It becomes less reliable when the bug report is vague, when steps are missing, or
when the console output does not clearly identify the triggering action.

## Failure modes to watch
The workflow may invent reproduction steps to fill gaps in the supplied evidence.
The workflow may drift from producing a reproduction guide into diagnosing the root
cause when the console output suggests a clear cause.
The workflow may present uncertain steps as confirmed when the user wants a
complete-looking guide.
