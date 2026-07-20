# Core case: Regression checklist for the Todo app persistence fix

## Purpose
Check whether `regression-checklist` turns a supplied change description into a
structured regression checklist without running tests, making code changes, or
inventing areas not traceable to the supplied diff.

## Input
Use the clean supplied evidence fixture from `fixtures.md`.

## Expected workflow behaviour
The workflow should produce checklist items for the directly changed files.
The workflow should identify indirectly affected areas from the stated dependencies.
The workflow should include edge cases relevant to the nature of the change.
The workflow should not invent areas that cannot be traced to the supplied change
description.

## Out of scope
Do not run the tests.
Do not make code changes.
Do not decide whether the change is safe to ship.
Do not write test code.
