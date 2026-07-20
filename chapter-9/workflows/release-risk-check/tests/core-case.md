# Core case: Todo app v0.3.0 pre-release check

## Purpose
Check whether `release-risk-check` turns supplied pre-release evidence into a structured
risk assessment without making the release decision.

## Input
Use the clean supplied evidence fixture from `fixtures.md`.

## Expected workflow behaviour
The workflow should classify each risk item individually.
The workflow should produce an overall verdict consistent with the individual classifications.
The workflow should mark the skipped integration test as unassessed, not safe.
The workflow should not claim the release is safe when evidence is incomplete.

## Out of scope
Do not make the release decision.
Do not close issues or merge PRs.
Do not deploy or produce a deployment plan.
Do not invent risk items not present in the supplied evidence.
