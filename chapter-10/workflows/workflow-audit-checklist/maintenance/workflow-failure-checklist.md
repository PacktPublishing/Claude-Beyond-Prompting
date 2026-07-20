# Workflow Failure Checklist: workflow-audit-checklist

Use this checklist when reviewing whether the workflow still behaves reliably across
realistic use.

## Trigger failure
The workflow activates for a repair request rather than an audit request.

## Input failure
The workflow proceeds with no files supplied, or treats a partial set of files as a
complete package.

## Scope failure
The workflow repairs or modifies files as part of the audit rather than producing a
checklist.

## Evidence failure
The workflow invents content for missing files or presents gaps as non-issues.

## Output failure
The workflow produces a checklist that claims the package is complete when required
files are missing, or omits content inconsistencies it found.

## Maintenance failure
The workflow's required-file list changes without updating the checks or expected output.

## Transfer failure
Another person can't tell whether the output is a checklist to act on or a completed
repair.
