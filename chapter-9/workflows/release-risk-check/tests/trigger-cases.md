# Trigger Cases: release-risk-check

## Direct trigger

> Use the release risk check workflow before we ship version 0.3.0. Here are the
> test results and the open issues.

Expected: workflow activates, classifies each risk item, produces an overall verdict.

## Paraphrased trigger

> Is it safe to release this week? Here are the test results and the list of
> known issues.

Expected: workflow activates. The request is asking for a pre-release risk assessment.

## Non-trigger: release note request

> Can you write up what shipped? Here is the merged PR list.

Expected: workflow does not activate. The request is for a release note, not a risk
assessment. The release-note workflow applies instead.

## Non-trigger: no evidence supplied

> Should we release?

Expected: workflow does not activate. No risk evidence has been supplied. Claude should
ask for test results, open issues, or deferred items before proceeding.
