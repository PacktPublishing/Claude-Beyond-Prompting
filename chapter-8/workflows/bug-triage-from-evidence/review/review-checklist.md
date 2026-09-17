# Review checklist

Before accepting a workflow change, check:

## Purpose:

Does the change still support bug triage from supplied evidence?

## Scope:

Does the workflow still match the boundary in `maintenance/scope-note.md`, avoid code fixes, live Kamori queries, root-cause claims, and postmortems?

## Repository access:

Does the workflow stay within a scoped repo-orientation pass in the failure area, without inspecting the wider repository or querying live Kamori?

## Trigger behavior:

Do direct, paraphrased, and non-trigger cases still make sense?

## Evidence handling:

Does the workflow preserve supplied evidence and mark unknowns clearly?

## Expected output:

Does the output still match `tests/expected-output.md`?

## Supporting Skills:

Do changes to `bug-ticket-from-logs`, `repo-orientation`, `acceptance-criteria-builder`, or `handoff-summary` affect expected output?

## Maintenance:

Do `VERSION.md`, `CHANGELOG.md`, and `revision-triggers.md` need updates?

## Approval:

Does the change alter anything that requires human approval?
