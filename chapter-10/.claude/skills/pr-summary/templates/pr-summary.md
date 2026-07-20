# [PR Title — complete the sentence "If merged, this PR will…" in ≤72 chars]

## Summary

[1–3 sentences. What does this change do, and why does it exist? Written for someone who has not read the diff. If the change is linked to a ticket, name it here: "Closes #123" or "Part of PROJ-456."]

## Motivation & Context

[Why is this change needed? Name the problem being solved, the user need being addressed, or the technical constraint being lifted. If the change was triggered by a bug, a product decision, or a previous PR, say so. If the motivation is not clear from the supplied input, write "Not specified — add context here."]

## Changes Made

[Bullet list of what changed. Group by area if the change touches multiple systems. Describe behaviour and structure, not line-by-line implementation. Each bullet should be independently understandable.]

- **[Area / file / system]:** [What changed and what it now does]
- **[Area / file / system]:** [What changed and what it now does]

## Testing

[How was this change tested? Name the test types used (unit, integration, manual, E2E) and what was verified. If tests were added, say so. If no new tests were written and that was intentional, explain why.]

- [ ] Unit tests added / updated for [area]
- [ ] Integration tests cover [scenario]
- [ ] Manually verified: [what was checked and in which environment]
- [ ] No new tests — [reason, e.g., "covered by existing suite" or "config-only change"]

## Screenshots

[For UI changes: paste before/after screenshots or a screen recording. For non-UI changes, remove this section or write "Not applicable."]

| Before | After |
|--------|-------|
| [screenshot or "N/A"] | [screenshot or "N/A"] |

## Reviewer Notes

[What should the reviewer pay particular attention to? Name non-obvious decisions, tradeoffs that were made, areas of higher risk, and any deferred work that is tracked elsewhere. If no specific guidance applies, write "No specific reviewer guidance — standard review applies."]

- **[Area to focus on]:** [Why this deserves attention and what to look for]
- **Decision made:** [What was decided and why — especially if an alternative was considered]
- **Deferred:** [What was intentionally left out and where it is tracked]

## Out of Scope

[Explicit list of related things this PR does NOT include. Be specific — this prevents scope creep in review comments and sets expectations for follow-up work. If nothing was explicitly excluded, write "Not specified in the supplied input."]

- …

## Pre-Merge Checklist

[Checklist for the author before requesting review, and for the approver before merging. Remove rows that do not apply to this change.]

- [ ] Self-reviewed the diff — no debug code, no unintended changes
- [ ] PR title and description reflect the final state of the change
- [ ] Tests pass locally and in CI
- [ ] No new warnings introduced (linter, type checker, build)
- [ ] Breaking changes documented (if applicable)
- [ ] Dependent PRs merged or listed as blocked
- [ ] Migration or deployment steps documented (if applicable)
- [ ] [Any change-specific item inferred from the supplied input]

## Open Questions

[Genuine ambiguities that could change the description or require action before merge. If an assumption was made to fill a gap, list it here. If none, write "None."]

- [Assumption or question, e.g., "Assumed: this change is backwards compatible — confirm no existing callers depend on the old behaviour."]
