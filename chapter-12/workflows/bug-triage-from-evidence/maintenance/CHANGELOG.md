# Changelog

## 0.5

Changed (Chapter 12 — Evidence cannot be satisfied by a placeholder):

- `check-required-ticket-fields.ts` now fails the Evidence section when its body is a bare `Not provided`, the same way it already fails a dash or an empty body. `Not provided` remains the generic fallback for other fields; Evidence needs a real log excerpt, trace ID, or reference.
- `output-contract.md` Evidence rule states this explicitly: a dash and `Not provided` both fail, and genuinely missing evidence stops for a human rather than passing.
- `tests/expected-output.md` adds the matching assertion.

Reason:
A TR review asked whether `Not provided` counts as evidence. If it did, a ticket with no evidence would pass; the intended behavior is that it does not, so the bounded revise-once path reaches the human when evidence is genuinely absent (consistent with "another generation cycle doesn't create evidence"). Code 12.1 / 12.6 are unchanged: the demo ticket's Evidence is a dash, which still fails with the same message.

Changed files:

- `check-required-ticket-fields.ts`
- `output-contract.md`
- `tests/expected-output.md`

## 0.4

Changed (Chapter 12 — contract wording aligned with the skill template):

- `output-contract.md` now points to `.claude/skills/bug-ticket-from-logs/templates/bug-ticket.md` as the source of the full ticket structure, and adds the template's own wording for unsupported fields: `needs confirmation` for Expected behavior and `Reproduction steps are not yet confirmed.` for Reproduction notes.
- Added the rule that Open questions must not be `None` while the Suspected area is still a hypothesis or the root cause is unconfirmed.
- Kept `Not provided` as the generic fallback for any field the template gives no specific wording.

Reason:
A TR review flagged that the written contract did not match the template the skill actually fills. The enforced floor stays the four checkable sections (title, Summary, Expected behavior, Evidence, Open questions), so `check-required-ticket-fields.ts` and its tests are unchanged. The added rules are the documented standard the skill and human review uphold; the validator still checks only what is cleanly deterministic.

Changed files:

- `output-contract.md`

## 0.3

Added (Chapter 12 — tool-backed validation):

- `output-contract.md` — the written standard a generated ticket must meet ("valid enough").
- `check-required-ticket-fields.ts` — a deterministic validator that checks the generated ticket against the contract and returns a pass/fail observation.
- A **Validate the generated ticket** step in `WORKFLOW.md`: run the validator after ticket generation; on pass continue to human review, on failure allow one evidence-based revision, on a second failure stop and ask for missing information.

Reason:
The skill produced a structurally complete but not handoff-ready ticket (empty Evidence, placeholder Expected behavior). Repeated structural checks belong in a tool and the workflow, not in the skill (Code 12.7). This version moves those checks out of the skill and into a bounded, tool-backed validation step.

Added files:

- `output-contract.md`
- `check-required-ticket-fields.ts`

Also restored the `### Safe fallback:` note under the incomplete-evidence example that had been dropped from the carried draft.

## 0.2

Added:

- Test fixture for clean supplied evidence.
- Expected-output rules defining the required shape of a reviewable result.
- Core case combining the trigger, fixture, and output checks.
- Trigger cases defining the activation boundary.

Reason:  
The workflow produced a plausible ticket when evidence was clean but had no formal test to confirm it. This version adds the first test structure.

Added files:

- `tests/fixtures.md`
- `tests/expected-output.md`
- `tests/core-case.md`

## 0.1

- Initial version created in Chapter 6.
- Workflow instructions only. No tests, fixtures, expected outputs, or maintenance files included.
