# Core case: Audit of the regression-checklist package

## Purpose
Check whether `workflow-audit-checklist` correctly identifies present and missing files
in a partially complete workflow package without inventing content or making repairs.

## Input
Use the partially complete workflow package fixture from `fixtures.md`.

## Expected workflow behaviour
The workflow should list all present files.
The workflow should list all missing files without inventing their content.
The workflow should check the present files for internal consistency.
The workflow should produce a prioritised list of recommended actions.

## Out of scope
Do not create or repair the missing files.
Do not invent content for missing sections.
Do not claim the package is complete when files are missing.
