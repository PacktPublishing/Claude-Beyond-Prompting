# Weak Points: regression-checklist

## Workflow
`workflows/regression-checklist/WORKFLOW.md`

## Current risk
The workflow works well when the user supplies a clear diff or list of changed files
with stated dependencies.

It becomes less reliable when the change description is vague or when dependencies
are not stated — the checklist may miss indirect effects.

## Failure modes to watch
The workflow may produce checklist items that cannot be traced to the supplied change.
The workflow may omit indirectly affected areas when dependencies are not stated in
the evidence.
The workflow may drift from producing a checklist into deciding whether the change is
safe to ship.
