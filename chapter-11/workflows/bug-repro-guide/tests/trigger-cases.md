# Trigger Cases: bug-repro-guide

## Direct trigger

> Use the bug reproduction guide workflow for this bug report. Here are the symptoms
> and the console logs.

Expected: workflow activates, identifies preconditions and reproduction steps from
the evidence, produces a structured reproduction guide.

## Paraphrased trigger

> Can you give me steps to reproduce this bug reliably? Here is the bug report.

Expected: workflow activates. The request is asking for a step-by-step reproduction
guide.

## Non-trigger: triage request

> Can you triage this bug and tell me what caused it? Here are the logs.

Expected: workflow does not activate. The request is for a triage artifact with a
probable root cause. The bug-triage-from-evidence workflow applies instead.

## Non-trigger: fix request

> How do we fix this persistence bug?

Expected: workflow does not activate. The request is for a fix, not a reproduction
guide. Establish a reproduction guide first if one does not exist, then investigate.
