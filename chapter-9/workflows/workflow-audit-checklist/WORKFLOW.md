# Workflow Audit Checklist

## Purpose

Use this workflow when an existing workflow package needs to be reviewed for
completeness, consistency, and fitness for use.

## Moment-specific material

For the current ToDo app case, the workflow packages under review are the ones in
this workflows directory. The audit checks whether each package has the required
supporting files and whether the content is internally consistent.

## Reusable method

The workflow moves from supplied workflow files to a structured audit checklist
that identifies gaps, inconsistencies, and items that require attention.

## Inputs

Supply the workflow files to be audited: `WORKFLOW.md`, `README.md`, tests/,
maintenance/, and review/ files, or whichever subset is available.

## Steps

- Check whether the required files are present: `WORKFLOW.md`, `README.md`,
  `tests/trigger-cases.md`, `tests/fixtures.md`, `tests/expected-output.md`,
  `tests/core-case.md`, maintenance files, and review files.
- Check whether the content is internally consistent: does the README list the
  correct skills? Do the tests reference the correct expected outputs? Does the
  scope-note match the WORKFLOW.md boundary?
- Check whether the human approval boundaries are complete and accurate.
- Produce a checklist of gaps and inconsistencies.

## Checks

- Check that every required file is present or explicitly accounted for.
- Check that skill names, input descriptions, and output descriptions are
  consistent across files.
- Check that the boundary and scope-note do not contradict each other.

## Decisions

- Decide whether a missing file is a gap that needs filling or an intentional
  omission.
- Decide whether an inconsistency is a content error or a versioning issue.

## Outputs

Produce a structured audit checklist with: present files, missing files, content
inconsistencies, and a prioritised list of recommended actions.

## Boundary

Do not fix the workflow files as part of this audit. The audit produces a checklist
for a human to act on, not an automatic repair.

## Safe fallbacks

If only a subset of files is available, audit what is supplied and note which files
could not be checked.

## How to use this workflow

Supply the workflow files to be audited. Ask Claude to use this workflow by name.

Expect an audit checklist, not a repaired workflow. The output identifies what needs
attention; the repair is a separate step.
