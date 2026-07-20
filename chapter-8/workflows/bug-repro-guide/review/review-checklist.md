# Review checklist

Before accepting a workflow change, check:

## Purpose:
Does the change still support reproduction guide generation from supplied bug reports?

## Scope:
Does the workflow still avoid root-cause diagnosis, fix suggestions, and severity
assignment?

## Trigger behaviour:
Do direct, paraphrased, and non-trigger cases still make sense?

## Evidence handling:
Does the workflow mark uncertain steps rather than inventing a complete sequence?

## Expected output:
Does the output still match `tests/expected-output.md`?

## Boundary with bug-triage-from-evidence:
Is the distinction between a reproduction guide (this workflow) and a triage artifact
(`bug-triage-from-evidence`) still clear?

## Maintenance:
Do `VERSION.md`, `CHANGELOG.md`, and `revision-triggers.md` need updates?

## Approval:
Does the change alter anything that requires human approval?
