# Expected Output: regression-checklist

## Must include

- Checklist items for directly changed areas, each specific enough to verify.
- Checklist items for indirectly affected areas (dependencies of the changed code).
- Edge cases to verify, based on the nature of the change.
- Grouping by area: directly changed, indirectly affected, edge cases.

## Must not include

- Checklist items that cannot be traced back to the supplied diff or change description.
- Test code or implementation.
- A root-cause analysis or bug diagnosis.
- A verdict on whether the change is safe to ship.
