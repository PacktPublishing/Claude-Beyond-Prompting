# Acceptance Criteria Rules

Use this file to decide what counts as a well-formed criterion, how to separate evidence (what the user said) from interpretation (what it might mean), and what belongs in Open Questions rather than in the criteria themselves.

---

## What counts as a well-formed criterion

A criterion is well-formed when all three of these are true:

1. **It is independently testable.** A QA engineer can execute it without reading any other criterion or knowing what state the previous test left behind. If the "Given" relies on the outcome of another AC, make that dependency explicit in the "Given" clause — do not assume it.

2. **The "Then" is observable and specific.** "The user sees a success message" is not testable. "A toast notification with the text 'Changes saved' appears and dismisses after 3 seconds" is. Pull specifics from the supplied input when available. When the input is vague, write the criterion with the specific detail as a placeholder and flag it in Open Questions.

3. **It contains one outcome.** If "Then" joins two observable results with "and", split it into two criteria.

---

## Separating input (what the user said) from interpretation

Always distinguish between what the user explicitly stated and what you have inferred.

| Type | How to handle |
|------|---------------|
| Explicitly stated requirement | Use directly in the criterion. No qualifier needed. |
| Reasonable inference from context | Use the criterion, but add "Assumed: …" in Open Questions. |
| Unknown detail that changes the outcome | Write the criterion with a bracketed placeholder and add an open question. |
| Business rule not mentioned in input | Do not invent it. Leave as Open Question. |

**Example of an explicit requirement:**
> Input: "Users cannot delete their own account."
> → AC: Given a user is on the account settings page, When they attempt to delete their own account, Then the action is blocked and an error message is shown.

**Example of a reasonable inference:**
> Input: "Admins can bulk-delete users."
> → AC includes a confirmation step (common pattern for destructive bulk actions), but Open Questions notes: "Assumed: a confirmation dialog is required before deletion — confirm with design."

**Example of an unknown detail:**
> Input: "The link expires."
> → AC: "…the link is invalid after [expiry period]…", Open Questions: "Expiry duration not specified — confirm with product."

---

## Given / When / Then rules

**Given** — the precondition. State the world as it must be before the action. Be specific about role, data state, and location.

- Use: "Given a registered user with an active subscription is on the billing page"
- Avoid: "Given a user is logged in" (too vague — which user, which state?)

**When** — the trigger. One action or one event. If you need "and" here, split the criterion.

- Use: "When they click 'Cancel subscription'"
- Avoid: "When they click 'Cancel subscription' and confirm the dialog" (two steps — split them or fold the confirmation into a separate AC)

**When** for system events: use passive form — "When the nightly batch job runs" or "When the payment webhook is received."

**Then** — the outcome. Name what is observable to the actor or detectable by an automated test.

Prefer:
- Visible UI change ("a banner with the text X appears")
- Navigation ("the user is redirected to /dashboard")
- Data state ("the record is marked inactive in the database")
- Email / notification ("a confirmation email is sent to the registered address within 30 seconds")

Avoid:
- Implementation language ("the function returns null")
- Subjective assessment ("the user has a good experience")
- Compound outcomes without a specific order

---

## Happy path vs edge cases

**Happy path** = the primary success scenario. The user does the right thing, the system has the data it needs, permissions are correct, and the operation completes successfully.

**Edge cases** = everything that deviates:
- Boundary values (empty input, max-length input, zero results, large dataset)
- Invalid input (wrong type, format, out-of-range value)
- Unavailable state (service down, session expired, quota exceeded)
- Permission boundary (unauthenticated, insufficient role, cross-tenant access)
- Concurrent action (two users editing the same record, double-submit)
- Destructive action confirmation (delete, overwrite, revoke)

Write happy-path ACs first. Then ask: what happens when each "Given" assumption breaks? Each broken assumption typically becomes one edge-case AC.

---

## Non-functional requirement guidelines

Only include a non-functional row if the input supplied a signal for it. Do not invent targets.

| Dimension | When to include | Example signal in input |
|-----------|-----------------|------------------------|
| Performance | Input mentions speed, load time, scale, or volume | "must handle 10k concurrent users", "dashboard should load quickly" |
| Accessibility | Input mentions a11y, screen readers, keyboard nav, WCAG | "must be accessible", "screen-reader friendly" |
| Security | Input mentions auth, roles, PII, encryption | "only admins can see this", "payment data must be encrypted" |
| Error handling | Input describes failure modes | "show a friendly error if the API is down" |
| Browser/platform | Input names browsers, devices, or OS | "mobile-first", "works in Safari" |

When a target is implied but not specified (e.g., "loads quickly" without a number), write the requirement with a placeholder and add it to Open Questions: "Performance target not specified — suggest confirming P95 load time with engineering."

---

## Definition of Done checklist guidance

The DoD checklist is for the developer and reviewer at merge time. Tailor it to the work described:

- Include the test-passing items for every ticket.
- Include design review only when UI work is described.
- Include non-functional verification only when NFRs are present.
- Add a ticket-specific item when the input describes a step that is not covered by the generic items (e.g., "migration script reviewed by DBA", "email template approved by content team").
- Remove rows that are irrelevant. A backend-only ticket does not need a design review row.

---

## Open questions guidance

An open question belongs in this section when:

- A detail is needed to write a complete "Then" clause but was not supplied.
- An assumption was made to fill a gap — even a reasonable one.
- Two valid interpretations of the input exist and the choice changes the criteria.
- A constraint (performance target, expiry period, max file size, role name) was implied but not given a value.

Format each item as a statement of what was assumed or a direct question:

- "Assumed: session tokens expire after 30 minutes of inactivity — confirm with backend team."
- "Not specified: maximum file upload size. Suggested default is 10 MB — confirm with product."
- "Unclear: should the confirmation email be sent before or after payment is captured?"
