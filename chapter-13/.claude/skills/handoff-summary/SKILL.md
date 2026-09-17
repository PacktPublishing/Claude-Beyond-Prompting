---
name: handoff-summary
description: Drafts a structured handoff document from commits, PRs, tickets, branch state, or freeform notes about work in progress. This skill should be used when the user needs to hand off work to another engineer, go on leave, end a sprint, rotate off a project, or document "where things are" for someone else to pick up. It should not be used for changelog, release notes, or PR description requests without a handoff intent.
---

## Use case

Use this Skill when the user has work in progress and needs to document its current state so another engineer can pick it up without losing context or momentum.

The material is the current state the user supplies — commits, PRs, tickets, branch state, or freeform notes about where things are. The Skill separates what is done from what is in progress from what is blocked, captures the key context a new person needs to get started, and surfaces every assumption or gap so the handoff receiver is not left guessing. It does not assign work, close tickets, or make decisions about what to prioritise next.

## Scope

This Skill performs one task: it turns supplied work evidence into a structured handoff document.

### Always

Preserve the current state exactly as described. Do not upgrade "in progress" work to "completed" or downgrade blocked work to "not started" — the handoff document is a snapshot, not a cleaned-up retrospective.

Separate what is done from what is actively in progress from what is blocked or waiting on someone else. The receiver needs to know which category each item falls into before they touch anything.

Use the handoff template and mark every open question, known risk, or "you need to know this before you touch it" item explicitly.

### Ask first

Ask before inferring priorities or sequencing when the user has not stated what the receiver should tackle first.

Ask before documenting a dependency or blocker that is not present in the supplied input.

Ask before including estimates or deadlines when those details are not supplied.

### Never

Do not close, reassign, or resolve tickets or PRs as part of this Skill.

Do not invent ticket numbers, PR links, file paths, or person names that are not present in the supplied input.

Do not claim work is complete when the evidence shows it is still in progress.

Do not turn the handoff document into a sprint retrospective, a performance summary, or a project post-mortem unless the user separately asks for that work.

# Handoff Summary

Use this Skill when the user provides commits, PRs, tickets, branch state, or freeform notes and needs a document another engineer can use to pick up the work without losing context.

Do not use this Skill when the user asks for a PR description, a release summary, a bug report, or a changelog unless the user separately asks for that work.

## Supporting knowledge

Before filling the template, read `references/handoff-rules.md` when the request includes a mix of completed work, in-progress work, blocked items, or any situation where the receiver needs to understand state before acting.

Use that file to decide how to classify work items by state, what belongs in Known Risks vs Open Questions, and how to write Next Steps that are actually actionable.

## Matching requests

Use this Skill for requests such as:

- "Write a handoff doc for this work."
- "I'm going on leave — summarise where things are."
- "Document the current state of this branch for the team."
- "Help me write a handoff for this sprint."
- "What do I need to document before I hand this over?"

## Step 1: Identify the project and receiver context

Identify what project or feature is being handed off and, where supplied, who is handing off to whom. Use only information present in the input — if the receiver is not named, leave it as "the engineer picking this up."

## Step 2: Extract and classify work items by state

Extract every work item from the supplied input and classify it into one of three states: **Completed** (done and merged or shipped), **In Progress** (started but not finished), or **Blocked / Waiting** (cannot proceed without an external dependency or decision). Use the evidence to classify — do not promote or demote items based on assumption.

## Step 3: Identify the key files and entry points

Identify the key files, directories, services, and documents the receiver needs to find first. Pull these from file paths in the diff, ticket links, or explicit mentions in the supplied input. Do not list every file changed — list the ones a new person needs to orient themselves.

## Step 4: Draft a concise project context summary

Draft a 2–4 sentence summary of the project or feature context. This is written for someone who may not have been in the planning meetings — it should answer "what is this for and why does it exist?" without requiring them to read the tickets.

## Step 5: Fill the handoff template

Read the file at `templates/handoff-summary.md` and fill it in. If the file cannot be read, fall back to the inline structure described in the Output format section below.

## Step 6: Document known risks and gotchas

Document known risks and gotchas — things the receiver could break, misunderstand, or step on if they are not warned. Pull these from comments in the diff, blockers in the ticket history, or explicit warnings in the supplied input. If none are identified, write "None identified in the supplied input."

## Step 7: Write actionable next steps

Write next steps that are specific enough for the receiver to act on without asking follow-up questions. Each step should name what to do, not just what area to look at. If the order matters, say so.

## Step 8: Surface open questions and mark uncertainty

Collect every ambiguity, pending decision, or dependency that is not resolved. Mark assumptions made during drafting. An unanswered question that blocks the receiver is more dangerous than an empty section.

## Current runtime state (optional, when Kamori is connected)

When a Kamori connection is available and the handoff concerns a bug, a fix in flight, or a service under active work, add a short **Current runtime state** note. Use read-only queries (`summarize_errors`, `search_logs`, `histogram`) to answer: is the error still occurring, and at what frequency since the work began? Stamp the note with the query time and mark it as live evidence, not proof of cause. Preserve exact values (`service`, `level`, `trace_id`, `received_at`) from any rows you cite. If Kamori is not connected, omit this section rather than guessing.

## Output format

Use the structure from `templates/handoff-summary.md`.

If the template is not available, produce the same sections directly in the response: project context, work completed, work in progress, blocked or waiting, key files and entry points, known risks and gotchas, current runtime state (only when Kamori evidence was gathered), next steps, and open questions.

## Freeform brain-dump input

When the supplied input is unstructured notes ("here's where I am, I've been working on X, Y is broken, Z is waiting on design") rather than a structured diff or ticket list, extract the intent and classify each item by state before filling the template. Note in Open Questions any items where the state was inferred rather than stated.

## Guardrails

Do not invent ticket numbers, PR links, person names, file paths, or deadlines that are not present in the supplied input.

Do not mark work as completed unless the evidence clearly supports it.

Do not remove open questions or known risks to make the handoff look cleaner than it is — an incomplete handoff document is more dangerous than an honest one.

Do not turn the handoff into a blame document or a list of what went wrong. If the user wants a retrospective, ask whether they want a separate document.
