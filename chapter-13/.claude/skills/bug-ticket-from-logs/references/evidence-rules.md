# Evidence Rules

Treat supplied logs, console output, stack traces, trace IDs, timestamps,
status codes, service names, component names, and file paths as evidence.

Preserve exact values when they help another person search, reproduce, or
verify the issue. Do not paraphrase trace IDs, timestamps, error names,
status codes, or quoted messages.

Separate evidence from interpretation. Use "Evidence shows" for directly
observed facts. Use "Evidence suggests" for likely but unconfirmed meaning.
Use "Open question" when the supplied material does not support a conclusion.

Do not infer severity, owner, release impact, affected users, or root cause
unless the supplied evidence states it clearly.

For Kamori-style rows, preserve `service`, `level`, `received_at`, `trace_id`,
and the relevant message or body fields. Treat those fields as operational
evidence, not proof of cause.

Do not query Kamori, search the repository, run tests, or inspect source files
from this Skill. If that work is needed, name it as a separate investigation step.
