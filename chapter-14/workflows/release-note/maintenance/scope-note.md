# Scope note

This workflow turns supplied change evidence into a structured release note.

Use it for:

- Release notes based on merged PRs, commit logs, branch diffs, or manually
  assembled change lists.
- Releases where the audience is a release manager, reviewer, or stakeholder
  who was not involved in the changes.

Don't use it for:

- Weekly status updates (use `weekly-status` instead).
- Bug triage artifacts (use `bug-triage-from-evidence` instead).
- Handoff summaries generated without change evidence.
- Deployment instructions or deployment plans.
- Incident postmortems or root-cause analysis.
- Publishing or sending the release note to any external system.
