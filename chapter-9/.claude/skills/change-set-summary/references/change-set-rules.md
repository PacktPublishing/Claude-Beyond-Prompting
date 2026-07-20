# Change-Set Rules

Use this file to decide how to group changes, what counts as a breaking change, how to handle partially completed work, and what belongs in Deferred Items vs Open Questions.

---

## How to group changes

The goal of grouping is to tell the reader what the change set accomplishes, not to narrate the order in which it was built. Group by the area or system that changed, not by PR number, date, or author.

**Good groupings:**
- By system: Auth, Payments API, Admin UI, Database, Infrastructure
- By domain: User management, Notifications, Reporting
- By layer: Backend, Frontend, Tests, Config

**Avoid:**
- Grouping by PR ("PR #12", "PR #14") — the reader cannot act on PR numbers
- Grouping by date ("Week 1 changes", "Week 2 changes") — chronology is not impact
- Grouping by author — irrelevant for most readers

**When a change belongs to multiple groups**, put it in the group where its impact is most visible. Note the cross-cutting nature in the description.

**When a group has only one change**, it can still be its own group. Do not force unrelated changes together just to reduce line count.

---

## Labelling change state

Every group in "Changes by Area" must carry one of three labels:

| Label | Meaning |
|-------|---------|
| **Merged** | All changes in this group are in the target branch |
| **Open / In Review** | At least one PR in this group is not yet merged |
| **Uncommitted** | Work exists in a local branch or working tree, not yet in a PR |

Mixed state within a group: if a group has some merged and some open changes, label it **Partially Merged** and note which parts are still open.

Never present open or uncommitted work as delivered scope without an explicit label. This is the most common way change-set summaries mislead release managers.

---

## What counts as a breaking change

A breaking change is any change that requires action from someone other than the PR author before or after deployment.

**Always breaking:**
- Removed or renamed fields in a public API response
- Removed or renamed exported functions, types, or classes
- Changed function signatures in a public interface
- Database schema changes that affect existing data (column removed, type changed, constraint added)
- Changed configuration key names or required values
- Changed authentication or authorisation behaviour that affects existing clients

**Conditionally breaking** (document and confirm):
- New required fields in an API request (breaking for existing clients, not for new ones)
- Changed default values in configuration
- Behaviour changes in shared utilities or libraries
- New environment variables that are required for the service to start

**Not breaking:**
- Adding new optional fields to an API response
- Adding new endpoints
- Internal refactors with no interface changes
- Performance improvements with identical observable behaviour

When in doubt, flag as potentially breaking and add an Open Question.

---

## Describing cumulative impact

For each area group, describe what the area collectively delivers — not what each individual commit or PR did.

**Too granular:**
- Added `validateEmail()` function
- Fixed the null check in `validateEmail()`
- Added tests for `validateEmail()`
- Integrated `validateEmail()` into the registration flow

**Cumulative:**
- User registration now validates email format before submitting to the API, preventing malformed addresses from reaching the database. Three new unit tests cover the validation logic.

The test for "is this cumulative enough?" is: could a release manager understand what changed and why it matters from this description alone, without reading the diff?

---

## Handling partially completed work

When the change set includes work that was started but not finished, classify it clearly in the Deferred & Incomplete section — not in Changes by Area.

A change should go in **Deferred & Incomplete** when:
- The PR was opened but not merged before the summary boundary
- The work was started on a branch that is not in a PR
- The feature is partially implemented (some behaviour works, some does not)
- The work was explicitly deprioritised or cut from scope

For each deferred item, name:
1. What it is (what was being built)
2. Why it was deferred (out of scope, blocked, time, decision pending)
3. Where it currently lives (branch name, draft PR, ticket number)
4. What needs to happen for it to be picked up

---

## Describing testing coverage

Describe testing coverage as a statement of what was verified, not as a status flag.

**Weak:**
- Tests pass

**Useful:**
- Unit tests cover the new validation logic and the three error cases. The happy-path flow was manually verified in staging with a real payment provider sandbox. No E2E tests were added — the existing checkout E2E suite covers the affected path.

When no test changes are visible in the supplied input, note this honestly: "No test changes were visible in the supplied input — confirm with the team whether the existing suite covers the new paths."

---

## What belongs in Deferred vs Open Questions

| Section | Use for |
|---------|---------|
| **Deferred & Incomplete** | Work that was explicitly cut, is in progress, or is tracked for a future release. The state is known — it just is not in this change set. |
| **Open Questions** | Ambiguities about scope, completeness, or safety that need a human decision. The state is not known. |

**Example — Deferred:**
"The email notification for failed payments was scoped out of this sprint. It is tracked in PROJ-412 and targeted for the next release."

**Example — Open Question:**
"It is unclear whether the session token changes in this PR affect the mobile app clients. Confirm with the mobile team before deploying to production."

---

## Common traps

**Mixing sprint scope with release scope.** A sprint summary and a release summary are different documents. A sprint may contain work that is not yet ready to ship. A release should only contain work that is merged and verified. Be explicit about which one you are writing.

**Presenting a diff total as a quality signal.** "+2,400 lines" does not mean the change is large in impact, and "−800 lines" does not mean it is a cleanup. Describe impact, not volume.

**Omitting the migration steps.** Breaking changes without migration steps are incomplete. If you cannot write the migration steps because the input does not contain them, flag it as an Open Question: "Breaking change identified — migration steps not specified in the supplied input. Confirm with the author before communicating to consumers."

**Calling a body of work "done" when open PRs exist.** If any PR in the change set is still open, the change set is not complete. Label the state explicitly and note it in the pre-release checklist.
