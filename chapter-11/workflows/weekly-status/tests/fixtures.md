# Fixtures

## Clean supplied evidence

Context:
Todo app, chapter-6 branch. Sprint goal: ship the persistence fix and refactor the
storage module. One week of activity ending Friday.

Merged PRs:

1. PR #14 — Fix: tasks not persisted after page reload
   Commit: `fix(persist): serialize task list before writing to localStorage`
   Status: merged to main

2. PR #15 — Refactor: extract persistence module
   Commit: `refactor(persist): move localStorage logic into persist.js`
   Status: merged to main

Open PRs:

3. PR #17 — Feat: add task due dates
   Status: open, in review
   Note: deferred from this sprint

Sprint goals:
- Ship persistence fix (acceptance criteria: tasks survive page reload)
- Refactor storage module (acceptance criteria: localStorage logic isolated in persist.js)
- Begin due-date feature (acceptance criteria: deferred)

Audience: team lead

Expected handling:
Use `repo-orientation` to identify active areas (persistence, storage module). Use
`pr-summary` for PR #14 and PR #15. Use `acceptance-criteria-builder` to assess sprint
goals. Completed: persistence fix and refactor. In progress: due-date feature (PR #17,
in review). Mark due-date goal as deferred from this sprint.

## Partial evidence: commit log only

Context:
Todo app, chapter-6 branch. Only the commit log is available; PR descriptions and
sprint goals are not supplied.

Commit log:
```
a1b2c3d fix(persist): serialize task list before writing to localStorage
e4f5g6h refactor(persist): move localStorage logic into persist.js
i7j8k9l chore: remove debug logging added during persistence investigation
```

Expected handling:
Use `repo-orientation` to identify which areas the commits touched. Use `pr-summary`
to summarise individual commits. Note in the status update that PR descriptions and
sprint goals were not supplied. Mark the completed section as based on commit evidence
only.
