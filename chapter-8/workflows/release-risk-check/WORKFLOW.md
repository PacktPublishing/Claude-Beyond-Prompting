# Release Risk Check

## Purpose

Use this workflow when a release is being considered and the team needs a structured
risk assessment before shipping.

## Moment-specific material

For the current ToDo app case, the release being considered is on the chapter-6
branch. The risk evidence may include open issues, test results, incomplete items,
deferred PRs, or known outstanding bugs.

## Reusable method

The workflow moves from supplied pre-release evidence to a structured risk assessment
that identifies what is safe to ship, what requires attention, and what should block
the release.

## Inputs

Use the supplied test results, open issue list, deferred items, and any known
outstanding bugs. Include the version target and the intended release date if known.

## Steps

- Review the supplied evidence for open issues, test failures, and deferred items.
- Classify each risk as: safe to ship, requires attention before shipping, or
  release blocker.
- Produce a risk assessment with each item labelled and a short overall verdict.

## Checks

- Check that every open issue or deferred item in the supplied evidence is
  represented in the risk assessment.
- Check that nothing is invented: risk items must come from the supplied evidence.
- Check that the overall verdict matches the individual classifications.

## Decisions

- Decide whether an open issue is a release blocker, requires attention, or is
  safe to defer.
- Decide whether the supplied evidence is sufficient to produce a risk assessment
  or whether key information is missing.

## Outputs

Produce a structured risk assessment with each risk item classified, an overall
verdict (safe to ship / requires attention / blocked), and a list of what evidence
was used.

## Boundary

Do not close issues, merge PRs, deploy, or make the release decision. The risk
assessment is an input to a human decision, not a decision itself.

## Defaults and decision rules

Use this workflow when the request asks for a release risk check, a pre-release
review, or a structured assessment of whether a release is safe to proceed.

When evidence is missing, note the gap in the risk assessment rather than assuming
the release is safe. A missing test result is not the same as a passing test result.

## Safe fallbacks

If the supplied evidence is too sparse to assess risk, say what is missing and ask
for the smallest useful additional input: test results, open issues, or a list of
deferred items.

If an item's risk level cannot be determined from the evidence, mark it as
"requires confirmation" rather than classifying it as safe.

## How to use this workflow

Supply the pre-release evidence: test results, open issues, and any known deferred
or incomplete items. Ask Claude to use this workflow by name.

Expect a risk assessment, not a deployment plan. The output is a structured input
to the human release decision.
