# Bug Triage from Supplied Evidence

## Purpose

Use this workflow when supplied evidence from a visible bug needs to become a handoff-ready issue or bug report.

## Moment-specific material

For the current ToDo app case, the visible symptom is that a task appears to save but disappears after refresh.

The current evidence may include console output, trace snippets, localStorage behavior, Kamori-style rows, or notes from the current branch.

## Reusable method

The workflow moves from supplied context and evidence to a structured bug handoff.

## Inputs

Use the user's description of the visible behavior, supplied logs or trace evidence, relevant repository context, and any known constraints.

## Steps

- First, orient to the relevant part of the project.
- When a Kamori connection is available, run `kamori-debug-error` to gather live evidence — establish how often the error occurs, since when, in which services, and reconstruct the `trace_id` chain across `todo-web` and `todo-api`. Keep the queries read-only.
- Then identify which supplied evidence belongs in the report. Treat the `kamori-debug-error` investigation (exact rows, `trace_id`, `received_at`) as evidence alongside anything the user pasted.
- When you have a proposed root cause, hand the finding and its selected evidence to the `persistence-reviewer` subagent (the workbench's review specialist) for an independent check. Treat its result as a gate: if the status is not `supported`, resolve the missing or conflicting evidence it names — or record it as an open question — before continuing. Never file on an unsupported finding.
- Use `bug-ticket-from-logs` to create the structured bug ticket from the reviewed evidence, passing in the `kamori-debug-error` investigation when one was produced.
- Validate the generated ticket against the output contract before it moves forward (see **Validate the generated ticket** below).
- When the request asks to file the ticket, file it into the tracker (see **File the ticket** below). This is the only external write in the workflow and it is gated; do not perform it otherwise.
- Define the next checks or acceptance criteria that follow from the ticket.
- Create a handoff summary for the next person or later session.

## Validate the generated ticket

Run:

$ node workflows/bug-triage-from-evidence/check-required-ticket-fields.ts artifacts/generated/bug-ticket.md

If validation passes:

- Continue to human review.

If validation fails:

- Read the validation output.
- Revise the ticket once using only supplied evidence.
- Don’t invent missing evidence.
- Write `Not provided` where the evidence doesn’t support an answer.
- Run validation once more.

If validation still fails:

- Stop and ask the human for the missing information.

## File the ticket

Only when the request explicitly asks to file, and only after validation passes.

Prepare the write with `mcp__rcooni__create_issue`, passing the ticket's title and the full validated `bug-ticket.md` as the body.

Do not attempt to approve the write yourself. Two independent gates govern it, in order:

- **PreToolUse hook** — re-runs the validator on the body and denies the call if it fails. A deterministic invariant, not a judgment call.
- **Human approval** — the interactive permission prompt. A person decides whether this eligible ticket is filed now.

On approval, report the returned issue ID and audit URL, and file no further — each run files at most one issue. On hook denial, revise the ticket once using only supplied evidence and retry; on human rejection, stop and report why.

## Checks

- Check that the ticket separates observations from hypotheses.
- Check that exact evidence is preserved where it helps another person search or verify the issue.
- Check that unsupported root-cause claims, severity, ownership, and code fixes are not included.

## Decisions

- Decide whether the evidence is sufficient for a ticket.
- Decide whether the request is still ticket preparation or has become investigation.
- Decide whether acceptance criteria can be stated from the available evidence or should remain an open question.

## Outputs

Produce a structured bug ticket, a short list of next checks, and a handoff summary.

## Boundary

Read-only Kamori queries are allowed, and only through `kamori-debug-error`. Do not write to Kamori, inspect unrelated external systems, repair code, stage files, or commit changes as part of this workflow.

The one permitted external action is filing the validated ticket through `mcp__rcooni__create_issue`, and only when the request asks for it and both gates (the PreToolUse hook and human approval) pass. Everything else remains read-only or local.

## Defaults and decision rules

Use this workflow when the request asks for a bug investigation, a triage note, or a handoff-ready bug ticket from the supplied evidence.

### Default assumptions:

The user has provided enough evidence to begin, but not enough to fix the bug.
Treat the supplied logs, screenshots, reproduction notes, and repository context as evidence, not as proof.

The goal is to produce a structured triage artifact. Do not implement a code fix unless the user explicitly asks for one.
When the repository context is available, use `repo-orientation` first to identify the most relevant files, components, and state boundaries. Keep the orientation short and focused on the current failure.
When a Kamori connection is available, use `kamori-debug-error` to gather live runtime evidence before writing the ticket. This turns assumptions about frequency and scope into observed fact and supplies a real `trace_id` chain. Keep the queries read-only.
When log evidence is available — pasted rows or a `kamori-debug-error` investigation — use `bug-ticket-from-logs` to turn the evidence into a structured bug ticket. Preserve uncertainty. Do not invent causes, timestamps, affected users, or reproduction steps.
When the ticket needs a clear stopping point, use `acceptance-criteria-builder` to define what a successful fix or investigation should prove.
When the work may continue later or move to another person, use `handoff-summary` to record the current state, remaining questions, and next action.
If evidence is missing, ask for the smallest useful missing input instead of expanding the investigation.

If the request is really asking for a pull request summary, release note, or general status update, do not use this workflow. Use the smaller appropriate skill or workflow instead.

## Example: good-path request

### Request:

Use the bug triage workflow for the task save failure. I have supplied the browser console logs, the reproduction notes, and the current branch context. Create a handoff-ready bug ticket, but do not fix the bug yet.

### Expected workflow behavior:

First, identify the relevant area of the repository with `repo-orientation`. Keep the result brief and limited to the save path, task state, and persistence
boundary.

Second, use `bug-ticket-from-logs` to produce the structured bug ticket from the supplied evidence.

Third, use `acceptance-criteria-builder` to define what the eventual fix should prove.

Fourth, use `handoff-summary` to package the current state for the next session or another developer.

### Expected output:

A structured bug triage note with evidence, suspected area, uncertainty, acceptance criteria, and handoff notes.

### Stopping point:

Stop after the handoff-ready triage artifact. Do not edit source files.

## Example: variation with incomplete evidence

### Request:

I saw the task disappear after a refresh, but I only have the reproduction note.
Can you prepare the triage artifact and tell me what evidence is still missing?

### Expected workflow behavior:

Use the workflow, but do not pretend the evidence is complete.

Start with a short repository orientation only if useful context is available.
Create a partial bug ticket with clearly marked gaps.
Add acceptance criteria only for what can be stated safely.
End with a handoff summary that separates known evidence from requested evidence.

### Expected output:

A partial triage note with an evidence gap section.

### Safe fallback:

Ask for the smallest useful missing evidence, such as the console log excerpt, network result, storage snapshot, or exact reproduction sequence.

## Example: good-path request with filing

### Request:

Investigate the task-disappears-after-reload bug using repository and Kamori evidence, prepare a supported bug ticket, and file it. Don't fix the code, and don't file without my approval.

### Expected workflow behavior:

Orient, gather read-only Kamori evidence with `kamori-debug-error`, and propose a root cause. Hand the finding to `persistence-reviewer`; continue only if it is supported. Draft the ticket with `bug-ticket-from-logs`, validate it, then prepare `mcp__rcooni__create_issue`. Let the PreToolUse hook and the human approval prompt gate the write.

### Expected output:

On approval, the filed issue's ID and audit URL. On a validation or approval failure, a stop with the reason.

### Stopping point:

Stop after the gated write (filed, denied, or rejected). Do not edit source files.

## Safe fallbacks

If the supplied logs are too small to support a ticket, say what is missing and ask for the smallest useful evidence.

If the repository context is unavailable, proceed only on the supplied evidence and mark repository-specific fields as unknown.

If the request asks for a fix, explain that this workflow produces the triage artifact first, then ask whether to proceed to the fix workflow.

If the request asks for a PR description, release note, or weekly status update, do not stretch this workflow. Use the appropriate smaller workflow instead.

If evidence conflicts, preserve both versions and explicitly mark the conflict. Do not choose one unless the evidence supports it.

## How to use this workflow

Start with supplied evidence. This may include a reproduction note, console logs, screenshots, trace snippets, storage behavior, or branch context.

Ask Claude to use this workflow by name. Provide the evidence in the same request or point to the prepared evidence file in the repository.

Expect a triage artifact, not a code fix. The output should help another person understand the failure, inspect the likely area, and decide what evidence or
checks are still needed.

Stop after the triage artifact unless the user explicitly asks either to continue into a fix workflow, or to file the ticket — in which case continue only as far as the gated `mcp__rcooni__create_issue` write (see **File the ticket**). Never edit source code as part of this workflow.

## Handoff output

The final response should include a short handoff note with:

- what is known
- what remains uncertain
- what evidence was used
- what evidence is still missing
- what the next useful action should be
