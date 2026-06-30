# PR Summary Rules

Use this file to decide what belongs in each section, how to separate what from why, how to write useful reviewer notes, and what should remain an open question rather than an assumed detail.

---

## What makes a well-formed PR description

A PR description is well-formed when all three of these are true:

1. **A reviewer can understand the change without reading the diff first.** The summary and motivation tell them what changed and why. The diff confirms the details.

2. **What and why are kept separate.** The Summary describes the outcome. The Motivation & Context describes the reason. Mixing them ("I added a cache because the page was slow") makes the description harder to scan and harder to search later.

3. **The reviewer knows where to focus.** Reviewer Notes name the non-obvious decisions, the risky areas, and any deferred work. A description without reviewer notes forces the reviewer to guess what matters most.

---

## Writing the PR title

The title should complete the sentence: *"If merged, this PR will…"*

This framing forces the title to describe an outcome, not an action.

| Avoid | Prefer |
|-------|--------|
| "Fix bug" | "Prevent duplicate order submissions on slow connections" |
| "Refactoring auth" | "Extract auth logic into a standalone middleware module" |
| "WIP: new dashboard" | "Add revenue breakdown chart to the admin dashboard" |
| "Update deps" | "Upgrade React to v19 and remove deprecated lifecycle methods" |

Keep the title under 72 characters. Longer titles are truncated in GitHub and Linear notifications.

For conventional commit style, prefix with type: `feat:`, `fix:`, `refactor:`, `chore:`, `docs:`. Use the same convention already present in the repo if one is visible in the supplied commit log.

---

## Separating what from why

**What** = the observable change in behaviour or structure.
**Why** = the motivation, trigger, or constraint that made the change necessary.

| Section | Answers |
|---------|---------|
| Summary | What does this PR do? (one-paragraph answer) |
| Motivation & Context | Why does it need to exist? What problem does it solve? |
| Changes Made | What specifically changed, and where? |

**Example — mixed (avoid):**
> "Added a Redis cache to the user profile endpoint because it was timing out under load."

**Example — separated (prefer):**
> Summary: "Adds a Redis cache layer to the user profile endpoint."
> Motivation: "The endpoint was timing out at P99 under load (tracked in #847). Profiling showed the database query accounted for 90% of latency."

The separation matters because the motivation may become stale (the bug gets fixed another way) while the what remains true for the lifetime of the code.

---

## Writing the Changes Made section

List changes grouped by area, file, or system — not by line number. Each bullet should be independently understandable by someone who has not read the diff.

**Too granular:**
- Changed line 42 in `auth.ts` to return early
- Added `try/catch` around the fetch call in `api.ts`
- Updated the test file for the new branch

**Right level:**
- **`auth.ts`:** Returns `401` immediately when the session token is absent, instead of proceeding to the database check
- **`api.ts`:** Wraps the external fetch in a try/catch; surfaces a user-readable error on failure
- **Tests:** Added unit tests for the early-return path and the fetch failure path

For large PRs touching many files, group by domain rather than listing every file:
- **Auth layer:** Session validation, token refresh, logout flow
- **API routes:** Error handling, rate-limit headers
- **Tests:** Unit coverage for new auth paths

---

## Writing the Testing section

The testing section answers: "How do we know this works?"

Be specific. "Tests pass" is not useful. "Added unit tests for the empty-state case and the pagination boundary; manually verified the happy path in staging with a 10k-row dataset" is.

Use checkboxes so the author and reviewer can see the state at a glance. Mark items as complete only if they are actually done — leave them unchecked if they are still pending.

Common testing signals to look for in the diff:
- New files in `test/`, `spec/`, `__tests__/`, or `*.test.*`
- Changes to existing test files
- Mentions of manual testing in commit messages
- CI configuration changes

If no test changes are visible in the supplied diff, note this explicitly and add an open question: "No test changes visible in the supplied input — confirm whether existing coverage is sufficient."

---

## Writing Reviewer Notes

Reviewer Notes exist to tell the reviewer where to spend their attention. They are not a summary of what you did — they are guidance for the review.

Useful reviewer notes:

**Non-obvious decisions:**
> "Decision made: used optimistic locking rather than a mutex here because the contention rate is low and latency matters more than strictness. See the ADR linked in the ticket."

**Risky areas:**
> "The migration in `0023_add_index.sql` acquires a table lock on `orders`. On prod this should run during the maintenance window — do not merge before confirming with ops."

**Deferred work:**
> "The error message copy is placeholder text. Design review for the copy is tracked in PROJ-789 and will be done in the follow-up PR."

**Alternative considered:**
> "I considered using `Promise.allSettled` here but went with sequential fetches to preserve the error order in the UI. Happy to discuss if you see a better approach."

Do not include reviewer notes that just restate the diff ("I added a function called `validateUser`"). Only include what would not be obvious to a careful reader of the code.

---

## Change type guidance

The emphasis in each section shifts by change type.

### Feature addition
- Motivation: what user need or product decision drove this
- Changes Made: new capabilities and where they live
- Testing: new test coverage added
- Reviewer Notes: non-obvious UX decisions, edge cases handled or deferred

### Bug fix
- Motivation: description of the bug and how it was reproduced
- Changes Made: what was wrong and how it is now correct
- Testing: regression test added (flag if not)
- Reviewer Notes: root cause confirmation, any related code that may have the same issue

### Refactor
- Motivation: what the old structure made difficult
- Changes Made: structural differences — what moved, what was extracted, what was renamed
- Testing: confirmation that behaviour is unchanged (test output before/after)
- Reviewer Notes: areas where behaviour might unintentionally differ despite the refactor intent

### Dependency update
- Motivation: why now (security fix, new feature needed, deprecation)
- Changes Made: what version changed, what the changelog contains
- Testing: CI results against the new version
- Reviewer Notes: any breaking changes or required follow-up in consuming code

### Configuration / infrastructure change
- Motivation: what the old config caused or prevented
- Changes Made: what values changed and what they control
- Testing: environment it was validated in
- Reviewer Notes: blast radius if the value is wrong, rollback path

---

## Open questions guidance

An open question belongs in this section when:

- A section could not be filled because the input did not contain the necessary detail
- An assumption was made to fill a gap — even a reasonable one
- The change may affect other systems, callers, or environments that are not visible in the diff
- A decision was made that the team may want to review

Format each item as a statement of what was assumed or a direct question:

- "Assumed: this change is backwards compatible — confirm no existing callers depend on the old return type."
- "Not specified: linked issue or ticket number. Add a 'Closes #...' reference if applicable."
- "Not confirmed: no test changes visible in the diff. Confirm whether existing coverage is sufficient for the new branch."
- "Unclear: does this migration need to run before or after the app deploys?"
