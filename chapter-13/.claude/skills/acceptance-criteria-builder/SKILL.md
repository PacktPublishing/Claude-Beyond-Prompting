---
name: acceptance-criteria-builder
description: Drafts structured acceptance criteria from a feature description, user story, Jira/Linear ticket, design brief, or freeform requirement. This skill should be used when the user asks for acceptance criteria, ACs, definition of done, testable conditions, or asks to turn a requirement into something QA can verify. It should not be used for general spec writing, root-cause analysis, or implementation planning requests without a ticket-writing intent.
---

## Use case

Use this Skill when the user has provided a feature description, user story, or requirement and needs structured acceptance criteria for a developer, QA engineer, or product reviewer to work from.

The Skill preserves the user's stated intent, marks uncertainty, identifies actors and scope boundaries, and produces criteria that are independently testable. It does not write implementation code, design system architecture, assign story points, or claim a complete spec without sufficient input.

## Scope

This Skill performs one task: it turns supplied requirements into structured, testable acceptance criteria.

### Always

Preserve the user's stated intent exactly. Do not silently change scope, rename features, or add functionality that was not described.

Separate happy-path scenarios from edge cases. Keep each criterion independently testable — a QA engineer should be able to execute it without reading any other criterion.

Use the acceptance criteria template and mark every open question or assumption explicitly so the team can confirm or correct them.

### Ask first

Ask before expanding scope beyond what the user described.

Ask before assigning non-functional requirements (performance targets, browser support, accessibility level) when those details are not supplied.

Ask before splitting a broad request into multiple tickets when the boundaries are not clear from the input.

### Never

Do not write implementation code, suggest database schemas, or define system architecture as part of this Skill.

Do not invent actors, constraints, severity, or user impact that are not present in the supplied input.

Do not claim a criterion is complete when the expected outcome is ambiguous.

Do not convert the AC document into a code patch or test file unless the user separately asks for that work.

# Acceptance Criteria Builder

Use this Skill when the user provides a feature description, user story, ticket body, design brief, or freeform requirement and asks for acceptance criteria, ACs, a definition of done, or testable conditions.

Do not use this Skill when the user asks for a full technical spec, an architectural design, a code implementation, or a debugging investigation unless the user separately asks for that work.

## Supporting knowledge

Before filling the template, read `references/ac-rules.md` when the request includes a user story, freeform description, or any requirement that needs to be broken into testable conditions.

Use that file to decide what counts as a well-formed criterion, how to separate happy path from edge cases, and what should remain an open question.

## Matching requests

Use this Skill for requests such as:

- "Write acceptance criteria for this feature."
- "Turn this user story into ACs."
- "What does done look like for this ticket?"
- "Create a definition of done from this description."
- "Draft testable conditions from this requirement."

## Step 1: Identify the feature and actor

Identify the feature being described and the primary actor(s) from the supplied input. Use only information present in the description, story, ticket, or pasted context.

## Step 2: Extract the requirement signals

Extract the requirement signals. Preserve exact phrases, named states, error conditions, data constraints, and user-visible outcomes when they are present in the input.

## Step 3: Separate the happy path from edge cases

Separate the expected success path from boundary conditions, error states, empty states, and permission constraints. The happy path covers the user's primary intent; edge cases cover everything that can go wrong or deviate.

## Step 4: Draft a concise feature title

Draft a concise feature title for the AC document. The title should name the capability being delivered, not an implementation detail.

## Step 5: Fill the acceptance criteria template

Read the file at `templates/acceptance-criteria.md` and fill it in. If the file cannot be read, fall back to the inline structure described in the Output format section below.

## Step 6: Add non-functional requirements

Add non-functional requirements only when the supplied input supports them. If the user has not supplied performance targets, browser support, accessibility level, or security constraints, leave those rows blank or note that they are not yet defined.

## Step 7: Mark uncertainty and surface open questions

Mark uncertainty clearly. Use words such as "assumed", "not confirmed", or "TBD" when the input does not provide enough detail to write a complete criterion. Collect every ambiguity in the Open Questions section rather than silently filling it in.

## Step 8: Add the Definition of Done checklist

Add a Definition of Done checklist tailored to the feature. Include only items that are relevant to the described work — do not copy-paste a generic checklist.

## Output format

Use the structure from `templates/acceptance-criteria.md`.

If the template is not available, produce the same sections directly in the response: feature title, summary, actors, happy-path criteria (Given/When/Then, numbered AC-1…), edge cases and constraints (continuing the AC numbering), out-of-scope boundaries, non-functional requirements table, definition of done checklist, and open questions.

## Log-verifiable criteria (optional, Kamori-connected projects)

When a criterion maps to a signal that the application already logs, phrase it so it can be checked against the log store as well as the UI. For the ToDo app, a persistence criterion can be stated against Kamori fields — for example, "after reload, `storage_read` reports `item_count` > 0 and `mapped_text_missing` == 0 for the same `trace_id`." Only do this for signals that are actually emitted; do not invent field names. This makes the criterion verifiable from evidence, not just by manual inspection. Adding the criterion does not mean this Skill queries Kamori — verification happens later, with `kamori-debug-error`.

## User story input

When the supplied input is in user story format ("As a [role], I want [goal], so that [reason]"), extract the role as the primary actor, the goal as the feature intent, and the reason as context for writing the "Then" clauses. Do not treat the user story itself as an acceptance criterion.

## Guardrails

Do not invent actors, system names, data fields, business rules, or non-functional constraints that are not present in the supplied input.

Do not remove open questions to make the document look more complete.

Do not claim that criteria are exhaustive unless the input was detailed enough to support that claim.

Do not turn the AC document into a test script or code file. If the user wants tests generated from the criteria, ask whether they want a separate implementation step.
