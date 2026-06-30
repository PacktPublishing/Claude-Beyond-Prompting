## How to use this workflow

Start with supplied evidence. This may include a reproduction note, console logs, screenshots, trace snippets, storage behavior, or branch context.

Ask Claude to use this workflow by name. Provide the evidence in the same request or point to the prepared evidence file in the repository.

Expect a triage artifact, not a code fix. The output should help another person understand the failure, inspect the likely area, and decide what evidence or
checks are still needed.

Stop after the triage artifact unless the user explicitly asks to continue into a fix workflow.
