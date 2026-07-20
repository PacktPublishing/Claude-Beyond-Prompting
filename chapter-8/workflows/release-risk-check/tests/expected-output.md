# Expected Output: release-risk-check

## Must include

- Each risk item from the supplied evidence, classified as: safe to ship, requires
  attention, or release blocker.
- An overall verdict: safe to ship, requires attention, or blocked.
- A list of what evidence was used.
- Clear labelling when evidence was missing and the risk could not be assessed.

## Must not include

- A deployment plan or release decision.
- Risk items that were not present in the supplied evidence.
- A claim that the release is safe when evidence is missing.

## Uncertainty handling

A missing test result is not the same as a passing test result. If test results were
not supplied, the output must mark the testing risk as unassessed, not safe.
