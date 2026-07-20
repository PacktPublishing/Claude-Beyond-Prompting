# Review checklist

Before accepting a workflow change, check:

## Purpose:

Does the change still support producing a weekly status update from supplied
repository activity?

## Scope:

Does the workflow still avoid release notes, bug triage, prioritisation decisions,
and any changes to the repository?

## Trigger behavior:

Do direct, paraphrased, and non-trigger cases still make sense?

## Evidence handling:

Does the workflow preserve only the supplied evidence and avoid presenting
unsupported work as complete?

## Expected output:

Does the output still match `tests/expected-output.md`?

## Supporting skills:

Do changes to `repo-orientation`, `pr-summary`, or `acceptance-criteria-builder`
affect expected output?

## Maintenance:

Do `VERSION.md`, `CHANGELOG.md`, and `revision-triggers.md` need updates?

## Approval:

Does the change alter anything that requires human approval?
