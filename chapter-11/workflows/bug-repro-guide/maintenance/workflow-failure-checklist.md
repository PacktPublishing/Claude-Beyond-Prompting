# Workflow Failure Checklist: bug-repro-guide

Use this checklist when reviewing whether the workflow still behaves reliably across
realistic use.

## Trigger failure
The workflow activates for a triage or fix request rather than a reproduction guide
request.

## Input failure
The workflow proceeds with no bug report, symptoms, or console output supplied.

## Scope failure
The workflow diagnoses the root cause, suggests a fix, or assigns severity as part
of producing the reproduction guide.

## Evidence failure
The workflow invents reproduction steps that cannot be traced to the supplied evidence,
or presents uncertain steps as confirmed.

## Output failure
The workflow produces a guide that conflates expected and observed behaviour, or omits
the evidence basis note.

## Maintenance failure
The workflow changes without updating the expected output or the uncertainty marking
rules.

## Transfer failure
Another person can't tell whether the output is a reproduction guide or a triage
artifact.
