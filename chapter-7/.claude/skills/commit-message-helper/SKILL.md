---
name: commit-message-helper
description: Drafts a Git commit message from a supplied diff, change summary, or list of modified files. This skill should be used when the user asks for a commit message, commit title, or commit body based on supplied change evidence. It should not be used for changelog entries, release notes, or code explanation requests without a commit-writing intent.
---

## Use case

Use this Skill when the user has supplied a diff, change summary, or list of modified files and needs a commit message that reflects what actually changed.

The Skill identifies the change type, drafts a summary line in the correct format, and adds a body only when the reason for the change is not obvious from the summary. It does not invent modified files, issue numbers, or implementation details the user did not provide.

## Scope

This Skill performs one task: it turns supplied change evidence into a well-formed commit message.

### Always

Use Conventional Commits format: `type(scope): short imperative summary`.

Write the summary line in the imperative mood. Reflect only the changes present in the supplied evidence.

Read the commit message examples before writing and apply the format, tense, and style they define.

### Ask first

Ask before adding a body when the summary line may be sufficient on its own.

Ask before choosing a type or scope when the supplied evidence does not make it clear.

### Never

Do not invent file names, issue numbers, ticket references, or implementation details not present in the supplied evidence.

Do not write the summary in past tense.

Do not repeat the summary line in the body.

Do not turn the commit message into a changelog entry, release note, or PR description.

## Supporting knowledge

Before writing the commit message, read `references/commit-message-examples.md`.

Use that file to apply the correct format, tense, and summary style, and to avoid the patterns the examples explicitly reject.

## Matching requests

Use this Skill for requests such as:

- "Write a commit message for this diff."
- "Draft a commit title for these changes."
- "Give me a conventional commit for this change summary."
- "Can you write the commit body for this?"

## Nearby requests that do not belong here

Do not use this Skill for requests such as:

- "Write a changelog entry for this release."
- "Summarize what changed in this PR."
- "What does this function do?"
- "Write release notes for this version."

## Step 1: Identify the change type

Identify the change type from the supplied evidence. Use `feat`, `fix`, `refactor`, `test`, `docs`, or `chore`. If the type is not clear, ask before proceeding.

## Step 2: Identify the scope

Identify the affected area from the supplied evidence. Use the module, directory, or feature name. If no clear scope is present, omit it rather than invent one.

## Step 3: Draft the summary line

Draft a summary line in the imperative mood, under 72 characters. Name what changed, not what the code does in general.

## Step 4: Decide whether a body is needed

A body is needed only when the reason for the change is not obvious from the summary. If the summary is self-contained, stop here.

## Step 5: Write the body

If a body is needed, explain the reason for the change. Do not repeat the summary. Do not describe the implementation in detail unless the reviewer cannot infer it from the diff.

## Output format

```
type(scope): short imperative summary

Body paragraph when needed. One to three sentences explaining why,
not what.
```

If the scope is not clear from the supplied evidence, use `type: summary` without a scope.

## Guardrails

Do not invent file names, issue numbers, or ticket references.

Do not use past tense in the summary line.

Do not write a body that restates the summary.

Do not produce a changelog, release note, or PR description in place of a commit message.
