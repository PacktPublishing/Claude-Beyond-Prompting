# Acceptance Criteria: [Feature Title]

## Summary

[1–3 sentences. What is being built, for whom, and why. Distilled from the supplied input — not copied verbatim. If the input was a user story, state the goal and the reason here.]

## Actors

[Bullet list of the roles or systems that interact with this feature. At minimum one human actor. Include system actors (email service, payment gateway, etc.) only when they appear in the input.]

- [Primary role / persona]
- [Secondary role, if applicable]
- [System actor, if applicable]

## Happy Path Criteria

[The core success scenarios. Each criterion must be independently testable — a QA engineer should be able to execute it without reading any other criterion. Number sequentially. Aim for 3–7 criteria; if more are needed, note whether the ticket scope may be too broad.]

**AC-1: [Short label describing the scenario]**
- **Given** [precondition — the state of the world before the action takes place]
- **When** [the actor performs an action or an event occurs]
- **Then** [the observable, verifiable outcome — specific enough to pass or fail]

**AC-2: [Short label]**
- **Given** …
- **When** …
- **Then** …

## Edge Cases & Constraints

[Testable conditions for boundary values, error states, empty states, concurrent actions, and permission boundaries. Continue numbering from the happy path. Include only edge cases supported by the supplied input; do not invent scenarios.]

**AC-[N]: [Short label]**
- **Given** …
- **When** …
- **Then** …

## Out of Scope

[Explicit list of related things this ticket does NOT cover. Be specific — "mobile layout is out of scope" is more useful than "mobile support". If nothing was explicitly excluded in the input, write "Not specified in the supplied input."]

- …

## Non-Functional Requirements

[Measurable quality constraints. Populate only the rows supported by the supplied input. If a dimension was not mentioned, write "Not specified." Do not invent targets.]

| Dimension       | Requirement                                                                 |
|-----------------|-----------------------------------------------------------------------------|
| Performance     | [e.g., "Page loads within 2 s at P95 on a 4G connection"] / Not specified. |
| Accessibility   | [e.g., "WCAG 2.1 AA; all interactive elements keyboard-navigable"]          |
| Security        | [e.g., "Only users with role = admin may reach this endpoint"]              |
| Error handling  | [e.g., "All API errors display a user-readable message; no stack traces"]   |
| Browser/platform| [e.g., "Chrome 120+, Safari 17+, Firefox 120+, desktop only"]              |

## Definition of Done

[Checklist used by the developer and reviewer at merge time. Include only items relevant to this ticket. Remove rows that do not apply.]

- [ ] All happy-path ACs pass in the test environment
- [ ] All edge-case ACs pass
- [ ] Non-functional requirements verified (link to evidence or Lighthouse report if applicable)
- [ ] Unit / integration tests written for new logic
- [ ] No regressions in related flows confirmed
- [ ] Design reviewed against mockups or Figma (if UI work)
- [ ] [Any ticket-specific item inferred from the supplied input]

## Open Questions

[Genuine ambiguities that could change the criteria. If an assumption was made to fill a gap, list it here so the team can confirm or correct it. If no ambiguities exist, write "None."]

- [Assumption or question, e.g., "Assumed: the session timeout is 30 minutes — confirm with backend team."]
