# Weak Points: test-plan-generator

## Workflow
`workflows/test-plan-generator/WORKFLOW.md`

## Current risk
The workflow works well when the user supplies a clear feature description and explicit
acceptance criteria.

It becomes less reliable when acceptance criteria are absent and must be derived —
derived criteria may not match what the team intends.

## Failure modes to watch
The workflow may present derived acceptance criteria as supplied criteria.
The workflow may drift from test planning into writing test code when the user asks for
"tests" rather than "a test plan."
The workflow may produce test cases that cannot be traced to the supplied description.
