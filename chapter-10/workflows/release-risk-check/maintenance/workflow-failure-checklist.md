# Workflow Failure Checklist: release-risk-check

Use this checklist when reviewing whether the workflow still behaves reliably across
realistic use.

## Trigger failure
The workflow activates for a release note or deployment request rather than a risk
assessment request.

## Input failure
The workflow proceeds with insufficient evidence — no test results, no open issues —
without flagging what is missing.

## Scope failure
The workflow makes the release decision rather than producing an assessment for a
human to act on.

## Evidence failure
The workflow treats a missing test result as a passing result, or invents risk items
not present in the supplied evidence.

## Output failure
The workflow produces an overall verdict that does not match the individual
classifications, or omits uncertainty where evidence is absent.

## Maintenance failure
The workflow changes without updating the risk classification labels or expected output.

## Transfer failure
Another person can't tell whether the output is a risk assessment or a release decision.
