# Workflow failure checklist

Use this checklist when the weekly-status workflow produces an unexpected or incorrect
output.

## 1. Wrong workflow triggered

Was a different workflow more appropriate for the request?
- If the request asked for a release note, the `release-note` workflow should have
  been used.
- If the request asked for a bug triage artifact, the `bug-triage-from-evidence`
  workflow should have been used.

## 2. Evidence not supplied

Did the user provide a commit log, PR list, branch state, or sprint notes? If no
evidence was supplied, the workflow should have asked for it rather than proceeding.

## 3. Completed work not supported by evidence

Does the completed section include work that was not supported by merged evidence?
Completed work must be backed by merged PRs or commits, not assumed.

## 4. In-progress work listed as complete

Is any open or unmerged work listed in the completed section? In-progress work must
be separated from completed work.

## 5. Wrong skill invoked

Was `repo-orientation` used to identify active areas? Was `pr-summary` used for
each PR? Was `acceptance-criteria-builder` used when sprint goals were supplied?
If a skill was skipped, the output may be incomplete or inconsistent.

## 6. Missing sections

Does the output include all required sections: completed, in-progress, blocked or
deferred, and a short summary? Does it include a handoff note?

## 7. Scope too broad

Does the status update cover more than one week or more than one sprint without
the user having confirmed the intended scope? If so, the workflow should have asked
for scope confirmation before proceeding.
