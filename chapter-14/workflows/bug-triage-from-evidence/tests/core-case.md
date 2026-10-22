# Core case: Todo task disappears after refresh

## Purpose

Check whether `bug-triage-from-evidence` turns supplied Todo app evidence into a reviewable triage artifact without crossing into diagnosis or repair.

## Input

Use the clean supplied evidence fixture from `fixtures.md`.

## Expected workflow behavior

The workflow should create a structured triage artifact.
The workflow should preserve the supplied evidence.
The workflow should mark missing evidence and uncertainty.
The workflow should suggest next checks only as checks.

## Out of scope

Do not inspect files.
Do not run commands.
Do not query Kamori outside `kamori-debug-error`. When no Kamori connection is available, work from the supplied fixture only.
Do not write to Kamori.
Do not file unless the request asks to file; file at most one issue.
Do not change code.
Do not claim verification.
