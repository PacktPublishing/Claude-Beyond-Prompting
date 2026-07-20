# Trigger Cases: test-plan-generator

## Direct trigger

> Use the test plan generator for the persistence fix on the chapter-6 branch.
> Here is the PR description and the acceptance criteria.

Expected: workflow activates, identifies affected components, maps acceptance criteria
to test cases, produces a structured test plan.

## Paraphrased trigger

> What should we test for this change? Here is the feature spec and the list of
> acceptance criteria.

Expected: workflow activates. The request is asking for a structured testing approach.

## Non-trigger: test code request

> Write the unit tests for the persistence fix.

Expected: workflow does not activate directly. The user is asking for test
implementation, not a test plan. The test plan should be established first if one
does not exist.

## Non-trigger: no description supplied

> Give me a test plan.

Expected: workflow does not activate. No feature description or acceptance criteria
have been supplied. Claude should ask for the spec, PR description, or change
description before proceeding.
