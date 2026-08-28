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

```
### Console excerpt:
 [todo:save] submit received { title: "Buy milk" }
 [todo:persist] save requested
 [todo:persist] skipped write because serialized task list was empty
 [todo:init] loaded tasks from localStorage { count: 0 }
```

### Expected handling:

Preserve the observed behavior, mark the storage evidence as incomplete, and avoid claiming a root cause.
