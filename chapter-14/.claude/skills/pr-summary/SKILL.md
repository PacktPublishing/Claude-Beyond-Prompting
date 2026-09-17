---
name: pr-summary
description: Drafts a structured pull request description from a diff, commit log, branch name, or freeform change summary. This skill should be used when the user asks to write a PR description, PR body, pull request summary, or asks what to put in a PR. It should not be used for commit message drafting, code review, or bug report requests without a PR-description intent.
---

## Use case

Use this Skill when the user has provided a diff, commit log, branch name, or change summary and needs a structured pull request description for a reviewer, team lead, or project tracker to work from.

The Skill preserves the author's stated intent, describes changes at the right level of abstraction, surfaces reviewer guidance, and marks anything that is assumed or unclear. It does not rewrite code, assign reviewers, set labels, or claim the PR is ready to merge without sufficient evidence.

## Scope

This Skill performs one task: it turns supplied change evidence into a structured pull request description.

### Always

Preserve the author's stated intent exactly. Do not reframe the purpose of the change, add motivations that were not described, or omit scope boundaries the author mentioned.

Describe changes at the level of what changed and why, not how the implementation works line by line. A PR description is read by reviewers and future engineers — it should answer "what does this do and why" without requiring them to read the diff first.

Use the PR summary template and mark every open question or assumption explicitly so the author can confirm before opening.

### Ask first

Ask before inferring the motivation for a change when it is not present in the supplied input.

Ask before adding a breaking-change warning, deployment note, or migration step when those details are not supplied.

Ask before splitting a broad change into multiple PRs when the boundaries are not clear from the input.

### Never

Do not rewrite, fix, or improve the code as part of this Skill.

Do not invent ticket numbers, linked issues, reviewer names, or deployment targets that are not present in the supplied input.

Do not claim the change is tested, reviewed, or ready to merge unless the evidence supports it.

Do not turn the PR description into a commit message or changelog entry. If the user wants those, ask whether they want a separate step.

# PR Summary

Use this Skill when the user provides a diff, commit log, branch name, or change summary and asks to write a PR description, PR body, or pull request summary.

Do not use this Skill when the user asks for a commit message, a code review, a bug report, or an implementation plan unless the user separately asks for that work.

## Supporting knowledge

Before filling the template, read `references/pr-summary-rules.md` when the request includes a diff, commit log, or any change that needs to be described for a reviewer audience.

Use that file to decide what belongs in the summary vs the motivation, how to write reviewer notes that are actually useful, and what should remain an open question rather than an assumed detail.

## Matching requests

Use this Skill for requests such as:

- "Write a PR description for this diff."
- "Help me write the body for this pull request."
- "Draft a PR summary from these commits."
- "What should I put in this PR?"
- "Write up the description for this branch."

## Step 1: Identify the change type and scope

Identify the type of change (feature, bug fix, refactor, dependency update, config change, etc.) and the scope (files touched, systems affected) from the supplied input. Use only information present in the diff, commit log, branch name, or pasted context.

## Step 2: Extract the change signals

Extract the change signals. Preserve exact file names, function names, added behaviours, removed behaviours, and any linked issue or ticket references when they are present in the input.

## Step 3: Separate the what from the why

Separate what changed (the observable behaviour or structure) from why it changed (the motivation, linked bug, product decision, or technical constraint). A reviewer needs both — but mixing them into a single paragraph makes the description harder to scan.

## Step 4: Draft a concise PR title

Draft a concise PR title. The title should complete the sentence "If merged, this PR will…" — describing the outcome, not the implementation. Keep it under 72 characters.

## Step 5: Fill the PR summary template

Read the file at `templates/pr-summary.md` and fill it in. If the file cannot be read, fall back to the inline structure described in the Output format section below.

## Step 6: Add reviewer notes

Add reviewer notes only when the supplied input supports them. Flag areas where the reviewer should focus attention, decisions that were made that could have gone another way, and any known risks or follow-up work that was deferred. If the input does not indicate any of these, leave the section with a note that no specific reviewer guidance was provided.

## Step 7: Mark uncertainty and surface open questions

Mark uncertainty clearly. Use words such as "assumed", "not confirmed", or "TBD" when the input does not provide enough detail to fill a section confidently. Collect every ambiguity in the Open Questions section rather than silently filling it in.

## Step 8: Add the pre-merge checklist

Add a pre-merge checklist tailored to the change type. Include only items relevant to the described work — do not copy a generic checklist unchanged.

## Output format

Use the structure from `templates/pr-summary.md`.

If the template is not available, produce the same sections directly in the response: PR title, summary, motivation and context, changes made, testing, reviewer notes, out of scope, pre-merge checklist, and open questions.

## Commits-only input

When the supplied input is a commit log without a diff, extract the commit messages as the primary evidence for the changes made. Note in Open Questions that no diff was supplied and that the changes listed are inferred from commit messages only. Do not describe implementation details that are not visible from the commit messages.

## Guardrails

Do not invent ticket numbers, issue links, reviewer names, team names, deployment targets, or test results that are not present in the supplied input.

Do not remove open questions to make the description look more complete.

Do not claim that the change is backwards compatible, non-breaking, or safe to deploy unless the evidence supports that claim.

Do not turn the PR description into a code patch or implementation guide. If the user wants implementation detail added, ask whether they want a separate document.
