❯ Read `workflows/bug-triage-from-evidence/WORKFLOW.md` and use it for this issue.

Evidence:  
A task appears to save in the ToDo app, but disappears after refresh.  
The current branch is `chapter-6`.

Reproduction note:

1. Add a new task called "Buy milk".
2. Click Save.
3. The task appears in the visible list.
4. Refresh the page.
5. The task is gone.

Console excerpt:  
[todo:save] submit received { title: "Buy milk" }  
[todo:save] task added to visible state { id: "task-1842" }  
[todo:persist] save requested  
[todo:persist] skipped write because serialized task list was empty  
[todo:init] loaded tasks from localStorage { count: 0 }

Create the triage artifact and handoff note. Do not edit files or fix the bug yet.

Read 1 file (ctrl+o to expand)

⏺ Following the workflow: orient → ticket → acceptance criteria → handoff.

⏺ Skill(repo-orientation)
⎿  Successfully loaded skill

Searched for 1 pattern, read 2 files (ctrl+o to expand)

⏺ The repository at the working directory contains only workflow and skill definitions — no ToDo app source code is present here. The chapter-6 branch referenced
in the bug report belongs to a separate project not checked out in this directory. I'll produce the orientation note from the available evidence (console logs
and reproduction notes) and clearly mark what was not inspected.

---

Repository Overview — Task-Scoped Orientation

Purpose: ToDo app (chapter-6 branch) — a browser-based task manager that persists tasks via localStorage.

Current task context: Triage a bug where a task appears to save correctly but is gone after a page refresh. Focus is on the save path, in-memory task state,
and the localStorage persistence boundary.

Likely relevant areas (inferred from log prefixes, not from reading source files)

- [todo:save] handler — receives form submit, adds task to visible state. Log shows this path completes successfully.
- [todo:persist] module — responsible for writing state to localStorage. Log shows it is called but skips the write (skipped write because serialized task list
  was empty).
- [todo:init] loader — reads localStorage on startup. Log confirms it finds 0 tasks, meaning nothing was ever written.
- State serialization layer — the gap between visible state and what [todo:persist] serializes is where the failure likely sits (observed mismatch, not
  confirmed cause).

Files to inspect first (paths are inferred from log namespaces — confirm they exist before acting)

- File(s) backing [todo:persist] — contains the serialization and write logic; the skip condition is the primary suspect.
- File(s) backing [todo:save] — to understand how state is structured after task added to visible state.
- State store or context provider — to understand whether [todo:persist] reads from the same state reference that [todo:save] writes to.

Known constraints or patterns

- Persistence target is localStorage (confirmed by [todo:init] log).
- The skip guard in [todo:persist] reads the serialized list as empty even when visible state is non-empty — this is the observed anomaly.

What this orientation does not cover

- No source files were read; all file paths and module names are inferred from log prefixes only.
- Component tree, build configuration, test suite, and routing are not covered.
- No branch diff or git history was inspected.

---

Orientation complete. Proceeding to the bug ticket.

⏺ Skill(bug-ticket-from-logs)
⎿  Successfully loaded skill

Read 2 files (ctrl+o to expand)

⏺ ---
Task saved to visible state but not written to localStorage — disappears on refresh

Summary

On branch chapter-6, adding a task via the ToDo app save form updates the visible task list but the task is never written to localStorage. On the next page
load, [todo:init] finds an empty store and the task is lost. The persistence layer reports that it skipped the write because the serialized task list appeared
empty at write time, even though a task had just been added to visible state.

Observed behavior

Evidence shows:

- The save handler received the submit event and logged { title: "Buy milk" }.
- The task was added to visible state with { id: "task-1842" }.
- The persist module was called ([todo:persist] save requested).
- The persist module skipped the write: skipped write because serialized task list was empty.
- On next load, [todo:init] read localStorage and found { count: 0 }.

Expected behavior

A task saved via the form should be written to localStorage so it survives a page refresh and appears in the list when the app reloads.

Evidence

[todo:save] submit received { title: "Buy milk" }
[todo:save] task added to visible state { id: "task-1842" }
[todo:persist] save requested
[todo:persist] skipped write because serialized task list was empty
[todo:init] loaded tasks from localStorage { count: 0 }

Suspected area

Hypothesis: the [todo:persist] module serializes a state snapshot that does not yet include the newly added task. This could indicate a timing or reference
issue — the persist call may be reading a stale or separate copy of the task list rather than the state that was just updated. This is not confirmed; the
serialization logic has not been inspected.

Reproduction notes

1. Add a new task called "Buy milk".
2. Click Save.
3. Task appears in the visible list.
4. Refresh the page.
5. Task is gone; [todo:init] logs { count: 0 }.

Reproduced on branch chapter-6.

Open questions

- What state reference does [todo:persist] serialize — is it the same reference that [todo:save] writes to?
- Is the skip condition a guard (e.g. if list.length === 0, skip) or does serialization itself produce an empty result for a non-empty list?
- Is [todo:persist] called synchronously after state update, or is there an async/timing gap?
- What does the serialized output look like immediately before the skip decision?

Suggested next checks

1. Read the [todo:persist] module and locate the skip condition. Determine whether it guards on the serialized output, a raw state reference, or a derived
   value — and whether that reference reflects the post-save state.
2. Add a temporary log immediately before the skip guard to print the serialized task list at the moment of the check. This will confirm whether the list is
   genuinely empty at that point or whether serialization is producing an unexpected empty result.

---

Ticket complete. Proceeding to acceptance criteria.

⏺ Skill(acceptance-criteria-builder)
⎿  Successfully loaded skill · 2 tools allowed

Read 2 files (ctrl+o to expand)

⏺ ---
Acceptance Criteria: Task persistence survives page refresh

Summary

A bug on branch chapter-6 causes tasks added through the save form to appear in the visible list but not be written to localStorage. The fix must ensure the
persist layer writes the correct, post-save task list to localStorage so any saved task is present when the app reloads.

Actors

- App user — adds tasks via the save form
- [todo:persist] module — system actor responsible for writing state to localStorage
- [todo:init] loader — system actor responsible for reading localStorage on page load

---

Happy Path Criteria

AC-1: Saved task is written to localStorage

- Given the app is loaded with an empty task list
- When the user submits the save form with the title "Buy milk"
- Then localStorage contains a non-empty serialized task list that includes a task with the title "Buy milk"

AC-2: Saved task appears after page refresh

- Given a task titled "Buy milk" has been saved and localStorage was written (AC-1 passes)
- When the page is refreshed
- Then the task titled "Buy milk" is visible in the task list

AC-3: [todo:init] reports the correct count on reload

- Given one task was saved before refresh
- When the page reloads and [todo:init] reads localStorage
- Then [todo:init] logs { count: 1 } (or the count matching the number of tasks saved)

AC-4: [todo:persist] does not log the skip message after a valid save

- Given the user has submitted a task via the save form
- When [todo:persist] is called
- Then the console does not log skipped write because serialized task list was empty

---

Edge Cases & Constraints

AC-5: Multiple tasks are all persisted

- Given the user adds three tasks in sequence
- When the page is refreshed
- Then all three tasks appear in the task list after reload

AC-6: Previously saved tasks are not lost when a new task is added

- Given one task ("Buy milk") is already saved and visible
- When the user adds a second task ("Walk dog") and the page is refreshed
- Then both "Buy milk" and "Walk dog" are present in the task list

AC-7: No task is written on a cancelled or empty submit (assumed edge case — not confirmed in supplied evidence)

- Given the save form is submitted with an empty title, or the user cancels
- When [todo:persist] is called (if it is called at all in this scenario)
- Then localStorage is not overwritten with an empty or invalid list

---

Out of Scope

- Syncing tasks to a remote server or API
- Task deletion, editing, or reordering persistence
- Multi-tab or concurrent session behaviour
- Any changes to the visible UI layout or styling

---

Non-Functional Requirements

┌──────────────────┬───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
──────┐
│ Dimension │ Requirement
│
├──────────────────┼───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
──────┤
│ Performance │ Not specified.
│
├──────────────────┼───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
──────┤
│ Accessibility │ Not specified.
│
├──────────────────┼───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
──────┤
│ Security │ Not specified.
│
├──────────────────┼───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
──────┤
│ Error handling │ Not specified. Assumed: if localStorage write fails (e.g. storage quota exceeded), the failure mode is not yet defined — flag as open
question. │
├──────────────────┼───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
──────┤
│ Browser/platform │ Not specified.
│
└──────────────────┴───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
──────┘

---

Definition of Done

- AC-1 through AC-4 pass manually and in automated tests
- AC-5 and AC-6 pass (multi-task persistence regression check)
- [todo:persist] no longer logs the skip message on a valid save
- [todo:init] reads the correct task count on reload
- Unit or integration test covers the persist → reload round-trip
- No regression in the existing task list display after reload

---

Open Questions

- Root cause not confirmed: the skip guard in [todo:persist] has not been read. It is unknown whether the guard checks the serialized output, a raw list
  reference, or a derived value — this must be confirmed before implementing the fix.
- Assumed: the serialization format for localStorage is a JSON array of task objects — confirm this matches the existing [todo:init] read logic.
- Not specified: what should happen if the localStorage write fails (quota exceeded, private browsing restrictions). AC-7 is inferred from normal form
  validation patterns — confirm whether empty-submit is already handled separately.
- Not confirmed: whether [todo:persist] is called synchronously after state update or via an effect/subscription. This affects whether a timing fix is needed
  in addition to the serialization fix.

---

Acceptance criteria complete. Proceeding to handoff summary.

⏺ Skill(handoff-summary)
⎿  Successfully loaded skill · 6 tools allowed

Read 2 files (ctrl+o to expand)

⏺ ---
Handoff: ToDo app — task persistence bug triage

Handing off: Current session
Picking up: Next engineer
Date: 2026-05-24
Branch / repo: chapter-6

---

Project Context

The ToDo app on branch chapter-6 allows users to add tasks via a save form. A bug exists where tasks appear in the visible list immediately after saving but are never written to localStorage, so they disappear on every page refresh. This triage session produced the bug ticket, acceptance criteria, and this handoff. No
source files have been read and no code has been changed.

---

Work Completed

- Repo orientation — Scoped to the save path and persistence boundary. No source files were read; all module names and boundaries are inferred from console log prefixes ([todo:save], [todo:persist], [todo:init]). Treat file paths as unconfirmed until the source is inspected.
- Bug ticket — Structured ticket drafted with observed behavior, evidence, suspected area (marked as hypothesis), reproduction steps, open questions, and two suggested next checks.
- Acceptance criteria — AC-1 through AC-7 drafted, covering the persistence happy path, multi-task regression, and the empty-submit edge case. Open questions and assumptions are flagged inline.

---

Work in Progress

- Root-cause investigation — The triage is complete but the investigation has not started. The [todo:persist] module source has not been read. The skip condition (skipped write because serialized task list was empty) has been identified as the primary suspect but its mechanism is unknown.

---

Blocked / Waiting On

Nothing currently blocked. The next step is a read-only investigation of source files — no external dependency or decision is required to begin.

---

Key Files & Entry Points

┌───────────────────────┬─────────────────────────────────────────────────────────────────────────────┬─────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ What │ Where │ Why it matters │
├───────────────────────┼─────────────────────────────────────────────────────────────────────────────┼─────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ Persist module │ File(s) backing [todo:persist] — path unconfirmed, infer from log namespace │ Contains the skip condition that is the primary suspect; must be read first │
├───────────────────────┼─────────────────────────────────────────────────────────────────────────────┼─────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ Save handler │ File(s) backing [todo:save] — path unconfirmed │ Shows how state is structured after the task is added; needed to check whether persist reads the same reference │
├───────────────────────┼─────────────────────────────────────────────────────────────────────────────┼─────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ State store / context │ Unknown — likely a shared store or context provider │ The mismatch between visible state and what persist serializes may originate here │
├───────────────────────┼─────────────────────────────────────────────────────────────────────────────┼─────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ Init loader │ File(s) backing [todo:init] — path unconfirmed │ Shows the expected localStorage format on read; confirms the serialization contract │
└───────────────────────┴─────────────────────────────────────────────────────────────────────────────┴─────────────────────────────────────────────────────────────────────────────────────────────────────────────────┘

▎ Note: All paths above are inferred from console log prefixes. Confirm actual file locations before acting on them.

---

Known Risks & Gotchas

- No source files have been read. Every module reference in the bug ticket, AC, and this handoff is inferred from log prefixes only. Do not assume file paths or module names are correct until confirmed by reading the source.
- The skip guard mechanism is unknown. The condition could be a length check, a null/undefined check, a failed serialization, or a stale reference captured in a closure or effect. Do not patch the guard without understanding what it is checking and why.
- AC-7 (empty submit edge case) is assumed, not confirmed. If the save form already validates empty input separately, AC-7 may not apply. Confirm before writing tests for it.

---

Next Steps

1. Read the [todo:persist] module source. Locate the skip condition (if serialized task list was empty, skip write). Determine exactly what value is being checked — is it the serialized JSON string, a raw array reference, or a derived selector? Note whether the state reference was captured at mount time or read fresh at
   call time. (Do this first — it directly targets the logged failure.)
2. Read the [todo:save] handler. Confirm how and where it updates state after adding a task, and whether that update is synchronous. Note the state shape (the object structure for a task). (Do this second — needed to determine whether persist and save share the same state reference.)
3. Cross-reference the two. After reading both modules, determine whether the persist call reads from the same state reference that save writes to, or whether there is a timing, closure, or copy issue that causes the persist layer to see an empty list. (This step may identify the root cause directly.)
4. Confirm file paths and module names. Update the bug ticket's "Suspected area" section once the actual file names are known, so the ticket is accurate before it is handed to a fixer.

---

Open Questions

- Root cause unconfirmed: the skip guard in [todo:persist] has not been read. Is it checking the serialized output string length, a raw list array length, a selector result, or something else?
- Timing unknown: is [todo:persist] called synchronously after state update, or via an async effect or subscription? If async, the state may not yet reflect the new task at call time.
- Serialization format unconfirmed: what format does [todo:init] expect when reading from localStorage? This must match whatever [todo:persist] writes.
- AC-7 assumed: empty-submit behaviour is listed as an edge case but was not described in the supplied evidence. Confirm whether this is already handled or genuinely untested.
- localStorage failure handling not specified: what should happen if the write fails (quota exceeded, private browsing)? Not addressed in the current ACs.

---

⏺ The triage workflow is complete. Here is the full artifact summary:

---

Triage Artifact — ToDo task disappears on refresh (chapter-6)

What was produced

1. Repo orientation
   No source files were available in this working directory. All module names ([todo:save], [todo:persist], [todo:init]) and boundaries are inferred from the console log prefixes. File paths are unconfirmed.

2. Bug ticket

- Title: Task saved to visible state but not written to localStorage — disappears on refresh
- Primary evidence preserved verbatim
- Observations and hypotheses separated
- Suspected area: [todo:persist] skip guard reads a stale or incorrect state reference at write time — marked as hypothesis, not confirmed
- Two suggested next checks: read the skip condition; add a temporary log before the guard

3. Acceptance criteria (AC-1 – AC-7)

- Happy path: task written to localStorage (AC-1), survives refresh (AC-2), init logs correct count (AC-3), skip message absent after valid save (AC-4)
- Edge cases: multiple tasks persisted (AC-5), existing tasks not lost on second save (AC-6), empty submit does not corrupt storage (AC-7, assumed)
- Open questions flagged: skip guard mechanism, timing (sync vs async), serialization format, localStorage failure handling

4. Handoff note

- State: triage complete, investigation not started, nothing blocked
- Key entry points listed (paths unconfirmed)
- Three ordered next steps: read [todo:persist] → read [todo:save] → cross-reference state references
- All uncertainty preserved and explicitly marked

Stopping point

No source files were edited. No fix was attempted. The next action is: read the [todo:persist] module and locate the skip condition.
