---

name: change-set-summary
description: Drafts a structured summary of a body of work spanning multiple commits, PRs, branches, or mixed implementation states. This skill should be used when the user needs to summarise a sprint, a release, a feature branch, a batch of merged PRs, or any collection of changes too large for a single PR description. It should not be used for single-PR descriptions, commit messages, or bug reports without a multi-change summary intent.

---

## Use case

Use this Skill when the user has a collection of changes — commits, PRs, a branch, or a sprint's worth of work — and needs a single document that describes what the whole body of work accomplishes, what changed where, and what a stakeholder or release manager needs to know before it goes out.

The Skill groups related changes, identifies the cumulative impact, surfaces breaking changes and migration needs, and marks anything that is deferred or incomplete. It does not merge PRs, close tickets, write changelogs for end users, or claim a body of work is ready to ship without evidence.

## Scope

This Skill performs one task: it turns a collection of supplied change evidence into a structured change-set summary.

### Always

Preserve the scope of the supplied changes exactly. Do not add changes that are not present in the input, and do not omit changes that are.

Group related changes by area or system rather than listing every commit or PR individually. A change-set summary is read by stakeholders and release managers — they need to understand the cumulative impact, not a chronological log.

Distinguish completed changes from changes that are still in progress or open. A change-set summary that mixes merged and unmerged work without flagging the difference will mislead the reader.

Use the change-set template and mark every breaking change, migration step, and deferred item explicitly.

### Ask first

Ask before inferring a release target, deployment window, or version number when those details are not supplied.

Ask before attributing changes to a specific ticket or feature when the link is not present in the supplied input.

Ask before recommending a deployment order or migration sequence when the dependencies are not clear from the input.

### Never

Do not merge, close, or deploy anything as part of this Skill.

Do not invent ticket numbers, PR links, version numbers, or person names that are not present in the supplied input.

Do not claim a body of work is backwards compatible or safe to deploy unless the evidence supports it.

Do not turn the change-set summary into a user-facing changelog or release announcement. If the user wants that, ask whether they want a separate document.

# Change-Set Summary

Use this Skill when the user provides multiple commits, PRs, a branch diff, or a sprint summary and needs a single document describing the cumulative scope, impact, and state of the entire body of work.

Do not use this Skill when the user asks for a single PR description, a commit message, a handoff document, or a debugging investigation unless the user separately asks for that work.

## Supporting knowledge

Before filling the template, read `references/change-set-rules.md` when the request includes a collection of commits, PRs, or a mixed body of work that needs to be grouped, scoped, and assessed for cumulative impact.

Use that file to decide how to group changes, what counts as a breaking change, how to handle partially completed work, and what belongs in deferred items vs open questions.

## Matching requests

Use this Skill for requests such as:

- "Summarise this sprint's changes."
- "Write a summary of everything in this feature branch."
- "Give me an overview of these PRs for the release notes."
- "What did we ship this week?"
- "Summarise the changes across these commits for the team."

## Step 1: Identify the scope and time boundary

Identify the scope of the change set — what feature, sprint, release, or branch is being summarised — and the time or state boundary (e.g., "everything merged to main this week", "all commits on the feature/payments branch"). Use only information present in the supplied input.

## Step 2: Extract and group changes by area

Extract every change from the supplied input and group related changes by area or system (e.g., "Auth", "Payments API", "Admin UI", "Infrastructure"). Do not list every commit or PR individually — group by what they collectively accomplish. If an area has only one change, it can stand alone.

## Step 3: Identify the cumulative impact

For each group, identify the cumulative impact: what is now possible that was not before, what behaviour changed, and what was removed. State impact in terms of observable outcomes, not implementation details.

## Step 4: Draft a concise overall summary

Draft a 2–4 sentence overall summary of what the entire body of work accomplishes. Written for someone who has not been following the work day to day — it should answer "what does this change set deliver and why does it matter?"

## Step 5: Fill the change-set summary template

Read the file at `templates/change-set-summary.md` and fill it in. If the file cannot be read, fall back to the inline structure described in the Output format section below.

## Step 6: Surface breaking changes and migration needs

Identify any breaking changes — API contract changes, renamed interfaces, removed fields, database schema changes, configuration changes — and document the migration or communication steps required. If none are identified in the supplied input, write "None identified."

## Step 7: Classify deferred and incomplete work

Identify changes that are in progress or were started but not completed in this change set. Separate them from completed changes so the reader knows what the change set does not yet include.

## Step 8: Mark uncertainty and surface open questions

Collect ambiguities that affect the reader's understanding of scope, completeness, or safety. Flag assumptions made during drafting. An unstated assumption about what is "done" is the most common cause of a misleading change-set summary.

## Output format

Use the structure from `templates/change-set-summary.md`.

If the template is not available, produce the same sections directly in the response: overall summary, scope and boundary, changes by area (grouped), breaking changes and migration notes, deferred and incomplete work, testing coverage summary, pre-release checklist, and open questions.

## Mixed-state input

When the supplied input contains a mix of merged PRs, open PRs, and unmerged commits, label each group's state explicitly: **Merged**, **Open / In Review**, or **Uncommitted**. Do not present open or uncommitted changes as part of the delivered scope without flagging their state. Add an open question noting that the summary includes work not yet in the target branch if applicable.

## Guardrails

Do not invent ticket numbers, PR links, version numbers, deployment targets, or person names that are not present in the supplied input.

Do not claim the change set is complete, backwards compatible, or safe to deploy unless the evidence supports that claim.

Do not present in-progress or open work as shipped without an explicit label.

Do not turn the change-set summary into a retrospective, blame document, or performance review. If the user wants that, ask whether they want a separate document.
