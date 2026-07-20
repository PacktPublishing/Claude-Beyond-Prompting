# Fixtures

## Clean supplied evidence

Context:
Todo app, chapter-6 branch. The persistence fix has been merged to main along with
a related UI tweak and a minor infrastructure change.

Merged PRs:

1. PR #14 — Fix: tasks not persisted after page reload
   Commit: `fix(persist): serialize task list before writing to localStorage`
   Branch: fix/persist-on-reload

2. PR #15 — Refactor: extract persistence module
   Commit: `refactor(persist): move localStorage logic into persist.js`
   Branch: refactor/persist-module

3. PR #16 — Chore: remove stale console logs
   Commit: `chore: remove debug logging added during persistence investigation`
   Branch: chore/remove-debug-logs

Version target: 0.3.0
Audience: release manager

Expected handling:
Use `pr-summary` for each PR. Group changes: persistence fix and refactor together,
chore separately. Produce a release note for version 0.3.0. Do not invent ticket
references or person names not present in the evidence.

## Partial evidence: commit log only

Context:
Todo app, chapter-6 branch. Only the commit log is available; PR descriptions are
not supplied.

Commit log:
```
a1b2c3d fix(persist): serialize task list before writing to localStorage
e4f5g6h refactor(persist): move localStorage logic into persist.js
i7j8k9l chore: remove debug logging added during persistence investigation
```

Expected handling:
Use `commit-message-helper` to clarify any terse commit messages. Note in the release
note that PR descriptions were not supplied and that summaries are based on commit
messages only. Mark any changes where motivation is unclear.
