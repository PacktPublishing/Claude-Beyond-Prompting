---
name: bug-ticket-from-logs
description: Creates a structured bug ticket from supplied log evidence, console errors, stack traces, trace snippets, or Kamori-style rows. This skill should be used when the user asks for an issue, bug report, defect report, or ticket based on supplied error evidence. It should not be used for general debugging, root-cause analysis, or code explanation requests without a ticket-writing intent.
---

## Use case

Use this Skill when the user has provided log evidence and needs a structured bug ticket for another person to investigate.

The Skill preserves observed facts, marks uncertainty, identifies likely application areas, and suggests practical next checks. It does not fix code, query Kamori, inspect the repository, assign unsupported severity, or claim a root cause without evidence.

## Scope

This Skill performs one task: it turns supplied log evidence into a structured bug ticket.

### Always

Preserve exact evidence when it is present, including error messages, timestamps, trace IDs, service names, file paths, status codes, and stack traces.

Separate observations from hypotheses. Mark uncertainty clearly when the evidence suggests a direction but does not prove a cause.

Use the bug ticket template and suggest one or two practical next checks tied to the supplied evidence.

### Ask first

Ask before moving beyond ticket preparation into repository investigation, live log queries, root-cause analysis, severity assessment, or code repair.

Ask before assigning severity, owner, affected release, or user impact when those details are not supplied.

### Never

Do not inspect the repository as part of this Skill.

Do not query Kamori yourself as part of this Skill. When live evidence is needed, run `kamori-debug-error` first and pass its investigation in as evidence — this Skill turns that evidence into a ticket, it does not gather it.

Do not claim a root cause from incomplete evidence.

Do not modify code, create patches, stage files, or commit changes.

# Bug Ticket from Logs

Use this Skill when the user provides application logs, console errors, trace snippets, stack traces, or Kamori-style log output and asks for a bug ticket, issue, defect report, or structured debugging note.

Do not use this Skill when the user asks for a full root-cause analysis, a code fix, a general explanation of a function, or an investigation that requires reading the repository unless the user separately asks for that work.

## Supporting knowledge

Before filling the ticket, read `references/evidence-rules.md` when the
request includes logs, trace snippets, stack traces, browser console output,
or Kamori-style fields.

Use that file to decide what counts as evidence, what counts as interpretation,
and what should remain an open question

## Matching requests

Use this Skill for requests such as:

- “Turn these logs into a bug ticket."
- “Create a GitHub issue from this console error and trace ID."
- “Draft a defect report from these Kamori-style rows."
- “Write a bug report from this stack trace and user-visible behavior."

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

If the template is not available, produce the same sections directly in the response: short bug title, summary, observed behavior, expected behavior, evidence, suspected area, reproduction notes, open questions, and suggested
next check.

## Kamori-shaped evidence

When the supplied evidence contains Kamori-style fields such as `service`,
`level`, `received_at`, `trace_id`, or `message`, preserve those fields in
the Evidence section. Treat them as evidence, not as proof of cause. This Skill does not query Kamori itself; when the fields come from a live `kamori-debug-error` investigation, preserve its exact rows, `trace_id`, and `received_at` values verbatim.

## Guardrails

Do not invent file names, root causes, severity, user impact, owners, or affected releases.

Do not remove uncertainty to make the ticket sound more complete.

Do not claim that a fix is known unless the supplied evidence proves it.

Do not turn the ticket into a code patch. If the user wants a fix, ask whether they want a separate investigation or implementation step.
