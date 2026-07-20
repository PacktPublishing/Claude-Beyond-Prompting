---
name: bug-ticket-from-logs
description: Turn pasted application logs, console errors, trace snippets, or Kamori-style log output into a structured bug ticket. Use when the user asks to create an issue, bug report, or ticket from log evidence.
---

# Bug Ticket from Logs

Use this Skill when the user provides application logs, console errors, trace snippets, stack traces, or Kamori-style log output and asks for a bug ticket, issue, defect report, or structured debugging note.

Do not use this Skill when the user asks for a full root-cause analysis, a code fix, a general explanation of a function, or an investigation that requires reading the repository unless the user separately asks for that work.

## Step 1: Identify the likely application area

Identify the likely application area from the supplied evidence. Use only information present in the logs, error text, trace, user description, or pasted context.

## Step 2: Extract the relevant evidence

Extract the relevant evidence. Preserve exact error names, messages, status codes, timestamps, trace IDs, component names, and file paths when they are present.

## Step 3: Separate observation from interpretation

Separate observed behavior from interpretation. Describe what the evidence shows before suggesting what it might mean.

## Step 4: Draft a concise bug title

Draft a concise bug title. The title should name the visible failure, not an unproven root cause.

## Step 5: Fill the bug ticket template

Read the file at `templates/bug-ticket.md` and fill it in. If the file cannot be read, fall back to the inline structure described in the Output format section below.

## Step 6: Add reproduction notes

Add reproduction notes only when the supplied evidence supports them. If the user has not supplied steps, say that reproduction steps are not yet confirmed.

## Step 7: Mark uncertainty clearly

Mark uncertainty clearly. Use words such as "possibly", "likely", or "hypothesis" when the evidence suggests a direction but does not prove it.

## Step 8: Suggest the next check

Suggest one or two next checks that a developer could perform. Keep these checks practical and tied to the evidence.

## Output format

Use the structure from `templates/bug-ticket.md`.

If the template is not available, produce the same sections directly in the response: short bug title, summary, observed behavior, expected behavior, evidence, suspected area, reproduction notes, open questions, and suggested next check.

## Kamori-shaped evidence

When the supplied evidence contains Kamori-style fields such as `service`, `level`, `received_at`, `trace_id`, or `message`, preserve those fields in the Evidence section. Treat them as evidence, not as proof of cause. Do not query Kamori or any MCP server from this Skill.

## Guardrails

Do not invent file names, root causes, severity, user impact, owners, or affected releases.

Do not remove uncertainty to make the ticket sound more complete.

Do not claim that a fix is known unless the supplied evidence proves it.

Do not turn the ticket into a code patch. If the user wants a fix, ask whether they want a separate investigation or implementation step.
