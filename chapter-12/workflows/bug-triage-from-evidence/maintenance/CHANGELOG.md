# Changelog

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
