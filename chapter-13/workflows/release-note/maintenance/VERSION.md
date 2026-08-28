# Version

0.3

Applies to:
Release-note generation from supplied merged-change evidence for the Todo app.

Assumes:
The workflow runs the local release-note validator (`check-required-release-note-fields.ts`) to check the generated release note against `output-contract.md` before human review.
For a bugfix release, when a Kamori connection is available, the workflow may verify impact with read-only Kamori queries (`histogram` / `summarize_errors`); it never claims a fix worked from the diff alone.
