# Release Risk Check

Use this workflow when a release is being considered and the team needs a structured
risk assessment before shipping.

Use it when:
The user provides test results, open issues, deferred items, or known outstanding
bugs and asks whether a release is safe to proceed.

Don't use it when:
The user wants a release note, a deployment plan, or a decision about whether to
ship. The output is a risk assessment, not a release decision.

Expected output:
A structured risk assessment with each risk item classified as safe to ship, requires
attention, or release blocker; an overall verdict; and a list of what evidence was used.

Related files:

- `WORKFLOW.md`
- `tests/`
- `maintenance/`
