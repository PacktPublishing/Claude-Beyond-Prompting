# Scope note

This workflow turns supplied bug evidence into a reviewable triage artifact.

Use it for:

- Bug reports based on logs, symptoms, reproduction notes and branch context.
- A short `repo-orientation` pass to identify the relevant files and components when local repository context is available.
- Read-only live Kamori evidence gathered through `kamori-debug-error` when a Kamori MCP connection is available.
- Filing the validated ticket through `mcp__rcooni__create_issue`, only when the request asks for it and both gates (the PreToolUse hook and human approval) pass.

Don't use it for:

- Root-cause investigation without supplied evidence.
- Code changes.
- Writes to Kamori, or Kamori queries outside `kamori-debug-error`.
- Any other external write.
- Release notes or PR summaries.
- Incident postmortems.
