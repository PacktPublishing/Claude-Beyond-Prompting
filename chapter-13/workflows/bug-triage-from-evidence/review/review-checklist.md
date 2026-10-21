# Review checklist

Before accepting a workflow change, check:

## Purpose:

Does the change still support bug triage from supplied evidence?

## Scope:

Does the workflow still avoid code fixes, writes to Kamori, Kamori queries outside `kamori-debug-error`, root-cause claims, and postmortems?
Are live Kamori queries still read-only and reached only through `kamori-debug-error`?

## Trigger behavior:

Do direct, paraphrased, and non-trigger cases still make sense?

## Evidence handling:

Does the workflow preserve supplied evidence and mark unknowns clearly?

## Expected output:

Does the output still match `tests/expected-output.md`?

## Supporting Skills:

Do changes to `repo-orientation`, `kamori-debug-error`, `bug-ticket-from-logs`, `acceptance-criteria-builder`, or `handoff-summary` affect expected output?

## Maintenance:

Do `VERSION.md`, `CHANGELOG.md`, and `revision-triggers.md` need updates?

## Approval:

Does the change alter anything that requires human approval?
