# Review checklist

Before accepting a workflow change, check:

## Purpose:

Does the change still support producing a release note from supplied change evidence?

## Scope:

Does the workflow still avoid deployment instructions, merging, ticket management,
bug triage, and weekly status updates?

## Trigger behavior:

Do direct, paraphrased, and non-trigger cases still make sense?

## Evidence handling:

Does the workflow preserve only the supplied evidence and avoid inventing version
numbers, ticket references, or person names?

## Expected output:

Does the output still match `tests/expected-output.md`?

## Supporting skills:

Do changes to `pr-summary` or `commit-message-helper` affect expected output?

## Maintenance:

Do `VERSION.md`, `CHANGELOG.md`, and `revision-triggers.md` need updates?

## Approval:

Does the change alter anything that requires human approval?
