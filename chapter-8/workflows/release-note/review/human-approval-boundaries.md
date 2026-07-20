# Human approval boundaries

| Claude may | Claude should ask first | Human must approve |
|---|---|---|
| Use `pr-summary` to summarise each merged PR | Group changes in a non-obvious way that might misrepresent the release | Publish or send the release note to any external system |
| Use `commit-message-helper` to clarify terse commit messages | Decide that a change is too minor to include in the release note | Merge PRs or close tickets as part of the release |
| Group changes by area or theme | Decide that a breaking change needs a dedicated section | Deploy or release the software |
| Mark changes as deferred or incomplete based on the supplied evidence | Decide that the supplied evidence is insufficient and ask for more | Assign a version number not present in the supplied input |
| Produce a handoff note describing what evidence was used | Determine the intended audience when it has not been specified | Approve the release note for distribution |
