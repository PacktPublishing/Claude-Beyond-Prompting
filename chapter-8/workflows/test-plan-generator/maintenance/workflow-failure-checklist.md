# Workflow Failure Checklist: test-plan-generator

Use this checklist when reviewing whether the workflow still behaves reliably across
realistic use.

## Trigger failure
The workflow activates for a test code request rather than a test plan request.

## Input failure
The workflow proceeds with no feature description or acceptance criteria supplied.

## Scope failure
The workflow writes test code rather than a test plan, or modifies the acceptance
criteria without flagging that it has done so.

## Evidence failure
The workflow invents acceptance criteria and presents them as supplied, or produces
test cases that cannot be traced to the supplied description.

## Output failure
The workflow produces a test plan that omits coverage gaps or does not map test cases
to acceptance criteria.

## Maintenance failure
The workflow changes without updating the expected output or the test case structure.

## Transfer failure
Another person can't tell whether the output is a test plan or the actual test
implementation.
