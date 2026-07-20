# Scope note

This workflow produces a structured regression checklist from a supplied diff,
changed files list, or change description.

Use it for:

- Regression verification after a change has been made or is under review.

Don't use it for:

- Test plans for new behaviour (use `test-plan-generator` instead).
- Bug diagnosis or root-cause analysis (use `bug-triage-from-evidence` instead).
- Running the verification (the checklist is an input to the testing process).
