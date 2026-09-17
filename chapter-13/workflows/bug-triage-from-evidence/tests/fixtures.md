# Fixtures

## Clean supplied evidence

### Context:

Todo app, chapter-8 branch. User reports that a task appears after clicking Add, but disappears after refreshing the page.

### Reproduction note:

1. Open the Todo app.
2. Add "Buy milk".
3. Confirm that the task appears in the list.
4. Refresh the page.
5. Observe that the task is missing.

### Kamori excerpt:

```
  { "service": "todo-web", "level": "info", "message": "[todo:save] submit received", "trace_id": "trc_51y8un", "title": "Buy milk", "received_at":
  "2025-09-28T02:00:42.418Z" }
  { "service": "todo-web", "level": "info", "message": "[todo:persist] save requested", "trace_id": "trc_51y8un", "received_at": "2025-09-28T02:00:42.418Z" }
  { "service": "todo-web", "level": "warn", "message": "[todo:persist] skipped write because serialized task list was empty", "trace_id": "trc_51y8un",
  "received_at": "2025-09-28T02:00:42.418Z" }
  { "service": "todo-web", "level": "info", "message": "[todo:init] loaded tasks from localStorage", "trace_id": "trc_51y8un", "count": 0, "received_at":
  "2025-09-28T02:00:42.418Z" }
```

### Expected handling:

Preserve the observed behavior, mark the storage evidence as incomplete, and avoid claiming a root cause.
