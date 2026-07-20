# Code Review: [PR / Change Title]

## Summary

[1–3 sentences. What does this change do, and why? Distilled from the supplied diff or PR description — not copied verbatim. State the intent, not the reviewer's opinion.]

## Change Type & Scope

**Type:** [Feature / Bug fix / Refactor / Dependency update / Config change / Other]

**Files touched:** [List of files or areas affected, from the diff]

**Systems affected:** [Services, APIs, database, UI, or infrastructure — from the supplied evidence]

## Reviewers

[Bullet list of roles or individuals who should review this change. Include domain experts when the diff touches a specialised area.]

- [Primary reviewer role, e.g., "Backend engineer familiar with auth"]
- [Secondary reviewer, if applicable, e.g., "Security review — touches session handling"]

## Correctness Findings

[Findings that affect whether the code does what it claims, respects existing contracts, or introduces risk. Each finding must reference a specific observation from the supplied evidence — file name, line, or code pattern. Number sequentially. If no issues are found, write "No correctness issues identified in the supplied evidence."]

**CR-1: [Short label]**
- **Severity:** Blocking / Suggestion / Nit
- **Location:** [file path : line or function name]
- **Observation:** [What was observed in the code — exact and factual]
- **Concern:** [What this means or risks — clearly marked if uncertain]
- **Suggested check:** [What the reviewer or author should verify or do]

**CR-2: [Short label]**
- **Severity:** …
- **Location:** …
- **Observation:** …
- **Concern:** …
- **Suggested check:** …

## Non-Functional Checks

[Populate only the rows relevant to the supplied change. If a dimension is not touched by this diff, write "Not applicable." Do not invent concerns.]

| Dimension       | Finding / Status                                                                 |
|-----------------|---------------------------------------------------------------------------------|
| Performance     | [e.g., "New query in hot path — confirm index exists on users.email"] / Not applicable. |
| Security        | [e.g., "User input passed to SQL query — confirm parameterised"] / Not applicable. |
| Accessibility   | [e.g., "New button lacks aria-label — confirm keyboard nav"] / Not applicable.  |
| Error handling  | [e.g., "API call has no catch — confirm error state is handled"] / Not applicable. |
| Test coverage   | [e.g., "New logic in calculateDiscount() has no unit tests"] / Not applicable.  |
| Backwards compat| [e.g., "Renamed public method — confirm no external callers"] / Not applicable. |

## Out of Scope

[Explicit list of related things this review does NOT cover. If nothing was explicitly excluded, write "Not specified in the supplied input."]

- …

## Definition of Mergeable

[Checklist for the author and approver at merge time. Remove rows that do not apply to this change.]

- [ ] All blocking findings addressed or explicitly accepted with a reason
- [ ] Suggestion findings discussed and resolved or deferred to a follow-up ticket
- [ ] Non-functional checks verified (link to evidence if applicable)
- [ ] Tests added or updated for changed logic
- [ ] No regressions confirmed in related flows
- [ ] PR description updated to reflect final state of the change
- [ ] [Any change-specific item inferred from the supplied evidence]

## Open Questions

[Genuine ambiguities that could change a finding's severity or resolution. If an assumption was made to fill a gap, list it here. If none, write "None."]

- [Assumption or question, e.g., "Assumed: this endpoint is internal-only — if public, CR-2 becomes Blocking."]
