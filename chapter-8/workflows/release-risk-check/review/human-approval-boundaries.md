# Human approval boundaries

| Claude may | Claude should ask first | Human must approve |
|---|---|---|
| Classify each risk item from the supplied evidence | Flag an item as a release blocker when evidence is ambiguous | Make the release decision |
| Produce an overall verdict consistent with the individual classifications | Ask for missing test results or open issue details | Close issues or merge PRs |
| Mark missing evidence as unassessed | Suggest deferring a lower-priority item | Deploy or trigger a release pipeline |
| List what evidence was used | Recommend routing a risk item to a specific team | Change the release scope or version target |
