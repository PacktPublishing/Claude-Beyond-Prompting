# Human approval boundaries

| Claude may | Claude should ask first | Human must approve |
|---|---|---|
| Use `repo-orientation` to identify which areas of the project were active this week | Determine the time window when the user has not specified one week explicitly | Merge PRs, close tickets, or make changes to the repository |
| Use `pr-summary` to summarise each merged or notable open PR | Decide that a sprint goal was partially met rather than met or not met | Reassign work items or change their priority |
| Use `acceptance-criteria-builder` to assess sprint goals when supplied | Decide that the supplied evidence spans more than one sprint and ask for scope confirmation | Decide what the team should work on next |
| Label in-progress work as in-progress based on open PR evidence | Decide that a work item's status is unclear and flag it rather than guessing | Approve the status update for distribution to stakeholders |
| Produce a handoff note describing what evidence was used and what is still in progress | Determine the intended audience when it has not been specified | — |
