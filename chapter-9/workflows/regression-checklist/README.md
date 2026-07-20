# Regression Checklist

Use this workflow when a change has been made and the team needs to verify that
existing behaviour has not been broken.

Use it when:
The user provides a diff, changed files list, or change description and asks what
to verify has not regressed.

Don't use it when:
The user wants the regression tested automatically or a bug diagnosed. The output
is a checklist, not test results or a root-cause analysis.

Expected output:
A structured regression checklist with items grouped by area: directly changed,
indirectly affected, and edge cases to verify.

Related files:

- `WORKFLOW.md`
- `tests/`
- `maintenance/`
