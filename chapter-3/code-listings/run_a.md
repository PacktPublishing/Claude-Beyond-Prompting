❯ Read the following logs and turn them into a clear bug ticket.  
 Include a short title, observed behavior, expected behavior,  
 reproduction notes, likely affected area, and acceptance criteria.  
 Do not invent details that are not supported by the logs.

    Task appears after I click "Add", but disappears after refresh.
    Happens more often after switching filters.
    Console mentions "localStorage parse error" once, but not every time.

    Failed to load tasks from localStorage
    SyntaxError: Unexpected end of JSON input

⏺ Bug: Newly added tasks are lost after page refresh

Observed behavior

- A task appears in the list immediately after clicking "Add".
- After refreshing the page, the task is gone.
- This is reported to happen more often after switching filters.
- The console shows a localStorage parse failure — but not on every occurrence:
  Failed to load tasks from localStorage
  SyntaxError: Unexpected end of JSON input

Expected behavior

- A task added via "Add" should persist across a page refresh and remain visible.
- Loading tasks from localStorage should not throw a parse error.

Reproduction notes

1. Click "Add" to create a task → task appears in the list.
2. Refresh the page → task is missing.

- Reported to reproduce more frequently after switching filters before/around adding.
- The SyntaxError: Unexpected end of JSON input from localStorage load appears intermittently (observed at least once), not on every refresh.

▎ Note: the logs don't establish exact, reliable repro steps or a guaranteed trigger — the filter-switching correlation and the parse error are both reported as intermittent.

Likely affected area

- The persistence layer that reads/writes tasks to localStorage, specifically the code that loads and JSON-parses stored tasks on page load.
- Possibly the filter-switching interaction with save/load, given the reported correlation.
- SyntaxError: Unexpected end of JSON input is consistent with parsing an empty or truncated/partially-written localStorage value — pointing at the read path (and possibly an incomplete write).

Acceptance criteria

- [ ] A task added via "Add" persists after a page refresh and remains visible.
- [ ] Loading tasks from localStorage no longer throws SyntaxError: Unexpected end of JSON input; malformed, empty, or missing stored data is handled gracefully (e.g., falls back to an empty
      list without crashing the load).
- [ ] Adding a task, switching filters, then refreshing does not cause the task to be lost.
- [ ] No "Failed to load tasks from localStorage" error is logged under normal add/refresh/filter-switch flows.

---

A few things I deliberately did not assume (not supported by the logs): the framework/library in use, whether the loss is caused by the parse error or a separate save bug, the exact mechanism
linking filter-switching to the loss, or the storage key/data shape. If you can share the load/save code, I can tighten the "affected area" and turn the criteria into concrete tests.
