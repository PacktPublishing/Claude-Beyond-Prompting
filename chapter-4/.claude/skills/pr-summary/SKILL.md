---

name: pr-summary  
 description: Draft a structured pull request description from a supplied diff, branch, or commit list. Use when the user asks for a PR description, pull request body, or review-ready  
 summary of a completed change.

---

# PR Summary

Use this Skill when the user provides a completed branch, diff, or set of commits and asks for a pull request description.

Describe what changed and why. Identify the area of the codebase affected. Note anything a reviewer should inspect closely. Do not approve the change, assign reviewers, or invent context the user did not supply.

Prefer this shape:

```text
## What changed
[One short paragraph.]

## Why
[The reason for the change, if supplied.]

## What to review
[The parts a reviewer should look at closely.]
```
