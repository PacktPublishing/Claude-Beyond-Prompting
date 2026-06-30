# Weekly Status from Repository Activity

## Purpose

Use this workflow when a week of repository activity needs to become a structured
status update for the team, a lead, or a stakeholder audience.

## Moment-specific material

For the current ToDo app case, the week's activity may include merged PRs, open
branches, completed fixes, and work still in progress on the chapter-6 branch.

The current evidence may include a commit log, a list of merged and open PRs,
branch state, acceptance criteria from the current sprint, or freeform notes about
what the team worked on.

## Reusable method

The workflow moves from a week of supplied repository activity to a structured status
update that separates what was completed, what is in progress, and what is blocked or
deferred.

## Inputs

Use the supplied commit log, merged PR list, open PR list, branch state, or sprint
notes. Include any known constraints such as a sprint goal, a deadline, or an
intended audience.

## Steps

- First, orient to the relevant area of the repository using `repo-orientation` to
  identify what parts of the project were active this week.
- Use `pr-summary` to produce a structured description of each merged or notable open
  PR.
- Use `acceptance-criteria-builder` to identify which sprint goals or acceptance
  criteria were met and which remain open.
- Group the activity into completed work, work in progress, and blocked or deferred
  items.
- Produce a status update that answers: what was done, what is still in progress,
  and what needs attention.

## Checks

- Check that completed work is supported by merged evidence, not assumed.
- Check that in-progress work is not presented as complete.
- Check that blocked or deferred items name the reason for the block, if it is
  present in the supplied evidence.

## Decisions

- Decide which PRs or commits are significant enough to include and which belong
  only in the commit log.
- Decide whether a sprint goal was met, partially met, or not yet addressed, based
  on the supplied acceptance criteria and evidence.
- Decide whether the evidence is sufficient to produce a status update or whether
  key context is missing.

## Outputs

Produce a structured status update with a completed section, an in-progress section,
a blocked or deferred section, and a short summary of the week.

## Boundary

Do not merge PRs, close tickets, or make decisions about what to prioritise next as
part of this workflow. Do not invent ticket references, person names, or sprint goals
that are not present in the supplied input.

## Defaults and decision rules

Use this workflow when the request asks for a weekly status, a sprint summary, a
team update, or a structured view of what happened in the repository this week.

### Default assumptions:

The user has supplied the commit log, PR list, or branch state for the relevant
period. Treat the supplied evidence as the complete scope of the week unless the
user states otherwise.

The goal is to produce a status update readable by someone who was not in the daily
work. Do not assume the reader knows what was planned or why certain choices were
made.

When repository context is needed to understand what areas were active, use
`repo-orientation` first. Keep the orientation short and focused on the areas touched
this week.

When a PR needs a structured description for the status update, use `pr-summary` to
produce one.

When sprint goals or acceptance criteria are supplied, use `acceptance-criteria-builder`
to assess which criteria were met and which remain open.

If a work item's status is unclear from the evidence, mark it as requiring
confirmation rather than guessing its state.

If the request is really asking for a release note, bug triage note, or handoff
summary, do not use this workflow. Use the appropriate workflow instead.

## Example: good-path request

### Request:

Use the weekly status workflow for this week's activity on the chapter-6 branch.
I have supplied the merged PR list, the open PRs, and the sprint goals. Produce a
status update for the team lead.

### Expected workflow behavior:

First, use `repo-orientation` to identify which areas of the project were active
this week.

Then use `pr-summary` for each merged PR to produce a structured description of
what was completed.

Use `acceptance-criteria-builder` to check which sprint goals were met based on
the merged evidence.

Produce a status update with a completed section, an in-progress section, and a
blocked or deferred section.

### Expected output:

A structured weekly status update with completed work, in-progress work, and
blocked or deferred items.

### Stopping point:

Stop after the status update. Do not reassign tickets, close PRs, or make
prioritisation decisions.

## Example: variation with partial evidence

### Request:

I only have the commit log for this week. Can you produce a status update and tell
me what context is missing?

### Expected workflow behavior:

Use the workflow, but treat the commit log as the primary evidence.

Use `repo-orientation` to identify which areas the commits touched.

Use `pr-summary` to summarise individual commits where PR descriptions are not
available.

Note in the status update that PR descriptions and sprint goals were not supplied
and that the completed section is based on commit evidence only.

### Expected output:

A partial status update based on commit evidence, with gaps clearly marked.

## Safe fallbacks

If the commit log or PR list is too sparse to produce a useful status update, say
what is missing and ask for the smallest useful additional input, such as sprint
goals, PR descriptions, or open branch names.

If a work item's state cannot be determined from the supplied evidence, list it
under a separate section labelled "Status unclear" and note what would confirm it.

If the request asks for a release note, bug triage note, or handoff summary, do not
stretch this workflow. Use the appropriate workflow instead.

If the supplied evidence spans more than one week or more than one sprint, ask the
user to confirm the intended scope before producing the update.

## How to use this workflow

Start with the repository activity for the week: merged PRs, open PRs, commit log,
branch state, or sprint notes.

Ask Claude to use this workflow by name. Provide the activity evidence in the same
request or point to the prepared file in the repository.

Expect a status update, not a release note or a bug triage artifact. The output
should describe what happened this week and what still needs attention.

Stop after the status update unless the user explicitly asks to continue into a
release or handoff step.

## Handoff output

The final response should include a short handoff note with:

- what was completed this week and is reflected in the update
- what is still in progress and carried into the next period
- what evidence was used
- what evidence is still missing or unclear
- what the next useful action should be
