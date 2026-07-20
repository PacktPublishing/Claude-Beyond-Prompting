# Weak Points: bug-triage-from-evidence

## Workflow

`workflows/bug-triage-from-evidence/WORKFLOW.md`

## Current risk

The workflow works well when the user supplies a clear reproduction note, a relevant console excerpt, and a bounded request for a triage artifact.

It becomes less reliable when the user supplies partial evidence, asks for a fix, or expects Claude to infer the root cause from weak signals.

## Failure modes to watch

The workflow may accept vague input without asking for missing evidence.

The workflow may drift from triage into diagnosis or repair when the user phrases the request broadly.

The workflow may produce a confident summary without preserving uncertainty.
