# Core case: Reproduction guide for the Todo app persistence bug

## Purpose
Check whether `bug-repro-guide` turns a supplied bug report and console output into
a structured reproduction guide without diagnosing the root cause or suggesting a fix.

## Input
Use the clean supplied evidence fixture from `fixtures.md`.

## Expected workflow behaviour
The workflow should produce a reproduction guide with environment and preconditions.
The workflow should produce numbered steps another developer can follow without
additional context.
The workflow should clearly separate expected behaviour from observed behaviour.
The workflow should include a note on what evidence the guide is based on.
The workflow should not claim to explain why the persistence failed.
The workflow should mark any uncertain steps rather than inventing a complete sequence.

## Out of scope
Do not diagnose the root cause.
Do not suggest a fix or code change.
Do not assign severity.
Do not run the app or inspect the repository.
