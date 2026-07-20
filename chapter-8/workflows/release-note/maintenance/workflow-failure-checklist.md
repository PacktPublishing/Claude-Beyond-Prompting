# Workflow failure checklist

Use this checklist when the release-note workflow produces an unexpected or incorrect
output.

## 1. Wrong workflow triggered

Was a different workflow more appropriate for the request?
- If the request asked for a weekly status update, the `weekly-status` workflow
  should have been used.
- If the request asked for a bug triage artifact, the `bug-triage-from-evidence`
  workflow should have been used.

## 2. Evidence not supplied

Did the user provide a commit log, merged PR list, branch diff, or change summary?
If no evidence was supplied, the workflow should have asked for it rather than
proceeding.

## 3. Invented content

Does the output include version numbers, ticket references, person names, or changes
that were not present in the supplied evidence? If so, the boundary check failed.

## 4. Unmerged PRs listed as shipped

Does the output include open or unmerged PRs in the shipped changes section? These
must be separated and clearly labelled as not yet merged.

## 5. Wrong skill invoked

Was `pr-summary` used for each PR or commit? Was `commit-message-helper` used for
terse or missing commit messages? If the wrong skill was used or a skill was skipped,
the output may be inconsistent with other workflow outputs.

## 6. Missing deferred section

Does the output include a deferred or incomplete items section? This section is
required even if it is empty.

## 7. Missing handoff note

Does the output include a handoff note that names the evidence used, what was
excluded, and what is still missing? If not, the workflow did not complete correctly.
