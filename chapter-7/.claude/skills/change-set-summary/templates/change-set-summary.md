# Change-Set Summary: [Feature / Sprint / Release Name]

**Scope:** [Branch name, sprint number, release tag, or date range — from the supplied input]
**State:** [All merged / Partially merged — note any open or uncommitted work]
**Date:** [Date of summary, if supplied]

---

## Overview

[2–4 sentences. What does this entire body of work accomplish? Written for a stakeholder or release manager who has not followed the day-to-day work. State the outcome, not the implementation.]

## Changes by Area

[Group related changes by area, system, or domain. Do not list every commit or PR — describe what each area collectively delivers. Label the state of each group: **Merged**, **Open / In Review**, or **Uncommitted**.]

### [Area / System Name] — *Merged*

[What this area collectively delivers after all changes in it are applied. 1–3 bullet points.]

- [Observable change or new capability]
- [Behaviour that changed]
- [Behaviour that was removed]

### [Area / System Name] — *Open / In Review*

[What this area will deliver once the open work merges. Note the PR or branch.]

- [What is in scope once merged — PR #X / branch `feature/y`]

### [Area / System Name] — *Uncommitted*

[Work that exists in the working tree or a local branch but is not yet in a PR.]

- [What this work covers and where it currently lives]

## Breaking Changes & Migration Notes

[Any change that requires action from other engineers, consumers of this code, or operators before or after deployment. Be specific about what broke, what the migration path is, and whether it is blocking.]

| Change | Affected area | Migration required | Blocking? |
|--------|--------------|-------------------|-----------|
| [e.g., Renamed `user.id` to `user.uid` in API response] | [e.g., All API consumers] | [e.g., Update field references in frontend, scripts] | Yes / No |
| [If none, write "No breaking changes identified in the supplied input."] | | | |

## Deferred & Incomplete Work

[Work that was started or planned but is not included in this change set. Each item should name what it is, why it was deferred, and where it is tracked.]

- **[Item]:** [What it is. Why deferred (out of scope, blocked, time). Where tracked (ticket, branch, PR draft).]
- [If nothing deferred, write "No deferred work identified."]

## Testing Coverage

[What was tested and how. Note new tests added, manual verification done, and any coverage gaps that were accepted deliberately.]

- **New tests:** [Areas covered by new unit/integration tests, if present in the diff]
- **Manually verified:** [What was checked and in which environment]
- **Coverage gaps:** [Areas where test coverage was not added and why — e.g., "config-only change", "covered by E2E suite"]
- [If no test evidence in the supplied input, write "Not specified in the supplied input — confirm with the team."]

## Pre-Release Checklist

[Checklist for the release manager or team lead. Remove rows that do not apply to this change set.]

- [ ] All merged changes verified in staging
- [ ] Breaking changes communicated to affected teams
- [ ] Migration steps documented and reviewed
- [ ] No open PRs expected to merge before this release (or listed above)
- [ ] CI green on the target branch
- [ ] Rollback plan confirmed
- [ ] [Any change-set-specific item inferred from the supplied input]

## Open Questions

[Unresolved questions that affect the scope, completeness, or safety of this change set. If an assumption was made, list it here.]

- [Question or assumption, e.g., "Assumed: all open PRs listed above are expected to merge before the release cut. Confirm with the team."]
- [If none, write "None."]
