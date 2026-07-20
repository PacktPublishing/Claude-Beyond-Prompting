# Review checklist

Before accepting a workflow change, check:

## Purpose:
Does the change still support regression checklist generation from supplied diffs or
change descriptions?

## Scope:
Does the workflow still avoid running tests, making code changes, or deciding whether
regressions are acceptable?

## Trigger behaviour:
Do direct, paraphrased, and non-trigger cases still make sense?

## Evidence handling:
Does the workflow trace all checklist items back to the supplied change description?

## Expected output:
Does the output still match `tests/expected-output.md`?

## Grouping:
Are the three grouping areas (directly changed, indirectly affected, edge cases) still
accurate for this workflow?

## Maintenance:
Do `VERSION.md`, `CHANGELOG.md`, and `revision-triggers.md` need updates?

## Approval:
Does the change alter anything that requires human approval?
