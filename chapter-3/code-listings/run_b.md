❯ Use the bug-ticket-from-logs skill on these logs:

    Task appears after I click "Add", but disappears after refresh.
    Happens more often after switching filters.
    Console mentions "localStorage parse error" once, but not every time.

    Failed to load tasks from localStorage
    SyntaxError: Unexpected end of JSON input

⏺ Skill(bug-ticket-from-logs)
⎿  Successfully loaded skill

⏺ Here's the bug ticket drafted from those logs, following the skill's process.

---

Bug: Newly added task disappears after page refresh

User-facing symptom

A task added via the "Add" button appears in the UI immediately, but is gone after a page refresh. The task is not persisted.

Observed facts (from report + logs)

- Task shows up in the UI right after clicking Add.
- Task disappears after a refresh.
- The problem occurs more often after switching filters (frequency correlation, not confirmed cause).
- The console shows a localStorage error intermittently — once, but not on every occurrence.

Evidence (exact error text)

Failed to load tasks from localStorage
SyntaxError: Unexpected end of JSON input

Interpretation (assumptions — not yet confirmed)

▎ Flagged as assumptions because the logs don't directly prove these.

- Unexpected end of JSON input is what JSON.parse() throws on an empty or truncated string. This suggests the localStorage value for tasks is being written empty/partial, or read while
  incomplete.
- Because the load parse fails, the app likely falls back to an empty task list on refresh — which would explain the disappearing task.
- The "worse after switching filters" pattern may mean a filter change triggers a write that clobbers or truncates the stored value, but this is unverified.
- The error appearing "once, but not every time" hints at a race or state-dependent condition rather than a deterministic bug.

Missing information (needed to confirm root cause)

- [ ] The write path: where/when tasks are serialized and saved to localStorage (does "Add" persist, or only update in-memory state?).
- [ ] The read path: exact code around the JSON.parse that emits "Failed to load tasks from localStorage".
- [ ] The raw localStorage value after the bug reproduces (is it "", partial JSON, or valid?).
- [ ] The exact key name used in localStorage.
- [ ] Reproduction steps tying filter-switching to the failure (does switching a filter trigger a save?).
- [ ] Browser / environment where this was observed.
- [ ] Whether the error and the disappearance always co-occur, or happen independently.

Suggested next steps for the developer

1. Reproduce with DevTools open; inspect the localStorage value before/after Add and before/after a filter switch.
2. Wrap the read in a guard: treat empty/invalid stored JSON as an empty list without throwing, so a corrupt value can't wipe the UI silently.
3. Verify that "Add" actually writes to localStorage (not just in-memory state) — the disappearance-on-refresh points at a missing or overwritten persist step.

---

Note: I kept the root cause as an explicit assumption rather than stating it as fact — the logs are consistent with a corrupt/empty stored value, but there's no evidence yet showing how it
becomes corrupt. Want me to tighten this into your tracker's format (e.g., Linear/Jira fields, severity, labels)?
