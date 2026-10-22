# Changelog

## 0.5

Added (Chapter 14 — the workbench: independent review and one gated external write):

- A `persistence-reviewer` gate in `WORKFLOW.md` before ticket generation: hand the proposed finding and its selected evidence to the subagent and continue only on a `supported` verdict.
- A **File the ticket** step after validation: only when the request asks to file, call `mcp__rcooni__create_issue` with the validated ticket. The PreToolUse hook reruns the validator and the human approval prompt decides; each run files at most one issue.
- `README.md` lists `persistence-reviewer` and describes the gated filing step.
- `maintenance/scope-note.md`, `review/review-checklist.md`, and `tests/core-case.md` aligned with the new boundary: one gated rcooni write is in scope; any other external write is not.

Reason:
The ticket now leaves the local environment. An independent review keeps an unsupported finding from becoming a ticket, and the write sits behind two gates kept outside the workflow (`todo-mate/.claude/settings.json`), so they hold however the workflow is invoked.

## 0.4

Added (Chapter 13 — connected runtime evidence via Kamori MCP):

- A `kamori-debug-error` gather step in `WORKFLOW.md` before ticket generation: when a Kamori MCP connection is available, gather live read-only runtime evidence (frequency, scope, and the `trace_id` chain across `todo-web` and `todo-api`) and pass it into `bug-ticket-from-logs` alongside any supplied evidence.
- `README.md` now lists `kamori-debug-error` under the skills the workflow uses, and its "Don't use it when" note reflects that read-only live Kamori queries are now part of the workflow.
- `maintenance/scope-note.md`, `review/review-checklist.md`, and `tests/core-case.md` aligned with the new boundary: read-only Kamori queries through `kamori-debug-error` are in scope; writes to Kamori and queries outside that skill are not.

Reason:
Earlier the ticket relied only on pasted evidence and assumptions about frequency and scope. Connecting Kamori through MCP lets the workflow gather the runtime evidence itself and carry observed values (exact rows, `trace_id`, `received_at`) into the ticket. The boundary is unchanged in kind: Kamori access is read-only and reached only through `kamori-debug-error`; the workflow still doesn't write to Kamori, edit code, or file the ticket.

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
