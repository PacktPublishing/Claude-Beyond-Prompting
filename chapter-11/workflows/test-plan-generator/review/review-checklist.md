# Review checklist

Before accepting a workflow change, check:

## Purpose:
Does the change still support test plan generation from supplied feature descriptions
or acceptance criteria?

## Scope:
Does the workflow still avoid writing test code or modifying the supplied acceptance
criteria?

## Trigger behaviour:
Do direct, paraphrased, and non-trigger cases still make sense?

## Evidence handling:
Does the workflow clearly mark derived acceptance criteria as requiring confirmation?

## Expected output:
Does the output still match `tests/expected-output.md`?

## Traceability:
Can every test case in the output be traced to a requirement or acceptance criterion
in the supplied input?

## Maintenance:
Do `VERSION.md`, `CHANGELOG.md`, and `revision-triggers.md` need updates?

## Approval:
Does the change alter anything that requires human approval?
