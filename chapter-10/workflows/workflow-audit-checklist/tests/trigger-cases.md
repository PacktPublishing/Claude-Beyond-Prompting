# Trigger Cases: workflow-audit-checklist

## Direct trigger

> Use the workflow audit checklist on the release-note workflow package.

Expected: workflow activates, checks for required files, checks internal consistency,
produces a checklist of gaps and recommended actions.

## Paraphrased trigger

> Is the weekly-status workflow package complete? Can you check what is missing?

Expected: workflow activates. The request is asking for a completeness check on a
workflow package.

## Non-trigger: fix request

> Fix the missing files in the release-note workflow package.

Expected: workflow does not activate directly. The user is asking for a repair, not
an audit. The audit should produce the checklist first; the repair is a separate step.
