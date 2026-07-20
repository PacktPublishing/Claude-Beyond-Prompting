# Test Plan Generator

## Purpose

Use this workflow when a feature, fix, or change needs a structured test plan before
implementation or review.

## Moment-specific material

For the current ToDo app case, the feature or fix may be the persistence fix, the
storage module refactor, or a new feature on the chapter-6 branch. The test plan
covers what to test, how to test it, and what the acceptance criteria are.

## Reusable method

The workflow moves from a supplied feature spec, PR description, or change description
to a structured test plan that covers unit tests, integration tests, and manual
verification steps.

## Inputs

Supply the feature spec, PR description, acceptance criteria, or change description.
Include any known constraints such as the affected components or the testing environment.

## Steps

- Identify the components affected by the change from the supplied description.
- Identify the acceptance criteria. If acceptance criteria are not supplied, derive
  them from the feature description and note that they require confirmation.
- Produce a test plan with unit test cases, integration test cases, and manual
  verification steps.
- Flag any areas where test coverage would be difficult or where additional context
  is needed.

## Checks

- Check that the test plan covers each acceptance criterion.
- Check that every test case can be traced back to a requirement or acceptance
  criterion in the supplied input.
- Check that manual verification steps are specific enough to reproduce.

## Decisions

- Decide which test cases are unit tests and which require integration testing.
- Decide whether a manual verification step is needed for areas that are difficult
  to test automatically.
- Decide whether the supplied description is sufficient to generate a test plan or
  whether key context is missing.

## Outputs

Produce a structured test plan with unit test cases, integration test cases, manual
verification steps, and a list of any areas where test coverage is uncertain.

## Boundary

Do not write the test code. The test plan describes what to test; writing the tests
is a separate step.

## Defaults and decision rules

Use this workflow when the request asks for a test plan, a list of what to test, or
a structured testing approach for a feature or change.

When acceptance criteria are not supplied, derive them from the description and
mark them clearly as requiring confirmation before the test plan is finalised.

## Safe fallbacks

If the feature description is too vague to produce a test plan, say what is missing
and ask for the smallest useful additional input: acceptance criteria, component names,
or a concrete example of the expected behaviour.

## How to use this workflow

Supply the feature spec, PR description, or change description. Ask Claude to use
this workflow by name.

Expect a test plan, not test code. The output describes what to test and how to
verify it.
