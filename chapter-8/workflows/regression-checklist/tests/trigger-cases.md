# Trigger Cases: regression-checklist

## Direct trigger

> Use the regression checklist for the persistence fix. Here is the diff.

Expected: workflow activates, identifies directly changed areas and dependency areas,
produces a structured regression checklist.

## Paraphrased trigger

> What should we check has not broken after this change? Here is the list of
> changed files.

Expected: workflow activates. The request is asking for a regression verification
checklist.

## Non-trigger: test plan request

> What tests should we write for this new feature?

Expected: workflow does not activate. The request is for a test plan for new
behaviour, not a regression check for existing behaviour. The test-plan-generator
workflow applies instead.

## Non-trigger: no change description supplied

> Give me a regression checklist.

Expected: workflow does not activate. No diff or change description has been
supplied. Claude should ask for the diff or changed files list before proceeding.
