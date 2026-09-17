---
name: kamori-debug-error
description: Investigates an error against the connected Kamori log store — find where and how often it occurs, inspect representative events, and reconstruct the request chain by trace_id. This skill should be used when the user pastes an error, exception, stack trace, or log message and asks what is happening, how often, or where it comes from, and a Kamori MCP connection is available. It should not be used to write a bug ticket (use bug-ticket-from-logs) or to modify code.
---

## Use case

Use this Skill when the user has an error or symptom and the runtime evidence lives in Kamori rather than in the conversation. It packages the repeatable way to turn a connected log store into a supported finding: locate occurrences, judge scope and frequency, read representative events, and follow a `trace_id` across services.

It gathers evidence through the Kamori MCP tools; it does not paste-in evidence, edit source, or apply a fix. The output is an investigation summary another person (or a follow-up step) can act on.

## Requires

A configured Kamori MCP connection (for the book's project, `kamori` at `http://localhost:3111/mcp`, declared in `.mcp.json`). If no Kamori connection is available, say so and stop — do not guess from memory.

## Scope

### Always

Drive the investigation from an evidence question, not from a fixed tool list — each observation decides the next query.

Preserve exact values from returned rows: `service`, `level`, `received_at`, `trace_id`, and the relevant `message`/body fields.

Separate observed runtime evidence from inference, and state what remains uncertain.

### Ask first

Ask before proposing or applying a code change, filing a ticket, or taking any action beyond querying Kamori and reporting what the evidence shows.

### Never

Never write to Kamori or any external system — the tools used here are read-only.

Never claim a root cause the returned evidence does not support, and never invent a `trace_id`, timestamp, count, or field value.

## Method

Follow the evidence, using only the tools the current question needs.

1. **Find occurrences.** `search_logs` with a distinctive substring of the error (FTS5 phrase, e.g. `"Unexpected end of JSON input"`), scoped by `service` / time when known.
2. **Judge scope and frequency.** Use the returned rows (or `summarize_errors` / `alert_summary` / `anomaly_hint`) to establish how often, since when, and in which services the error appears — is this one event or a pattern?
3. **Read a representative event.** `get_log` on the most relevant row to see the full body and confirm the exact fields.
4. **Reconstruct the chain.** If the event carries a `trace_id`, `trace_logs` on it to see every event of that action across services in order — this is what turns isolated rows into a story.
5. **Correlate and conclude.** Reconcile the runtime evidence with what the repository shows, then write the finding below. Stop before repair.

## Output format

Produce an **Error Investigation** with these sections:

```
## Error Investigation: <short description>

### Observed evidence
- <exact rows / fields from Kamori, with service, level, trace_id, received_at>

### Scope and frequency
- <how often, since when, which services>

### Supported finding
- <what the evidence supports, stated plainly>

### Remaining uncertainty
- <what the logs do not establish>

### Recommended next step
- <one bounded next action; do not perform a fix here>
```

## Related Kamori Skills

`kamori-debug-error` is one of the packaged Kamori investigation Skills. Others cover recurring operational patterns over the same tools — `kamori-incident` (error-rate spikes), `kamori-deploy-check` (before/after a deploy), `kamori-monitor` (watch a service live), `kamori-performance` (latency), and `kamori-digest` (periodic summary). This chapter uses only `kamori-debug-error`.
