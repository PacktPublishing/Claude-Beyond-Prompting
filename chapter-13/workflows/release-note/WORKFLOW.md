# Release Note from Merged Changes

## Purpose

Use this workflow when a set of merged PRs or commits needs to become a structured
release note for a reviewer, release manager, or stakeholder audience.

## Moment-specific material

For the current ToDo app case, the merged changes may include the persistence fix,
related refactors, and any supporting changes merged to main on the chapter-6 branch.

The current evidence may include a commit log, merged PR titles and descriptions,
branch diffs, or a manually assembled list of changes.

## Reusable method

The workflow moves from supplied change evidence to a structured release note that
describes what shipped, what changed, and what a reader needs to know before the
release goes out.

## Inputs

Use the supplied commit log, merged PR list, branch diff, or change summary. Include
any known constraints such as a version number, release target, or audience.

## Steps

- First, summarise each PR or commit using `pr-summary` to produce a structured
  description of what changed and why.
- Then group related changes by area or theme.
- Use `commit-message-helper` to fill in any gaps where a commit message is missing
  or too vague to summarise clearly.
- Produce a release note that describes the cumulative impact of the merged changes.
- When the release contains a bugfix and a Kamori connection is available, verify its impact: compare the error's frequency before versus after the merge window (`histogram` / `summarize_errors`, read-only). State "observed: error X no longer appears after \<time\>" only when the logs show it; otherwise mark the impact as unverified. Never claim a fix worked from the diff alone.
- Validate the generated release note against the output contract before it moves forward (see **Validate the generated release note** below).
- Mark anything deferred, incomplete, or requiring follow-up before the next release.

## Validate the generated release note

Run:

$ node workflows/release-note/check-required-release-note-fields.ts artifacts/generated/pr-summary.md

If validation passes:

- Continue to human review.

If validation fails:

- Read the validation output.
- Revise the release note once using only supplied evidence.
- Don’t invent missing changes.
- Write `Not provided` where the evidence doesn’t support an answer.
- Run validation once more.

If validation still fails:

- Stop and ask the human for the missing information.

## Checks

- Check that every merged change is represented and none are invented.
- Check that the note describes impact for the reader, not implementation detail for
  the author.
- Check that deferred or incomplete items are clearly separated from shipped changes.

## Decisions

- Decide whether a change is significant enough to appear in the release note or
  belongs only in the commit log.
- Decide whether a breaking change or migration step needs a dedicated section.
- Decide whether the evidence is sufficient to describe the release or whether key
  changes are missing from the supplied input.

## Outputs

Produce a structured release note with a summary, a grouped list of changes, and a
section for deferred or incomplete items.

## Boundary

Do not merge PRs, close tickets, deploy, or publish the release note as part of this
workflow. Read-only Kamori queries are allowed solely to verify a bugfix's impact; do
not write to Kamori. Do not invent version numbers, ticket references, or person names
that are not present in the supplied input, and do not claim a fix is verified unless
the logs show it.

## Defaults and decision rules

Use this workflow when the request asks for a release note, release summary, or
structured description of what shipped in a set of merged changes.

### Default assumptions:

The user has supplied the merged PR list, commit log, or branch diff. Treat these as
the complete scope of the release unless the user states otherwise.

The goal is to produce a release note readable by someone who was not involved in the
changes. Do not assume the reader knows the implementation context.

When a PR or commit is supplied, use `pr-summary` to produce a structured description
of that change before grouping it with others.

When a commit message is missing or too terse to summarise, use `commit-message-helper`
to produce a clearer summary from the diff or change description.

When changes can be grouped by area, group them. A release note organised by area is
easier to scan than a chronological list of every commit.

If a change is ambiguous or its scope is unclear, mark it as requiring confirmation
rather than inventing an interpretation.

If the request is really asking for a bug triage note, handoff summary, or weekly
status update, do not use this workflow. Use the appropriate workflow instead.

## Example: good-path request

### Request:

Use the release note workflow for this week's merged PRs on the chapter-6 branch.
I have supplied the PR list and the commit log. Produce a release note for the
release manager.

### Expected workflow behavior:

First, use `pr-summary` for each merged PR to produce a structured description of
what changed and why.

Then group the summaries by area: persistence, UI, and infrastructure.

Use `commit-message-helper` for any commit that lacks a clear description.

Produce a release note with a short overall summary, the grouped changes, and a
section noting anything deferred or not yet merged.

### Expected output:

A structured release note with an overall summary, changes grouped by area, and a
deferred items section.

### Stopping point:

Stop after the release note. Do not merge, deploy, or publish anything.

## Example: variation with incomplete input

### Request:

I only have the commit log, not the PR descriptions. Can you produce a release note
and flag what is missing?

### Expected workflow behavior:

Use the workflow, but treat the commit log as the primary evidence.

Use `commit-message-helper` to clarify any terse commit messages.

Note in the release note that PR descriptions were not supplied and that the summaries
are based on commit messages only.

Mark any changes where the scope or motivation is unclear.

### Expected output:

A partial release note based on commit messages, with gaps clearly marked.

## Safe fallbacks

If the commit log is too sparse to produce a useful summary, say what is missing and
ask for the smallest useful additional input, such as PR titles, descriptions, or a
branch diff.

If a change cannot be attributed to a feature or area, list it under a general
section and note that classification was not possible from the supplied input.

If the request asks for a bug triage note, handoff summary, or weekly status update,
do not stretch this workflow. Use the appropriate workflow instead.

If the supplied changes include open or unmerged PRs, separate them from merged
changes and label them clearly.

## How to use this workflow

Start with a merged PR list, commit log, or branch diff covering the changes you
want to release.

Ask Claude to use this workflow by name. Provide the change evidence in the same
request or point to the prepared file in the repository.

Expect a release note, not a deployment plan or a list of every commit. The output
should describe what shipped and why it matters to someone reading it for the first
time.

Stop after the release note unless the user explicitly asks to continue into a
deployment or communication step.

## Handoff output

The final response should include a short handoff note with:

- what changes are included in the release note
- what changes were excluded and why
- what evidence was used
- what evidence is still missing or unclear
- what the next useful action should be
