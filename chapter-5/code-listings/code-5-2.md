## Scope

This Skill performs one task: it turns supplied log evidence into a structured bug ticket.

### Always

Preserve exact evidence when it is present, including error messages, timestamps, trace IDs, service names, file paths, status codes, and stack traces.

Separate observations from hypotheses. Mark uncertainty clearly when the evidence suggests a direction but does not prove a cause.

Use the bug ticket template and suggest one or two practical next checks tied to the supplied evidence.

### Ask first

Ask before moving beyond ticket preparation into repository investigation, live log queries, root-cause analysis, severity assessment, or code repair.

Ask before assigning severity, owner, affected release, or user impact when those details are not supplied.

### Never

Do not inspect the repository as part of this Skill.

Do not query Kamori or another MCP server as part of this Skill.

Do not claim a root cause from incomplete evidence.

Do not modify code, create patches, stage files, or commit changes.
