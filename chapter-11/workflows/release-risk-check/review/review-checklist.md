# Review checklist

Before accepting a workflow change, check:

## Purpose:
Does the change still support pre-release risk assessment from supplied evidence?

## Scope:
Does the workflow still avoid making the release decision, deploying, or closing issues?

## Trigger behaviour:
Do direct, paraphrased, and non-trigger cases still make sense?

## Evidence handling:
Does the workflow treat missing evidence as unassessed rather than safe?

## Expected output:
Does the output still match `tests/expected-output.md`?

## Risk classification:
Are the three classification labels (safe to ship / requires attention / release blocker)
still accurate and complete?

## Maintenance:
Do `VERSION.md`, `CHANGELOG.md`, and `revision-triggers.md` need updates?

## Approval:
Does the change alter anything that requires human approval?
