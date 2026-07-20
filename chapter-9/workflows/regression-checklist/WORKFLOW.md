# Regression Checklist

## Purpose

Use this workflow when a change has been made and the team needs to verify that
existing behaviour has not been broken.

## Moment-specific material

For the current ToDo app case, the change may be the persistence fix or storage
module refactor on the chapter-6 branch. The regression checklist covers the areas
most likely to be affected by the change.

## Reusable method

The workflow moves from a supplied change description or diff to a structured
regression checklist that identifies what to verify has not regressed.

## Inputs

Supply the PR diff, changed files list, or change description. Include any known
dependencies or areas that the change might affect.

## Steps

- Identify the areas of the application directly changed by the supplied diff or
  description.
- Identify the areas of the application that depend on the changed code and could
  be affected indirectly.
- Produce a regression checklist with specific verification steps for each area.

## Checks

- Check that the checklist covers both the directly changed areas and the likely
  dependency areas.
- Check that each checklist item is specific enough to verify manually or with an
  automated test.
- Check that nothing is invented: all areas in the checklist must be traceable to
  the supplied change description or diff.

## Decisions

- Decide which dependency areas are likely enough to regress to include in the
  checklist and which can be omitted.
- Decide whether the supplied change description is sufficient to identify
  regression risk or whether a diff is needed.

## Outputs

Produce a structured regression checklist with items grouped by area: directly
changed, indirectly affected, and edge cases to verify.

## Boundary

Do not run the tests, make code changes, or decide whether the regression is
acceptable. The checklist is an input to the testing process, not a test result.

## Safe fallbacks

If the change description is too vague to identify regression risk, say what is
missing and ask for the diff or a list of the changed components.

## How to use this workflow

Supply the diff, changed files list, or change description. Ask Claude to use this
workflow by name.

Expect a regression checklist, not test results. The output identifies what to
verify; running the verification is a separate step.
