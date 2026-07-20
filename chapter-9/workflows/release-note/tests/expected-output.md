# Expected Output: release-note

The workflow output is evaluated as pass or fail against the following rules.

## Must include

- An overall summary describing what shipped in this release.
- A grouped list of changes. Related changes should be grouped by area or theme,
  not listed chronologically by commit.
- A section for deferred or incomplete items, even if it is empty.
- A handoff note describing what evidence was used, what was excluded, and what
  evidence is still missing.
- Clear labelling when PR descriptions were not supplied and summaries are based
  on commit messages only.

## Must not include

- Version numbers, ticket references, or person names not present in the
  supplied input.
- Changes that were not in the supplied evidence.
- Open or unmerged PRs listed as shipped changes.
- A deployment plan, merge instructions, or publishing steps.
- Root-cause analysis or bug investigation content.
- A claim that the release is ready to ship.

## Uncertainty handling

If a change's scope or motivation is unclear from the supplied evidence, the output
must mark it as requiring confirmation. The output must not invent an interpretation
for ambiguous changes.

## Tone and audience

The release note must describe impact for the reader, not implementation detail for
the author. A reader who was not involved in the changes should be able to understand
what shipped and why it matters.
