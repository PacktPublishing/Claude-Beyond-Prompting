---
name: code-review-checklist
description: Produces a structured code review checklist from a diff, PR description, code snippet, or pasted change. This skill should be used when the user asks for a code review, PR review, review checklist, or asks what to check before merging. It should not be used for general debugging, refactoring work, or implementation requests without a review-document intent.
---

## Use case

Use this Skill when the user has provided a diff, PR description, code snippet, or change summary and needs a structured review checklist for a reviewer, team lead, or merge approver to work from.

The Skill preserves observed facts about the change, separates correctness issues from preferences, assigns severity to findings, and suggests practical checks tied to the supplied evidence. It does not fix code, rewrite logic, assign ownership, or claim a finding is a bug without evidence.

## Scope

This Skill performs one task: it turns supplied change evidence into a structured code review checklist.

### Always

Preserve exact evidence when it is present, including function names, file paths, variable names, error patterns, and pasted code. Describe what is observed before stating what it means.

Separate correctness issues (bugs, security flaws, broken contracts) from style preferences (naming, formatting, structure). A reviewer should know which findings block merge and which are suggestions.

Use the code review checklist template and mark every assumption or open question explicitly so the reviewer can confirm before approving.

### Ask first

Ask before expanding the review scope beyond the supplied change.

Ask before assigning severity, ownership, or affected release when those details are not present in the input.

Ask before recommending an architectural change that goes beyond what the diff shows.

### Never

Do not fix or rewrite the code as part of this Skill.

Do not invent file paths, function names, bug descriptions, or severity ratings that are not supported by the supplied evidence.

Do not claim a finding is a confirmed bug when the evidence only suggests a risk.

Do not turn the checklist into a pull request comment thread or commit. If the user wants that, ask whether they want a separate step.

# Code Review Checklist

Use this Skill when the user provides a diff, PR body, code snippet, or change description and asks for a review checklist, review document, or a summary of what to check before merging.

Do not use this Skill when the user asks for a full code rewrite, a debugging investigation, an architectural design, or a refactoring plan unless the user separately asks for that work.

## Supporting knowledge

Before filling the template, read `references/review-rules.md` when the request includes a diff, code snippet, or any change that needs to be evaluated for correctness, risk, and quality.

Use that file to decide what counts as a blocking finding vs a suggestion, how to separate observation from interpretation, and what belongs in Open Questions rather than in the findings.

## Matching requests

Use this Skill for requests such as:

- "Review this PR."
- "Create a code review checklist for this diff."
- "What should I check before merging this?"
- "Give me a structured review of these changes."
- "Write up a review for this PR description."

## Step 1: Identify the type and scope of change

Identify the type of change (feature, bug fix, refactor, dependency update, config change, etc.) and the scope (files touched, systems affected) from the supplied input. Use only information present in the diff, PR description, or pasted context.

## Step 2: Extract the relevant evidence

Extract the relevant evidence. Preserve exact function names, file paths, variable names, added and removed lines, and any error patterns or security-sensitive constructs present in the input.

## Step 3: Separate correctness issues from preferences

Separate findings that affect correctness, security, or contract integrity from findings that are stylistic or structural preferences. Correctness issues block merge; preferences are suggestions. Do not present a preference as a blocker.

## Step 4: Draft a concise change summary

Draft a concise change summary for the review document. The summary should describe what the change does, not how the reviewer feels about it.

## Step 5: Fill the code review checklist template

Read the file at `templates/code-review-checklist.md` and fill it in. If the file cannot be read, fall back to the inline structure described in the Output format section below.

## Step 6: Add non-functional checks

Add non-functional checks only when the supplied change touches those areas. If the diff does not touch performance-sensitive paths, security boundaries, or accessibility, leave those rows blank or note that they are not applicable.

## Step 7: Assign severity and mark uncertainty

Assign a severity level to each finding: **Blocking** (must fix before merge), **Suggestion** (worth discussing, not required), or **Nit** (minor style point, author's discretion). Mark uncertainty clearly — use "possibly", "likely", or "needs confirmation" when the evidence suggests a risk but does not prove it.

## Step 8: Add the Definition of Mergeable checklist

Add a Definition of Mergeable checklist tailored to the change. Include only items relevant to the described work — do not copy a generic checklist unchanged.

## Output format

Use the structure from `templates/code-review-checklist.md`.

If the template is not available, produce the same sections directly in the response: change summary, change type and scope, reviewers, correctness findings (numbered, with severity), non-functional checks table, out-of-scope boundaries, definition of mergeable checklist, and open questions.

## PR description input

When the supplied input is a PR title and description without a diff, extract the stated intent as the change summary, infer the likely affected areas from the description, and note in Open Questions that a diff was not supplied. Produce the checklist based on what the description implies should be verified rather than what was observed in code.

## Guardrails

Do not invent file names, function names, bug descriptions, severity ratings, owners, or affected releases that are not supported by the supplied evidence.

Do not remove uncertainty to make the checklist look more authoritative.

Do not claim a finding is confirmed when the evidence is incomplete.

Do not turn the checklist into a code patch. If the user wants fixes written, ask whether they want a separate implementation step.
