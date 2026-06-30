---
name: commit-message-helper
description: Draft clear Git commit messages from a supplied diff, change summary, or list of modified files. Use when the user asks for a commit message, commit title, or commit body.
---

# Commit Message Helper

Use this Skill when the user provides code changes, a diff, or a short description of completed work and asks for a commit message.

Write a concise commit title in conventional style when the change type is clear. Add a short body only when the change needs explanation. Do not invent modified files, issue numbers, or implementation details that the user did not provide.

Prefer this shape:

```text
type(scope): short imperative summary

Brief explanation when useful.
```
