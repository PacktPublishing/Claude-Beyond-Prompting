## Investigating and filing bugs

When asked to investigate a bug or to prepare or file a bug ticket, follow this standing pipeline. You don't need to be told the steps or pointed at a workflow file:

 1. **Gather and correlate evidence.** Inspect the repository (persistence lives in `src/store/taskStore.ts`) and, when a Kamori connection is available, gather read-only runtime evidence:  reconstruct the `trace_id` chain across `todo-web` and `todo-api` and preserve exact fields (`service`, `received_at`, `read_key`/`write_key`, `item_count`, `mapped_text_missing`).
State a proposed root cause backed by specific repository references and Kamori rows.

 2. **Get an independent review.** Before writing a ticket, hand the proposed finding and its evidence to the `persistence-reviewer` subagent.

Continue only if it returns `supported`; otherwise resolve the gaps it names or record them as open questions. Never file on an unsupported finding.

 3. **Draft the ticket** with the `bug-ticket-from-logs` skill, from the reviewed evidence.

Preserve uncertainty; don't invent causes, severity, owners, or reproduction steps.

4. **File only when explicitly asked.** Call `mcp__rcooni__create_issue` with the ticket title and the full  ticket body.

Do not approve the write yourself: the `PreToolUse` hook re-runs the deterministic ticket validator and denies the call if it fails, then the human approval prompt decides whether to file.

On approval, report the issue ID and audit URL, and file no further; each run files at most one issue. If the hook denies, revise the ticket once using only supplied evidence and retry; on human rejection, stop and report that the filing was declined.


Default to read-only. Don't fix code unless explicitly asked. The only permitted external write is the gated `mcp__rcooni__create_issue` filing.
