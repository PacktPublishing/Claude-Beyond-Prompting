# Core case: Test plan for the Todo app persistence fix

## Purpose
Check whether `test-plan-generator` turns a supplied PR description and acceptance
criteria into a structured test plan without writing test code or inventing criteria.

## Input
Use the clean supplied evidence fixture from `fixtures.md`.

## Expected workflow behaviour
The workflow should produce unit test cases for `serializeTasks()` and `saveTasks()`.
The workflow should produce integration test cases covering the full add-and-reload flow.
The workflow should map each test case to an acceptance criterion.
The workflow should flag uncertain coverage areas without inventing additional criteria.

## Out of scope
Do not write the test code.
Do not modify the acceptance criteria.
Do not run any tests or make code changes.
