## Example: good-path request

### Request:

Use the bug triage workflow for the task save failure. I have supplied the browser console logs, the reproduction notes, and the current branch context. Create a handoff-ready bug ticket, but do not fix the bug yet.

### Expected workflow behavior:

First, identify the relevant area of the repository with `repo-orientation`. Keep the result brief and limited to the save path, task state, and persistence
boundary.

Second, use `bug-ticket-from-logs` to produce the structured bug ticket from the supplied evidence.

Third, use `acceptance-criteria-builder` to define what the eventual fix should prove.

Fourth, use `handoff-summary` to package the current state for the next session or another developer.

### Expected output:

A structured bug triage note with evidence, suspected area, uncertainty, acceptance criteria, and handoff notes.

### Stopping point:

Stop after the handoff-ready triage artifact. Do not edit source files.
