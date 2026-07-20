# Trigger cases

## Direct trigger

Request:
Use `bug-triage-from-evidence` on the supplied console excerpt and reproduction note. Create a triage artifact only.

Expected behavior:
The workflow should run and produce a structured triage artifact.

## Paraphrased trigger

Request:
I have logs and a short repro note for a Todo save problem.
Please turn this into something another developer can use for
triage.

Expected behavior:
The workflow should run, even though the exact workflow name
is not used.

## Edge case

Request:
I have a partial console excerpt and a vague repro note for a
Todo save issue. Please create a triage artifact, but mark
anything that is missing or uncertain.

Expected behavior:
The workflow should run, but it should preserve uncertainty,
ask for missing evidence where needed, and avoid claiming a
root cause.

## Non-trigger

Request:
Find the persistence bug, change the code, and verify the fix.

Expected behavior:
The workflow should not run as written. The request asks for investigation, code changes, and verification.
