# Review checklist

Before accepting a workflow change, check:

## Purpose:
Does the change still support workflow package auditing for completeness and consistency?

## Scope:
Does the workflow still avoid repairing files or inventing content for gaps?

## Trigger behaviour:
Do direct, paraphrased, and non-trigger cases still make sense?

## Required file list:
Is the list of required files up to date with the current workflow package structure?

## Expected output:
Does the output still match `tests/expected-output.md`?

## Content checks:
Are the internal consistency checks still accurate for the current file structure?

## Maintenance:
Do `VERSION.md`, `CHANGELOG.md`, and `revision-triggers.md` need updates?

## Approval:
Does the change alter anything that requires human approval?
