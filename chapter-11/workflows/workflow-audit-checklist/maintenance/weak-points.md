# Weak Points: workflow-audit-checklist

## Workflow
`workflows/workflow-audit-checklist/WORKFLOW.md`

## Current risk
The workflow works well when supplied with a complete set of workflow files to audit.

It becomes less reliable when only a few files are supplied — it may not be able to
check for content inconsistencies that require comparing multiple files.

## Failure modes to watch
The workflow may drift from auditing into repairing when a user asks it to both audit
and fix in the same request.
The workflow may present a partial audit as complete when only some files were supplied.
The workflow may miss internal inconsistencies between files if it only checks for
presence rather than content.
