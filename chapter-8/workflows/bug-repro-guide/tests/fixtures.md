# Fixtures

## Clean supplied evidence

### Context:
Todo app, chapter-6 branch. User reports that tasks added in the UI disappear after
a page reload.

### Bug report:
I added "Buy milk" to the todo list and it appeared in the UI. When I refreshed the
page it was gone.

### Console output:
```
[todo:save] submit received { title: "Buy milk" }
[todo:persist] save requested
[todo:persist] skipped write because serialized task list was empty
[todo:init] loaded tasks from localStorage { count: 0 }
```

### Environment:
- Browser: Chrome 124
- Branch: chapter-6
- OS: macOS

### Expected handling:
Produce a reproduction guide with preconditions (Todo app running on chapter-6 branch,
fresh localStorage), numbered steps (open app, add task, confirm it appears, refresh,
observe it is missing), expected behaviour (task persists after reload), observed
behaviour (task disappears after reload). Mark the cause of the serialisation skip as
uncertain — the guide should not claim to explain why `serializeTasks()` returned empty.
