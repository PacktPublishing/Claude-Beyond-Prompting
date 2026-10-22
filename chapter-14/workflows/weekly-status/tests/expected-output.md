# Expected Output: weekly-status

The workflow output is evaluated as pass or fail against the following rules.

## Must include

- A completed section supported by merged evidence.
- An in-progress section for work that has not yet merged.
- A blocked or deferred section, even if it is empty.
- A short summary of the week.
- A handoff note describing what evidence was used, what is still in progress, and
  what evidence is still missing.
- Clear labelling when sprint goals or PR descriptions were not supplied and the
  update is based on commit evidence only.

## Must not include

- Completed work that is not supported by merged evidence.
- In-progress work presented as complete.
- Ticket references, person names, or sprint goals not present in the supplied input.
- Prioritisation decisions or recommendations about what to work on next.
- A deployment plan or release note.
- Root-cause analysis or bug investigation content.

## Uncertainty handling

If a work item's state cannot be determined from the supplied evidence, the output
must list it under a "Status unclear" section and note what would confirm its state.
The output must not guess whether work is complete or in progress.

## Sprint goal assessment

If sprint goals or acceptance criteria were supplied, the output must use
`acceptance-criteria-builder` to assess which criteria were met and which remain open.
Each goal must be marked as met, partially met, or not yet addressed.
