# Changelog

## 0.3

Added:

- README entry point.
- Review checklist for workflow changes.
- Human approval boundaries.

Reason:
The package became shareable, so it needed an entry point, a review path, and explicit approval boundaries.

Added files:

- `README.md`
- `review/review-checklist.md`
- `review/human-approval-boundaries.md`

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
- `tests/trigger-cases.md`

## 0.1

- Initial version created in Chapter 6.
- Workflow instructions only. No tests, fixtures, expected outputs, or maintenance files included.
