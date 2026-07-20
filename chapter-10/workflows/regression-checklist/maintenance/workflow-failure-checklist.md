# Workflow Failure Checklist: regression-checklist

Use this checklist when reviewing whether the workflow still behaves reliably across
realistic use.

## Trigger failure
The workflow activates for a test plan request or a bug diagnosis request rather than
a regression verification request.

## Input failure
The workflow proceeds with no change description, diff, or changed file list supplied.

## Scope failure
The workflow runs tests, makes code changes, or decides whether the regression is
acceptable rather than producing a checklist.

## Evidence failure
The workflow invents checklist items that cannot be traced to the supplied change
description or diff.

## Output failure
The workflow produces a checklist that omits directly changed areas, or fails to group
items by area (directly changed, indirectly affected, edge cases).

## Maintenance failure
The workflow changes without updating the grouping structure or expected output.

## Transfer failure
Another person can't tell whether the output is a checklist to verify manually or a
set of automated test results.
