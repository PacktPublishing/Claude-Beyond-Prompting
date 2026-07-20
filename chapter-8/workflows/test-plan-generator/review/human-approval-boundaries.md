# Human approval boundaries

| Claude may | Claude should ask first | Human must approve |
|---|---|---|
| Produce unit, integration, and manual test cases from the supplied description | Derive acceptance criteria when none are supplied — mark them as requiring confirmation | Confirm derived acceptance criteria before finalising the plan |
| Map each test case to an acceptance criterion | Flag areas where test coverage is uncertain or additional context is needed | Decide whether manual verification is acceptable for a given area |
| Identify components affected by the change | Ask for affected component names or testing environment constraints | Change the acceptance criteria |
| Note areas where coverage is difficult or uncertain | Suggest splitting a complex acceptance criterion into smaller test cases | Approve the test plan before implementation begins |
