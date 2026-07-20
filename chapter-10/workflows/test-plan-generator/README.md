# Test Plan Generator

Use this workflow when a feature, fix, or change needs a structured test plan before
implementation or review.

Use it when:
The user provides a feature spec, PR description, acceptance criteria, or change
description and asks what to test or how to test it.

Don't use it when:
The user wants test code written. The output is a test plan, not test implementation.
Use a coding skill for writing the tests once the plan is established.

Expected output:
A structured test plan with unit test cases, integration test cases, manual
verification steps, and a list of any areas where test coverage is uncertain.

Related files:

- `WORKFLOW.md`
- `tests/`
- `maintenance/`
