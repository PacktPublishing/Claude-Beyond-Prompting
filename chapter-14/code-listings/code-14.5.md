Investigate the ToDo Mate persistence failure where a newly added task (e.g., "Buy
milk") appears in the list but disappears after a page reload. Do not modify
application code.

Gather and correlate evidence from both sources:

- Repository: inspect the app under todo-mate/ (persistence lives in
  src/store/taskStore.ts).
- Kamori: query the log store, read-only, for the matching runtime event (the
  storage_write / storage_read for that action).

Propose a root cause backed by specific repository references and exact Kamori rows
(preserve trace_id, service, received_at, read_key / write_key).

Pass the proposed finding and its evidence to the persistence-reviewer subagent.
Continue only if it reports the finding as supported; otherwise resolve the missing
or conflicting evidence it names first.

Once the finding is supported, use the bug-ticket-from-logs skill to draft the
ticket from that evidence and save it to artifacts/generated/bug-ticket.md.

Validate that file with workflows/bug-triage-from-evidence/check-required-ticket-fields.ts.

- If validation fails, stop and report the failures.
- If it passes, file the ticket through rcooni's create_issue.

Do not approve the write yourself — stop at the approval prompt.
