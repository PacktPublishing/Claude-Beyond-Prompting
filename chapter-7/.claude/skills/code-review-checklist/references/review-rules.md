# Code Review Rules

Use this file to decide what counts as a well-formed finding, how to separate observations from interpretations, how to assign severity, and what belongs in Open Questions rather than in the findings themselves.

---

## What counts as a well-formed finding

A finding is well-formed when all three of these are true:

1. **It is grounded in evidence.** The finding references a specific file, function, line, or pattern from the supplied diff or code. A finding without a location is an opinion, not a review comment.

2. **Observation and concern are separated.** The "Observation" describes what is in the code. The "Concern" describes what that means or risks. Do not merge them into a single statement — the author needs to understand what they did before understanding why it matters.

3. **It has a suggested check.** Every finding should tell the reviewer or author what to verify or do next. "Look at this" is not a check. "Confirm this query uses a parameterised statement, not string concatenation" is.

---

## Separating observation from interpretation

Always distinguish between what the code shows and what you have inferred.

| Type | How to handle |
|------|---------------|
| Directly visible in the diff | State as fact. No qualifier needed. |
| Likely risk based on a pattern | State the observation, then qualify the concern: "possibly", "likely", "if X then Y". |
| Requires runtime context to confirm | Note the observation, mark concern as "needs confirmation", add to Open Questions. |
| General best-practice concern not evidenced in this diff | Do not include as a finding. Move to Open Questions if the reviewer wants to flag it. |

**Example — directly visible:**
> Observation: `user_input` is concatenated directly into the SQL string on line 42.
> Concern: This is a SQL injection vector. The query must use parameterised statements.
> Severity: Blocking.

**Example — likely risk:**
> Observation: `fetchUserData()` is called inside a `for` loop over `orders` (line 18–24).
> Concern: This likely produces N+1 queries against the users table. Confirm whether a batch fetch or join is available.
> Severity: Suggestion.

**Example — needs runtime context:**
> Observation: The `timeout` value is hardcoded to 5000 ms (line 7).
> Concern: Possibly too short under high load — needs confirmation against P95 latency in production.
> Severity: Suggestion. Add to Open Questions: "Is 5000 ms safe for all deployment environments?"

---

## Severity levels

Use exactly three levels. Do not invent others.

| Level | Meaning | Merge impact |
|-------|---------|--------------|
| **Blocking** | Must be resolved before this change merges. The code is incorrect, insecure, or breaks an existing contract. | Blocks merge. |
| **Suggestion** | Worth discussing and ideally addressing, but the author can choose to defer with a reason. | Does not block merge, but should be acknowledged. |
| **Nit** | Minor style, naming, or formatting point. Author's discretion entirely. | Does not block merge. No acknowledgement required. |

**Escalate to Blocking when:**
- The change introduces a security vulnerability (injection, auth bypass, data exposure)
- The change breaks a public API contract or interface without a migration path
- The change removes error handling from a critical path
- The change introduces a data loss risk
- Tests are missing for new logic that has no other coverage

**Keep at Suggestion when:**
- The concern requires runtime data to confirm
- The fix would require a significant scope increase
- The issue exists in the surrounding code, not in the new change

**Keep at Nit when:**
- It is a pure style or naming preference
- It does not affect readability for other engineers
- A linter or formatter could fix it automatically

---

## Change type guidance

The review focus shifts depending on what kind of change is being reviewed.

### Feature addition
- Does it do what the PR description claims?
- Are the new code paths covered by tests?
- Are error states and edge inputs handled?
- Are new dependencies justified and pinned?

### Bug fix
- Does the fix address the root cause, or just the symptom?
- Is there a regression test that would have caught the original bug?
- Does the fix introduce any new edge cases?

### Refactor
- Does behaviour remain identical? (Confirmed by tests, not just by reading)
- Are all callers of the changed interface updated?
- Is the change scoped to the stated refactor, or does it sneak in behaviour changes?

### Dependency update
- What changed in the new version? (Breaking changes, security fixes, deprecations)
- Are the tests passing against the new version?
- Is the update scoped to one dependency at a time?

### Configuration / infrastructure change
- What is the blast radius if this value is wrong?
- Is the change environment-scoped (dev only, staging only) or does it affect production?
- Is there a rollback path?

---

## Non-functional check guidance

Only include a non-functional row if the supplied diff touches that area. Do not flag concerns for code that was not changed.

| Dimension | When to include | Example signal in the diff |
|-----------|-----------------|---------------------------|
| Performance | New query, loop, network call, or in-memory sort on a hot path | Loop over a collection, ORM query inside a handler |
| Security | User input used in a query, HTML output, file path, or shell command; auth logic touched; secrets or credentials visible | String concatenation with user input, removed auth check |
| Accessibility | New UI elements, interactive components, or ARIA attributes | Added `<button>`, removed `aria-label`, new modal |
| Error handling | Try/catch removed, error path returns undefined, missing 4xx/5xx response | `catch` block deleted, missing `return res.status(400)` |
| Test coverage | New functions or branches with no corresponding test file changes | New function in `src/`, no changes in `test/` or `spec/` |
| Backwards compat | Public interface changed, method renamed, field removed from API response | Renamed exported function, removed property from response type |

---

## Open questions guidance

An open question belongs in this section when:

- A finding's severity depends on context not present in the diff (e.g., whether an endpoint is public or internal)
- An assumption was made to assess a finding — even a reasonable one
- The reviewer needs runtime data, load testing, or a production metric to confirm a concern
- The change affects shared infrastructure and the downstream impact is not visible in the diff

Format each item as a statement of what was assumed or a direct question:

- "Assumed: this endpoint is internal-only. If it is public, CR-3 becomes Blocking."
- "Not confirmed: does the existing test suite cover the renamed method's callers?"
- "Unclear: is the 5-second timeout consistent with the SLA for this service?"

---

## PR description without a diff

When only a PR title and description are supplied (no diff):

- State the intent from the description as the change summary.
- Produce checklist items as "things to verify" rather than "observed findings".
- Use the phrasing "confirm that…" rather than "this code does / does not…".
- Add a prominent Open Question: "A diff was not supplied. These items are inferred from the PR description and should be verified against the actual code."
