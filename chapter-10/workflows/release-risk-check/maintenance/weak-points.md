# Weak Points: release-risk-check

## Workflow
`workflows/release-risk-check/WORKFLOW.md`

## Current risk
The workflow works well when the user supplies test results, a list of open issues,
and deferred items with clear status.

It becomes less reliable when evidence is sparse, when test results are missing, or
when the user phrases the request as "should we release?" rather than "what are
the risks?"

## Failure modes to watch
The workflow may treat a missing test result as a passing result.
The workflow may produce an overall verdict of safe to ship when individual items
are unassessed.
The workflow may drift from risk assessment into making the release decision when
the user asks directly.
